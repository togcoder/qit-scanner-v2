/* Serialized factories keep parser and fallback on the identical engine. */
(function (QIT) {
    'use strict';
    function run(context, request, progress) {
        context.resetAllData();
        Object.assign(context.CFG, request.cfg || {});
        context.totalLinesParsed = request.rowOffset || 0;
        context.parseProgress = progress;
        context.processSingleLogFile(request.text, request.name, request.fileId);
        return {
            file: context.loadedFilesMap.get(request.fileId) || null,
            metrics: Array.from(context.allKnownMetrics.entries()),
            errors: Array.from(context.allKnownErrors),
            lines: context.totalLinesParsed,
            warnings: context.parseWarnings
        };
    }
    function bootstrap() {
        var context = { _t: function (key) {
            var args = arguments;
            return key.replace(/\{(\d+)\}/g, function (_, n) { return args[Number(n) + 1]; });
        } };
        return context;
    }
    QIT.worker.run = run;
    QIT.worker.bootstrap = bootstrap;
})(window.QIT);
