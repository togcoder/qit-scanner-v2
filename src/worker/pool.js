(function (QIT) {
    'use strict';
    var worker = null, nextId = 0, pending = {}, disabled = false;
    function fallback(request) {
        return new Promise(function (resolve, reject) {
            setTimeout(function () {
                try {
                    var context = QIT.worker.bootstrap();
                    QIT.worker.factories.forEach(function (factory) { factory(context); });
                    resolve(QIT.worker.run(context, request, function (percent) {
                        QIT.bus.emit('parse:progress', { fileId: request.fileId, percent: percent, fallback: true });
                    }));
                } catch (error) { reject(error); }
            }, 0);
        });
    }
    function start() {
        if (worker || disabled) return worker;
        var source = "'use strict'; var window=self; var localStorage={getItem:function(){return null;},setItem:function(){}};";
        source += 'var context=(' + QIT.worker.bootstrap.toString() + ')();';
        QIT.worker.factories.forEach(function (factory) { source += '(' + factory.toString() + ')(context);'; });
        source += 'var run=' + QIT.worker.run.toString() + ';';
        source += 'onmessage=function(e){var m=e.data;try{var result=run(context,m.request,function(percent){postMessage({id:m.id,percent:percent});});postMessage({id:m.id,result:result});}catch(error){postMessage({id:m.id,error:error.message});}};';
        var url = URL.createObjectURL(new Blob([source], { type: 'application/javascript' }));
        try {
            worker = new Worker(url);
            worker.onmessage = function (event) {
                var data = event.data, job = pending[data.id];
                if (!job) return;
                if (typeof data.percent === 'number') {
                    QIT.bus.emit('parse:progress', { fileId: job.request.fileId, percent: data.percent });
                    return;
                }
                clearTimeout(job.timer);
                delete pending[data.id];
                if (data.error) job.reject(new Error(data.error)); else job.resolve(data.result);
            };
            worker.onerror = function (event) {
                event.preventDefault();
                QIT.worker.stop(); disabled = true;
            };
        } catch (error) { disabled = true; }
        finally { URL.revokeObjectURL(url); }
        return worker;
    }
    QIT.worker.parse = function (text, name, fileId, options) {
        var request = { text: text, name: name, fileId: fileId, cfg: Object.assign({}, QIT.CFG), rowOffset: options && options.rowOffset || 0 };
        if ((options && options.fallback) || !start()) return fallback(request);
        return new Promise(function (resolve, reject) {
            var id = ++nextId;
            pending[id] = { request: request, resolve: resolve, reject: reject,
                timer: setTimeout(function () { QIT.worker.stop(); }, 60000) };
            worker.postMessage({ id: id, request: request });
        });
    };
    QIT.worker.stop = function () {
        if (worker) worker.terminate();
        worker = null;
        Object.keys(pending).forEach(function (id) {
            var job = pending[id]; delete pending[id]; clearTimeout(job.timer);
            fallback(job.request).then(job.resolve, job.reject);
        });
    };
})(window.QIT);
