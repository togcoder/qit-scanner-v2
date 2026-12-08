/* Import adopts completed worker results, so partially parsed files never leak. */
(function (QIT) {
    'use strict';
    QIT.rebuildIndexes = function () {
        QIT.timelineData = [];
        QIT.dictLookupClean.clear(); QIT.dictLookupSeri.clear(); QIT.dictLookupModel.clear();
        QIT.allKnownErrors.clear(); QIT.uniqueErrorsInFile.clear(); QIT.allKnownMetrics.clear();
        QIT.totalLinesParsed = 0;
        QIT.loadedFilesMap.forEach(function (file) {
            file.recordCount = file.records.length;
            file.records.forEach(function (record) {
                QIT.timelineData.push(record); QIT.totalLinesParsed++;
                function latest(map, key) {
                    if (!key) return;
                    var old = map.get(key);
                    if (!old || !old.timestamp || !record.timestamp || record.timestamp >= old.timestamp) map.set(key, record);
                }
                latest(QIT.dictLookupClean, record.cleanSN);
                latest(QIT.dictLookupSeri, record.cleanSeri);
                if (!QIT.dictLookupModel.has(record.modelName)) QIT.dictLookupModel.set(record.modelName, []);
                QIT.dictLookupModel.get(record.modelName).push(record);
                record.errors.forEach(function (error) { QIT.allKnownErrors.add(error); QIT.uniqueErrorsInFile.add(error); });
                Object.keys(record.metrics).forEach(function (key) {
                    var metric = record.metrics[key], known = QIT.allKnownMetrics.get(key);
                    if (!known) {
                        known = { metricName: metric.name, condition: metric.condition, unit: metric.unit,
                            minLimit: metric.minLimit, maxLimit: metric.maxLimit, sampleCount: 0 };
                        QIT.allKnownMetrics.set(key, known);
                    }
                    known.sampleCount++;
                });
            });
        });
    };
    QIT.adoptParsedFile = function (result, identity) {
        if (!result.file) return;
        QIT.loadedFilesMap.forEach(function (file, id) {
            if ((identity && file.sourceIdentity === identity) || (!identity && file.fileName === result.file.fileName)) {
                QIT.loadedFilesMap.delete(id);
            }
        });
        if (identity) result.file.sourceIdentity = identity;
        QIT.loadedFilesMap.set(result.file.fileId, result.file);
        QIT.parseWarnings = QIT.parseWarnings.concat(result.warnings || []);
        QIT.rebuildIndexes();
        QIT.bus.emit('data:changed', { fileId: result.file.fileId, count: result.file.recordCount });
    };
    QIT.processMultipleLogFiles = function (files) {
        if (!files || !files.length) return Promise.resolve();
        QIT.showSplash(QIT._t('ĐANG NẠP DỮ LIỆU...'));
        QIT.setProcessingButtonState(true, QIT._t('ĐANG ĐỌC & PHÂN TÍCH TỆP...'));
        var sequence = Promise.resolve();
        Array.from(files).forEach(function (file, index) {
            sequence = sequence.then(function () {
                var id = 'FILE_' + Date.now() + '_' + index;
                return QIT.readFileAsText(file).then(function (text) {
                    return QIT.worker.parse(text, file.name, id);
                }).then(function (result) { QIT.adoptParsedFile(result, file.webkitRelativePath || file.name); });
            });
        });
        return sequence.then(function () { QIT.completeImport(); QIT.hideSplash(); }, function (error) {
            QIT.hideSplash(); QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU'));
            QIT.showToast(QIT._t(' Đã xảy ra lỗi khi đọc tệp: {0}', error.message), 'error');
            throw error;
        });
    };
})(window.QIT);
