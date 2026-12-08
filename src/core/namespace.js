/* QIT owns application services. No network or module loader is needed on file://. */
(function (root) {
    'use strict';
    var QIT = root.QIT = root.QIT || {};
    QIT.version = '3.0.0';
    QIT.worker = { factories: [] };
    var listeners = {};
    QIT.bus = {
        on: function (name, fn) {
            (listeners[name] || (listeners[name] = [])).push(fn);
            return function () { QIT.bus.off(name, fn); };
        },
        off: function (name, fn) {
            var list = listeners[name] || [], index = list.indexOf(fn);
            if (index >= 0) list.splice(index, 1);
        },
        emit: function (name, data) {
            (listeners[name] || []).slice().forEach(function (fn) { fn(data); });
        }
    };
})(window);
