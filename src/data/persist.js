/* Versioned .qitwork files and IndexedDB snapshots share a single serializer. */
(function (QIT) {
    'use strict';
    var db = window.localforage ? window.localforage.createInstance({ name: 'qit_scanner_v2', storeName: 'workspaces' }) : null;
    var timer = null;
    function encode(value) {
        return JSON.stringify(value, function (key, item) {
            if (this[key] instanceof Date) return { qitType: 'Date', value: this[key].toISOString() };
            if (item instanceof Map) return { qitType: 'Map', value: Array.from(item.entries()) };
            if (item instanceof Set) return { qitType: 'Set', value: Array.from(item) };
            return item;
        });
    }
    function decode(text) {
        return JSON.parse(text, function (key, item) {
            if (key === '__proto__' || key === 'constructor' || key === 'prototype') throw new Error('Unsafe workspace key');
            if (!item || !item.qitType) return item;
            if (item.qitType === 'Date') {
                var date = new Date(item.value);
                if (!isFinite(date.getTime())) throw new Error('Invalid workspace timestamp');
                return date;
            }
            if (item.qitType === 'Map') return new Map(item.value);
            if (item.qitType === 'Set') return new Set(item.value);
            throw new Error('Unknown workspace value type');
        });
    }
    function snapshot() {
        return { format: 'QITWORK', version: 1, savedAt: new Date(),
            files: Array.from(QIT.loadedFilesMap.values()), cfg: QIT.CFG,
            aliases: QIT.errorAliases, hidden: QIT.hiddenErrors,
            history: QIT.scanHistory, live: QIT.liveScanSession, audit: QIT.auditState,
            flags: QIT.flagZones, selectedMetric: QIT.currentSelectedMetric,
            activeFileFilter: QIT.currentActiveFileFilter, language: QIT.i18n.getLang(),
            theme: document.documentElement.getAttribute('data-theme') || 'light' };
    }
    function validate(work) {
        if (!work || work.format !== 'QITWORK' || work.version !== 1 || !Array.isArray(work.files)) throw new Error('Unsupported .qitwork file');
        if (!work.cfg || !Array.isArray(work.history) || !work.audit || !Array.isArray(work.audit.groups)) throw new Error('Incomplete .qitwork file');
        Object.keys(work.cfg).forEach(function (key) {
            if (!Object.prototype.hasOwnProperty.call(QIT.CFG, key)) return;
            var value = work.cfg[key], expected = QIT.CFG[key];
            if (typeof value !== typeof expected || (typeof value === 'number' && !isFinite(value)) ||
                (Array.isArray(expected) && (!Array.isArray(value) || value.some(function (v) { return typeof v !== 'string'; })))) throw new Error('Invalid workspace configuration');
        });
        work.audit.groups.forEach(function (group) {
            if (!group || typeof group.id !== 'string' || typeof group.name !== 'string' || !Array.isArray(group.targetList)) throw new Error('Invalid workspace audit group');
            group.targetList.forEach(function (item) {
                if (!item || typeof item.rawId !== 'string' || typeof item.cleanId !== 'string' || typeof item.scanCount !== 'number' || item.scanCount < 0) throw new Error('Invalid workspace audit target');
            });
        });
        work.history.forEach(function (item) {
            if (!item || typeof item.rawScan !== 'string' || typeof item.time !== 'string') throw new Error('Invalid workspace scan history');
        });
        var ids = {};
        work.files.forEach(function (file) {
            if (!file || typeof file.fileId !== 'string' || typeof file.fileName !== 'string' || !Array.isArray(file.records) || ids[file.fileId]) throw new Error('Invalid workspace file');
            ids[file.fileId] = true;
            file.records.forEach(function (record) {
                if (!record || record.fileId !== file.fileId || !Array.isArray(record.errors) || !record.metrics || typeof record.cleanSN !== 'string' || (record.timestamp !== null && !(record.timestamp instanceof Date))) throw new Error('Invalid workspace record');
            });
        });
        return work;
    }
    function restore(text) {
        var work = validate(decode(text));
        QIT.resetAllData();
        QIT.loadedFilesMap = new Map(work.files.map(function (file) { return [file.fileId, file]; }));
        Object.keys(QIT.CFG).forEach(function (key) { if (Object.prototype.hasOwnProperty.call(work.cfg, key)) QIT.CFG[key] = work.cfg[key]; });
        QIT.errorAliases = work.aliases || {}; QIT.hiddenErrors = work.hidden || {};
        QIT.scanHistory = work.history; QIT.liveScanSession = work.live || QIT.liveScanSession;
        QIT.auditState = work.audit; QIT.flagZones = work.flags || [];
        QIT.syncAuditFlatState();
        QIT.currentSelectedMetric = work.selectedMetric || null;
        QIT.currentGapThreshold = QIT.CFG.GAP_THRESHOLD_MIN;
        QIT.currentActiveFileFilter = work.activeFileFilter || 'ALL';
        QIT.rebuildIndexes();
        QIT.saveCustomConfig();
        [ [QIT.LS.ALIASES,QIT.errorAliases], [QIT.LS.HIDDEN,QIT.hiddenErrors], [QIT.LS.HISTORY,QIT.scanHistory], [QIT.LS.AUDIT,QIT.auditState] ].forEach(function (entry) {
            try { localStorage.setItem(entry[0], JSON.stringify(entry[1])); } catch (error) { /* IndexedDB is the full-workspace source. */ }
        });
        QIT.applyUiZoom(QIT.CFG.UI_ZOOM); QIT.applyTableDensity(QIT.CFG.TABLE_DENSITY);
        QIT.setTheme(work.theme === 'dark' ? 'dark' : 'light');
        QIT.i18n.setLang(work.language || 'vi');
        QIT.applyFileFiltersAndRecalculate();
        QIT.switchTab('scan');
        QIT.bus.emit('workspace:restored', { files: work.files.length });
        return work;
    }
    function saveLocal() {
        if (!db) return Promise.resolve(false);
        return db.setItem('latest', encode(snapshot())).then(function () {
            QIT.bus.emit('workspace:saved', { automatic: true }); return true;
        });
    }
    function schedule() {
        clearTimeout(timer);
        timer = setTimeout(function () {
            saveLocal().catch(function (error) { QIT.bus.emit('workspace:error', error); });
        }, QIT.CFG.SAVE_DEBOUNCE_MS);
    }
    function saveFile() {
        var content = encode(snapshot());
        if (QIT.host && QIT.host.available()) return QIT.host.call('SaveWorkspace', [content, 'QIT_' + QIT.toLocalDateStr(new Date()) + '.qitwork']).then(function (path) {
            if (path) return saveLocal().catch(function () { return false; });
            return false;
        }).catch(function (error) { QIT.showToast(error.message, 'error'); return false; });
        QIT.downloadBlobFile(content, 'QIT_' + QIT.toLocalDateStr(new Date()) + '.qitwork', 'application/json');
        return saveLocal().catch(function () { return false; });
    }
    function chooseFile() {
        if (QIT.host && QIT.host.available()) return QIT.host.call('OpenWorkspace').then(function (text) {
            if (text) { restore(text); schedule(); QIT.showToast(QIT._t('workspace.opened'), 'success'); }
        }).catch(function (error) { QIT.showToast(error.message, 'error'); });
        document.getElementById('workspace-file-input').click();
    }
    function openFile(file) {
        return QIT.readFileAsText(file).then(function (text) {
            restore(text); schedule(); QIT.showToast(QIT._t('workspace.opened'), 'success');
        }).catch(function (error) { QIT.showToast(error.message, 'error'); throw error; });
    }
    QIT.workspace = { encode: encode, decode: decode, snapshot: snapshot, validate: validate,
        restore: restore, saveLocal: saveLocal, schedule: schedule, saveFile: saveFile, openFile: openFile, chooseFile: chooseFile };
    ['data:changed', 'scan:changed', 'audit:changed', 'workspace:restored'].forEach(function (name) { QIT.bus.on(name, schedule); });
    document.addEventListener('DOMContentLoaded', function () {
        var input = document.getElementById('workspace-file-input');
        if (input) input.addEventListener('change', function () {
            if (input.files[0]) openFile(input.files[0]).catch(function () {});
            input.value = '';
        });
        if (db) db.getItem('latest').then(function (text) {
            if (text && !QIT.loadedFilesMap.size && !QIT.liveScanSession.totalScans) restore(text);
        }).catch(function (error) { QIT.bus.emit('workspace:error', error); });
    });
})(window.QIT);
