/* core/clipboard.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.copyTextSafe = function (text, successMsg) {
  if (!text) return;
  var done = function done() {
    return QIT.showToast(successMsg || QIT._t(' Đã sao chép vào Clipboard!'), 'success');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(function () {
      return QIT.fallbackCopy(text, done);
    });
  } else {
    QIT.fallbackCopy(text, done);
  }
};
QIT.fallbackCopy = function (text, cb) {
  try {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    if (cb) cb();
  } catch (e) {
    QIT.showToast(QIT._t(' Không thể truy cập Clipboard tự động.'), 'warning');
  }
};
})(window.QIT);
