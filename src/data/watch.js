/* Complete-line byte cursors prevent duplicates and partial-row imports during log writes. */
(function (QIT) {
    'use strict';
    var provider = null, generation = 0, timer = null, states = Object.create(null), sequence = 0, busy = null;
    var status = { running: false, checking: false, folder: '', files: 0, updates: 0, checked: '', message: '' };
    var summaryOnly = true;
    function update() {
        function text(id, value) { var node = document.getElementById(id); if (node) node.textContent = value; }
        text('watch-state', QIT._t('watch.' + (status.checking ? 'checking' : status.running ? 'running' : 'stopped')));
        text('watch-folder', status.folder || QIT._t('watch.empty'));
        text('watch-detail', status.message || QIT._t('watch.detail', status.files, status.updates, status.checked || QIT._t('watch.never')));
        var refresh = document.getElementById('watch-refresh'), stop = document.getElementById('watch-stop');
        if (refresh) refresh.disabled = !status.running || status.checking;
        if (stop) stop.disabled = !status.running;
        QIT.bus.emit('watch:status', Object.assign({}, status));
    }
    function buffer(blob) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader(); reader.onload = function () { resolve(new Uint8Array(reader.result)); };
            reader.onerror = function () { reject(reader.error); }; reader.readAsArrayBuffer(blob);
        });
    }
    function webProvider(handle) {
        return { name: handle.name, identity: 'web:' + handle.name, list: function () {
            var files = [];
            function walk(dir, prefix, depth) {
                if (depth > QIT.CFG.SCAN_MAX_DEPTH) return Promise.resolve();
                var iterator = dir.entries();
                function next() {
                    return iterator.next().then(function (step) {
                        if (step.done) return;
                        var name = step.value[0], child = step.value[1], path = prefix + name, work = Promise.resolve();
                        if (child.kind === 'directory' && !QIT.isIgnoredDirectory(name)) work = walk(child, path + '/', depth + 1);
                        if (child.kind === 'file' && /\.(log|txt|csv)$/i.test(name) && (!summaryOnly || /summary/i.test(name))) {
                            work = child.getFile().then(function (file) {
                                files.push({ path: path, name: name, size: file.size, lastModified: file.lastModified,
                                    read: function (offset) { return buffer(file.slice(offset)); } });
                            });
                        }
                        return work.then(next);
                    });
                }
                return next();
            }
            return walk(handle, '', 0).then(function () { return files; });
        } };
    }
    function existing(identity) {
        var found = null;
        QIT.loadedFilesMap.forEach(function (file) { if (file.sourceIdentity === identity) found = file; });
        return found;
    }
    function read(entry, token) {
        var identity = provider.identity + '/' + entry.path, old = states[entry.path], file = existing(identity);
        var reset = !old || !file || entry.size < old.size || (entry.size === old.size && entry.lastModified !== old.modified);
        if (!reset && entry.size === old.size && entry.lastModified === old.modified && old.offset === entry.size) return Promise.resolve(false);
        var cursor = reset ? { offset: 0, prefix: '', fileId: file ? file.fileId : 'WATCH_' + Date.now() + '_' + (++sequence) } : old;
        var anchor = !reset && cursor.tail ? cursor.tail : [];
        return entry.read(cursor.offset - anchor.length).then(function (data) {
            if (token !== generation) return false;
            if (anchor.some(function (value, index) { return data[index] !== value; })) {
                delete states[entry.path];
                return read(entry, token);
            }
            data = data.subarray(anchor.length);
            var end = data.length - 1;
            while (end >= 0 && data[end] !== 10) end--;
            if (end < 0) { status.message = QIT._t('watch.pending'); return false; }
            var text = new TextDecoder('utf-8').decode(data.subarray(0, end + 1)), prefix = cursor.prefix;
            if (!prefix) {
                var lines = text.split(/\r?\n/).filter(function (line) { return line.trim(); });
                var header = QIT.extractHeaderAndMetadata(lines, QIT.detectDelimiter(lines.slice(0, 15)));
                if (!header.headers.length) throw new Error('No log header: ' + entry.path);
                prefix = lines.slice(0, header.headerRowIndex + 1).join('\n') + '\n';
            }
            var rowOffset = !reset && file ? file.records.length : 0;
            return QIT.worker.parse((reset ? '' : prefix) + text, entry.name, cursor.fileId, { rowOffset: rowOffset }).then(function (result) {
                if (token !== generation) return false;
                if (!result.file) throw new Error('Invalid log: ' + entry.path);
                var records = result.file.records;
                records.forEach(function (record, index) { record.id = cursor.fileId + '_' + (rowOffset + index); });
                if (!reset && file) {
                    result.file.records = file.records.concat(records);
                    result.file.stationName = file.stationName;
                    result.file.modelName = file.modelName;
                    result.file.stimulusInfo = file.stimulusInfo;
                }
                if (file) result.file.active = file.active;
                result.file.recordCount = result.file.records.length;
                QIT.adoptParsedFile(result, identity);
                states[entry.path] = { offset: cursor.offset + end + 1, prefix: prefix, fileId: cursor.fileId,
                    tail: Array.from(data.subarray(Math.max(0, end + 1 - 64), end + 1)), size: entry.size, modified: entry.lastModified };
                status.updates++;
                return true;
            });
        });
    }
    function refresh() {
        if (!provider || !status.running) return Promise.resolve();
        if (busy) return busy;
        var token = generation, changed = 0, failures = 0;
        status.checking = true; status.message = ''; update();
        busy = provider.list().then(function (entries) {
            if (token !== generation) return;
            entries = entries.filter(function (entry) { return /\.(log|txt|csv)$/i.test(entry.name) && (!summaryOnly || /summary/i.test(entry.name)); });
            status.files = entries.length;
            var chain = Promise.resolve();
            entries.forEach(function (entry) {
                chain = chain.then(function () {
                    if (token !== generation) return;
                    return read(entry, token).then(function (didChange) { if (didChange) changed++; }, function () { delete states[entry.path]; failures++; });
                });
            });
            return chain;
        }).then(function () {
            if (token !== generation) return;
            if (changed) {
                QIT.applyFileFiltersAndRecalculate();
                if (QIT.syncAuditWithKlippelLogs) QIT.syncAuditWithKlippelLogs();
            }
            status.checked = new Date().toLocaleTimeString();
            if (failures) status.message = QIT._t('watch.retry', failures);
            QIT.bus.emit('watch:updated', { changed: changed, failures: failures });
        }).catch(function (error) {
            if (token !== generation) return;
            status.message = QIT._t(error.name === 'NotAllowedError' ? 'watch.permission' : 'watch.error', error.message);
        }).then(function () {
            busy = null;
            if (token !== generation) return;
            status.checking = false; update();
            clearTimeout(timer); timer = setTimeout(refresh, 2000);
        });
        return busy;
    }
    function stop() {
        generation++; clearTimeout(timer);
        var ending = provider && provider.stop ? provider.stop().catch(function () {}) : Promise.resolve();
        provider = null; states = Object.create(null); status.running = false; status.checking = false; update();
        return ending;
    }
    function start(next) {
        var ending = stop(), token = generation;
        return Promise.all([ending, Promise.resolve(busy)]).then(function () {
            if (token !== generation) return;
            provider = next;
            return next.start ? next.start() : null;
        }).then(function () {
            if (token !== generation) return;
            status.folder = next.name; status.running = true; status.updates = 0; status.message = '';
            return refresh();
        });
    }
    function choose() {
        var work;
        if (QIT.host.available()) work = QIT.host.call('ChooseWatchFolder').then(function (path) { if (path) return start(QIT.host.watchProvider(path)); });
        else if (window.showDirectoryPicker) work = window.showDirectoryPicker({ mode: 'read' }).then(function (handle) { return start(webProvider(handle)); });
        else { status.message = QIT._t('watch.unsupported'); update(); return Promise.resolve(); }
        return work.catch(function (error) { if (error.name !== 'AbortError') { status.message = QIT._t('watch.error', error.message); update(); } });
    }
    QIT.watch = { choose: choose, start: start, stop: stop, refresh: refresh, webProvider: webProvider,
        status: function () { return Object.assign({}, status); },
        setSummaryOnly: function (value) { summaryOnly = !!value; return refresh(); } };
    QIT.bus.on('watch:native-change', function () { if (status.running) refresh(); });
    QIT.bus.on('i18n:changed', update);
    QIT.bus.on('workspace:restored', stop);
    document.addEventListener('DOMContentLoaded', update);
    if (window.addEventListener) window.addEventListener('beforeunload', stop);
})(window.QIT);
