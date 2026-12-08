/* core/splash.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.showSplash = function (title, sub) {
  var splash = document.getElementById('qit-splash');
  if (!splash) return;
  if (title) {
    var titleEl = splash.querySelector('.qit-splash-title');
    if (titleEl) titleEl.textContent = title;
  }
  if (sub) {
    var subEl = splash.querySelector('.qit-splash-sub');
    if (subEl) subEl.textContent = sub;
  }
  splash.setAttribute('data-qit-open', 'true');
};
QIT.hideSplash = function () {
  var splash = document.getElementById('qit-splash');
  if (!splash) return;
  splash.removeAttribute('data-qit-open');
};
QIT.setProcessingButtonState = function (isProcessing, text) {
  var btn = document.getElementById('btn-process');
  if (btn) {
    btn.disabled = isProcessing;
    btn.innerText = text;
  }
};
})(window.QIT);
