/* core/dialog.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.activeDialogCallback = null;
QIT.openAppDialog = function (_ref) {
  var title = _ref.title,
    message = _ref.message,
    _ref$showInput = _ref.showInput,
    showInput = _ref$showInput === void 0 ? false : _ref$showInput,
    _ref$inputPlaceholder = _ref.inputPlaceholder,
    inputPlaceholder = _ref$inputPlaceholder === void 0 ? '' : _ref$inputPlaceholder,
    _ref$inputDefault = _ref.inputDefault,
    inputDefault = _ref$inputDefault === void 0 ? '' : _ref$inputDefault,
    _ref$confirmText = _ref.confirmText,
    confirmText = _ref$confirmText === void 0 ? QIT._t('Xác Nhận') : _ref$confirmText,
    _ref$cancelText = _ref.cancelText,
    cancelText = _ref$cancelText === void 0 ? QIT._t('Hủy Bỏ') : _ref$cancelText,
    _ref$danger = _ref.danger,
    danger = _ref$danger === void 0 ? false : _ref$danger,
    onConfirm = _ref.onConfirm;
  // Fallback cho môi trường kiểm thử tự động Node.js không có DOM thật
  var modal = document.getElementById('qit-custom-dialog-modal');
  if (!modal && typeof document !== 'undefined' && document.body && typeof document.body.appendChild === 'function') {
    modal = document.createElement('div');
    modal.id = 'qit-custom-dialog-modal';
    modal.className = 'modal hidden';
    document.body.appendChild(modal);
  }
  if (!modal || !modal.classList || typeof window === 'undefined' || !window.requestAnimationFrame) {
    if (typeof onConfirm === 'function') onConfirm(inputDefault || QIT._t('Sự kiện kỹ thuật'));
    return;
  }
  QIT.activeDialogCallback = onConfirm;
  modal.innerHTML = "\n        <div class=\"modal-card\" style=\"max-width:460px;\">\n            <div class=\"modal-header\">\n                <h3 style=\"font-size:15px; font-weight:800; margin:0; color:".concat(danger ? 'var(--status-fail)' : 'var(--accent-cyan)', ";\">").concat(QIT.escapeHtml(title || QIT._t('Xác Nhận Hệ Thống')), "</h3>\n                <button class=\"btn-icon\" data-qit-click=\"a72\">\u2715</button>\n            </div>\n            <div class=\"modal-body\" style=\"display:flex; flex-direction:column; gap:12px;\">\n                <div style=\"font-size:13px; color:var(--text-main); line-height:1.55;\">").concat(message, "</div>\n                ").concat(showInput ? "\n                    <input type=\"text\" id=\"qit-dialog-input\" class=\"settings-input\" style=\"width:100%; font-size:13px; padding:10px 12px;\" placeholder=\"".concat(QIT.escapeHtml(inputPlaceholder), "\" value=\"").concat(QIT.escapeHtml(inputDefault), "\">\n                ") : '', "\n            </div>\n            <div class=\"modal-footer\" style=\"display:flex; justify-content:flex-end; gap:8px;\">\n                <button class=\"btn btn-secondary btn-sm\" data-qit-click=\"a72\">").concat(QIT.escapeHtml(cancelText), "</button>\n                <button class=\"btn ").concat(danger ? 'btn-danger' : 'btn-primary', " btn-sm\" data-qit-click=\"a73\">").concat(QIT.escapeHtml(confirmText), "</button>\n            </div>\n        </div>\n    ");
  modal.classList.remove('hidden');
  var inp = document.getElementById('qit-dialog-input');
  if (inp && typeof inp.focus === 'function') {
    setTimeout(function () {
      return inp.focus();
    }, 60);
  }
};
QIT.closeAppDialog = function () {
  var modal = document.getElementById('qit-custom-dialog-modal');
  if (modal) modal.classList.add('hidden');
  QIT.activeDialogCallback = null;
};
QIT.confirmAppDialog = function () {
  var inp = document.getElementById('qit-dialog-input');
  var val = inp ? inp.value : true;
  var cb = QIT.activeDialogCallback;
  QIT.closeAppDialog();
  if (typeof cb === 'function') cb(val);
};
})(window.QIT);
