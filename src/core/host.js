/* Native bridge is optional. Native paths are restricted by the host to picker grants. */
(function (QIT) {
    'use strict';
    function bridge() { return window.chrome && window.chrome.webview && window.chrome.webview.hostObjects && window.chrome.webview.hostObjects.qitHost; }
    function call(method, args) {
        var host = bridge();
        if (!host) return Promise.reject(new Error('Native host is unavailable'));
        return Promise.resolve(host[method].apply(host, args || []));
    }
    function bytes(base64) {
        var raw = atob(base64), result = new Uint8Array(raw.length);
        for (var i = 0; i < raw.length; i++) result[i] = raw.charCodeAt(i);
        return result;
    }
    QIT.host = {
        available: function () { return !!bridge(); }, call: call,
        watchProvider: function (name) {
            return { name: name, identity: 'native:' + name,
                start: function () { return call('StartWatch'); },
                list: function () {
                    return call('ListWatchFiles').then(function (json) {
                        return JSON.parse(json).map(function (entry) {
                            entry.read = function (offset) { return call('ReadWatchFile', [entry.path, offset]).then(bytes); };
                            return entry;
                        });
                    });
                }, stop: function () { return call('StopWatch'); } };
        }
    };
    if (window.chrome && window.chrome.webview) window.chrome.webview.addEventListener('message', function (event) {
        if (event.data && event.data.type === 'watch:changed') QIT.bus.emit('watch:native-change');
    });
})(window.QIT);
