/* core/toast.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.showToast = function (msg) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
  var container = document.getElementById('toast-container');
  if (!container) return;
  var toast = document.createElement('div');
  toast.className = "toast toast-".concat(type);
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(function () {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(function () {
      if (typeof toast.remove === 'function') {
        toast.remove();
      } else if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, QIT.CFG.TOAST_MS);
};
})(window.QIT);
