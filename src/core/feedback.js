/* core/feedback.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.initTactileAcousticRipple = function () {
  if (typeof document === 'undefined') return;
  document.addEventListener('pointerdown', function (e) {
    var target = e.target.closest('.btn, .nav-tab, .kpi-card[onclick], .hourly-card, .btn-scan, button, .agc-btn');
    if (!target || target.disabled || target.classList.contains('disabled')) return;

    // Âm phản hồi click siêu nhẹ chuẩn cơ học
    if (!QIT.audioMuted && typeof QIT.playScanSound === 'function') {
      QIT.playScanSound('CLICK');
    }
    var rect = target.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 2;
    var x = e.clientX - rect.left - size / 2;
    var y = e.clientY - rect.top - size / 2;
    var ripple = document.createElement('span');
    ripple.className = 'qit-acoustic-ripple';
    ripple.style.width = "".concat(size, "px");
    ripple.style.height = "".concat(size, "px");
    ripple.style.left = "".concat(x, "px");
    ripple.style.top = "".concat(y, "px");
    target.appendChild(ripple);
    setTimeout(function () {
      if (ripple && ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
    }, 550);
  }, {
    passive: true
  });
};
})(window.QIT);
