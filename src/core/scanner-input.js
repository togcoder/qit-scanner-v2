/* core/scanner-input.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.isUserInteractingWithUI = function () {
  var el = document.activeElement;
  if (el) {
    if (el.id === 'scanner-input' || el.id === 'audit-scanner-input') return false;
    var tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) {
      return true; // Đang gõ ở ô Tên Group, Ghi chú, Tìm kiếm, Batch Size... -> CẤM cướp focus!
    }
  }
  // Nếu người dùng đang bôi đen văn bản trong bảng để copy -> CẤM cướp focus!
  var sel = typeof window !== 'undefined' && window.getSelection ? window.getSelection().toString() : '';
  if (sel && sel.length > 0) return true;
  // Nếu đang mở Modal cấu hình hoặc Dialog -> CẤM cướp focus!
  if (typeof document !== 'undefined') {
    var openModal = document.querySelector('.modal:not(.hidden), .modal-backdrop:not(.hidden)');
    if (openModal) return true;
  }
  return false;
};
QIT.scanInputState = {
  lastKeyTime: 0,
  fastStreakCount: 0,
  autoSubmitTimer: null
};
QIT.onScanInputEvent = function (e, inputEl, submitCallback) {
  var now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
  var delta = now - QIT.scanInputState.lastKeyTime;
  QIT.scanInputState.lastKeyTime = now;
  if (delta < 45) {
    QIT.scanInputState.fastStreakCount++;
  } else if (delta > 150) {
    // Khoảng nghỉ dài -> reset chuỗi gõ nhanh
    QIT.scanInputState.fastStreakCount = 0;
  }
  clearTimeout(QIT.scanInputState.autoSubmitTimer);
  var val = inputEl.value.trim();
  var minLen = QIT.CFG && QIT.CFG.MIN_SCAN_LEN ? QIT.CFG.MIN_SCAN_LEN : 4;

  // CHỈ TỰ ĐỘNG SUBMIT KHÔNG CẦN ENTER KHI PHÁT HIỆN LUỒNG QUÉT TỐC ĐỘ CAO
  // (Súng barcode không cấu hình Enter, hoặc dán Paste, hoặc chuỗi >= 4 ký tự bắn vào < 45ms/ký tự)
  var isPasteOrScannerBurst = e && e.inputType === 'insertFromPaste' || QIT.scanInputState.fastStreakCount >= 3;
  if (isPasteOrScannerBurst && val.length >= minLen) {
    QIT.scanInputState.autoSubmitTimer = setTimeout(function () {
      var finalVal = inputEl.value.trim();
      if (finalVal.length >= minLen) {
        if (typeof submitCallback === 'function') {
          submitCallback(finalVal);
        }
        inputEl.value = '';
        QIT.scanInputState.fastStreakCount = 0;
      }
    }, 110); // Chốt mã ngay sau 110ms kể từ ký tự cuối cùng của súng quét
  }
};
})(window.QIT);
