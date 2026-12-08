(function (QIT) {
"use strict";
/**
 * Xử lý danh sách tệp được chọn từ File/Folder picker hoặc Drag-Drop
 */
QIT.handleSelectedFiles = function (files) {
  var isFromFolder = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var autoProcess = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  // Lọc theo phần mở rộng hợp lệ (.log, .txt, .csv)
  var validFiles = files.filter(function (f) {
    var lower = f.name.toLowerCase();
    return lower.endsWith('.log') || lower.endsWith('.txt') || lower.endsWith('.csv');
  });
  if (validFiles.length === 0) {
    QIT.showToast(QIT._t(' Vui lòng chọn tệp có định dạng .log, .txt hoặc .csv'), 'warning');
    return;
  }

  // Tự động lọc tệp Summary nếu bật tùy chọn hoặc nạp từ thư mục
  var shouldFilterSummary = QIT.CFG.AUTO_FILTER_SUMMARY_ONLY !== false;
  if (shouldFilterSummary && isFromFolder) {
    var summaryFiles = validFiles.filter(function (f) {
      return /summary/i.test(f.name);
    });
    if (summaryFiles.length > 0) {
      QIT.showToast(QIT._t(' Đã tự động lọc {0} tệp Summary!', summaryFiles.length), 'success');
      validFiles = summaryFiles;
    } else {
      QIT.showToast(QIT._t(' Không tìm thấy chữ "Summary" trong tên. Đã nạp {0} tệp nhật ký.', validFiles.length), 'info');
    }
  }
  QIT.filesToLoad = validFiles;
  QIT.renderFilePreviewList();
  QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU') + " (".concat(QIT.filesToLoad.length, " T\u1EC7p)"));

  // Tự động xử lý nạp tệp ngay nếu:
  // 1. autoProcess được yêu cầu
  // 2. Hoặc người dùng đang thao tác trong màn hình làm việc chính (các Tab 1, 3, 4, 5)
  // 3. Hoặc được nạp từ thư mục (Folder Picker / Fast Scan / Drop Thư mục)
  var setupScr = document.getElementById('setup-screen');
  var isSetupVisible = setupScr && !setupScr.classList.contains('hidden');
  if (autoProcess || !isSetupVisible || isFromFolder) {
    QIT.processMultipleLogFiles(validFiles);
  }
};
QIT.renderFilePreviewList = function () {
  var preview = document.getElementById('file-list-preview');
  var processBtn = document.getElementById('btn-process');
  if (!preview) return;
  if (QIT.filesToLoad.length === 0) {
    preview.innerHTML = '';
    if (processBtn) processBtn.disabled = true;
    return;
  }
  var html = '<div class="preview-stack" style="max-height:180px; overflow-y:auto; text-align:left;">';
  QIT.filesToLoad.forEach(function (f, idx) {
    var displayName = f.webkitRelativePath || f.name;
    var isSum = /summary/i.test(f.name);
    html += "\n            <div class=\"preview-item\" style=\"display:flex; justify-content:space-between; align-items:center; padding:6px 10px; border-bottom:1px solid rgba(255,255,255,0.05); font-size:12px;\">\n                <div style=\"display:flex; align-items:center; gap:8px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;\">\n                    <span class=\"preview-icon\">".concat(isSum ? '' : '', "</span>\n                    <span class=\"preview-name\" style=\"font-weight:").concat(isSum ? '700' : '500', "; color:").concat(isSum ? 'var(--accent-blue)' : 'var(--text-main)', ";\" title=\"").concat(QIT.escapeHtml(displayName), "\">").concat(QIT.escapeHtml(displayName), "</span>\n                </div>\n                <span class=\"preview-size\" style=\"font-family:var(--font-mono); font-size:11px; color:var(--text-muted); margin-left:12px;\">").concat(QIT.formatBytes(f.size), "</span>\n            </div>\n        ");
  });
  html += '</div>';
  preview.innerHTML = html;
  if (processBtn) processBtn.disabled = false;
};
})(window.QIT);
