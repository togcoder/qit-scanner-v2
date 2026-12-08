(function (QIT) {
"use strict";
/* ════════════ GIAO DIỆN QUẢN LÝ ĐA TỆP & TRẠM ĐO (FILES UI) V2 PRO ════════════ */
QIT.renderFilesManager = function () {
  var container = document.getElementById('files-manager-container');
  if (!container) return;
  if (QIT.loadedFilesMap.size === 0) {
    container.innerHTML = "\n            <div class=\"card\" style=\"padding:48px 24px; text-align:center; max-width:720px; margin:20px auto;\">\n                <div style=\"font-size:48px; margin-bottom:14px;\"></div>\n                <h3 style=\"font-size:17px; font-weight:900; margin:0 0 8px; color:var(--text-main);\">".concat(QIT._t('CHƯA CÓ TỆP NHẬT KÝ KLIPPEL NÀO ĐƯỢC NẠP'), "</h3>\n                <p style=\"font-size:12.5px; color:var(--text-muted); line-height:1.6; margin:0 auto 24px;\">\n                    ").concat(QIT._t('Bạn có thể nạp ngay Bộ dữ liệu mẫu đa trạm của Klippel để trải nghiệm hệ thống, hoặc chọn thư mục / tệp nhật ký (.log, .txt, .csv) từ máy tính.'), "\n                </p>\n                <div style=\"display:flex; justify-content:center; gap:12px; flex-wrap:wrap;\">\n                    <button class=\"btn btn-primary\" data-qit-click=\"a9\" style=\"padding:10px 22px; font-weight:800; font-size:13px;\">\n                        ").concat(QIT._t(' Nạp Bộ Dữ Liệu Mẫu (3 Trạm · 3 Ca)'), "\n                    </button>\n                    <button class=\"btn btn-outline\" data-qit-click=\"a94\" style=\"padding:10px 20px; font-size:13px;\">\n                        ").concat(QIT._t(' Quét Thư Mục Summary'), "\n                    </button>\n                    <button class=\"btn btn-secondary\" data-qit-click=\"a20\" style=\"padding:10px 20px; font-size:13px;\">\n                        ").concat(QIT._t(' Chọn Tệp Riêng Lẻ'), "\n                    </button>\n                </div>\n            </div>\n        ");
    return;
  }
  var activeCount = Array.from(QIT.loadedFilesMap.values()).filter(function (f) {
    return f.active;
  }).length;
  var html = "\n        <div class=\"card\" style=\"padding:16px 20px; margin-bottom:16px;\">\n            <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;\">\n                <div>\n                    <h3 style=\"font-size:16px; font-weight:900; margin:0;\">".concat(QIT._t(' QUẢN LÝ ĐA TỆP LOG & TRẠM ĐO KLIPPEL ({0}/{1} TỆP ĐANG BẬT)', activeCount, QIT.loadedFilesMap.size), "</h3>\n                    <div style=\"font-size:11.5px; color:var(--text-muted); margin-top:3px;\">\n                        ").concat(QIT._t('Tổng số bản ghi đang kích hoạt: {0} mẫu · Bật/tắt checkbox từng trạm để lọc báo cáo toàn cục', "<strong style=\"color:var(--accent-cyan); font-family:var(--font-mono);\">".concat(QIT.filteredTimelineData.length.toLocaleString(), "</strong>")), "\n                    </div>\n                </div>\n                <div style=\"display:flex; gap:8px; flex-wrap:wrap;\">\n                    <button class=\"btn btn-primary btn-sm\" data-qit-click=\"a20\">").concat(QIT._t('+ Nạp Thêm Tệp Log'), "</button>\n                    <button class=\"btn btn-outline btn-sm\" data-qit-click=\"a94\">").concat(QIT._t(' Quét Thư Mục'), "</button>\n                    <button class=\"btn btn-secondary btn-sm\" data-qit-click=\"a124\">").concat(QIT._t('✓ Bật Tất Cả'), "</button>\n                    <button class=\"btn btn-secondary btn-sm\" data-qit-click=\"a125\">").concat(QIT._t('✕ Tắt Tất Cả'), "</button>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"files-grid\">\n    ");
  QIT.loadedFilesMap.forEach(function (fileInfo) {
    var passCount = fileInfo.records.filter(function (r) {
      return QIT.isRecordPass(r);
    }).length;
    var failCount = fileInfo.records.length - passCount;
    var passRate = fileInfo.records.length > 0 ? passCount / fileInfo.records.length * 100 : 0;
    var rateColor = passRate >= 92 ? '#10b981' : passRate >= 85 ? '#f59e0b' : '#ef4444';
    var isSolo = QIT.currentActiveFileFilter === fileInfo.fileId;
    html += "\n            <div class=\"file-card ".concat(fileInfo.active ? 'active-file' : 'inactive-file', "\">\n                <div class=\"file-card-header\">\n                    <div style=\"display:flex; align-items:flex-start; gap:10px; min-width:0; flex:1;\">\n                        <input type=\"checkbox\" ").concat(fileInfo.active ? 'checked' : '', " data-qit-change=\"a126\" data-qit-arg-0=\"").concat(QIT.escapeHtml(fileInfo.fileId), "\" style=\"width:18px; height:18px; margin-top:2px; accent-color:var(--accent-cyan); cursor:pointer;\">\n                        <div style=\"min-width:0; flex:1;\">\n                            <div style=\"display:flex; align-items:center; gap:6px; flex-wrap:wrap;\">\n                                <span style=\"font-size:14px; font-weight:800; color:var(--accent-blue);\">").concat(QIT.escapeHtml(fileInfo.stationName), "</span>\n                                <span class=\"meta-chip\">").concat(QIT.escapeHtml(fileInfo.stimulusInfo || 'Standard QC'), "</span>\n                            </div>\n                            <div class=\"file-card-title\" title=\"").concat(QIT.escapeHtml(fileInfo.fileName), "\" style=\"margin-top:3px; color:var(--text-muted); font-family:var(--font-mono); font-size:11px;\">\n                                ").concat(QIT.escapeHtml(fileInfo.fileName), "\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"file-card-yield\" style=\"color:").concat(rateColor, "; font-weight:900; font-size:18px; font-family:var(--font-mono);\">\n                        ").concat(passRate.toFixed(1), "%\n                    </div>\n                </div>\n\n                <!-- Thanh ti\u1EBFn \u0111\u1ED9 Yield tr\u1EF1c quan -->\n                <div style=\"height:6px; border-radius:6px; background:rgba(255,255,255,0.06); overflow:hidden;\">\n                    <div style=\"height:100%; width:").concat(passRate.toFixed(1), "%; background:").concat(rateColor, "; border-radius:6px;\"></div>\n                </div>\n\n                <div class=\"file-card-body\">\n                    <div class=\"file-stat-row\">\n                        <span>").concat(QIT._t('Mã Model / Lô hàng:'), "</span>\n                        <strong style=\"color:var(--accent-cyan);\">").concat(QIT.escapeHtml(fileInfo.modelName || '—'), "</strong>\n                    </div>\n                    <div class=\"file-stat-row\">\n                        <span>").concat(QIT._t('Số bản ghi đo:'), "</span>\n                        <strong>").concat(QIT._t('{0} mẫu', fileInfo.recordCount.toLocaleString()), "</strong>\n                    </div>\n                    <div class=\"file-stat-row\">\n                        <span>").concat(QIT._t('Đạt (PASS) / Lỗi (FAIL):'), "</span>\n                        <span><strong style=\"color:#10b981;\">").concat(passCount, "</strong> / <strong style=\"color:#ef4444;\">").concat(failCount, "</strong></span>\n                    </div>\n                    <div class=\"file-stat-row\">\n                        <span>").concat(QIT._t('Cấu trúc Schema:'), "</span>\n                        <strong>").concat(QIT._t('{0} Tasks · {1} Thông số', fileInfo.schema.verdictCols.length, fileInfo.schema.metricCols.length), "</strong>\n                    </div>\n                </div>\n\n                <div class=\"file-card-footer\">\n                    <button class=\"btn btn-sm ").concat(isSolo ? 'btn-primary' : 'btn-outline', "\" style=\"flex:1;\" data-qit-click=\"a127\" data-qit-arg-0=\"").concat(QIT.escapeHtml(fileInfo.fileId), "\">\n                        ").concat(isSolo ? QIT._t(' Đang Lọc Riêng Trạm Này') : QIT._t(' Chỉ Xem Trạm Này'), "\n                    </button>\n                    ").concat(isSolo ? "<button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a128\">".concat(QIT._t('Bỏ Lọc'), "</button>") : '', "\n                    <button class=\"btn btn-sm btn-outline-danger\" data-qit-click=\"a129\" data-qit-arg-0=\"").concat(QIT.escapeHtml(fileInfo.fileId), "\" title=\"").concat(QIT._t('Gỡ tệp này khỏi phiên làm việc'), "\">").concat(QIT._t(' Gỡ'), "</button>\n                </div>\n            </div>\n        ");
  });
  html += '</div>';
  container.innerHTML = html;
};
QIT.toggleFileActive = function (fileId) {
  var f = QIT.loadedFilesMap.get(fileId);
  if (f) {
    f.active = !f.active;
    QIT.applyFileFiltersAndRecalculate();
  }
};
QIT.setAllFilesActive = function (isActive) {
  QIT.loadedFilesMap.forEach(function (f) {
    return f.active = isActive;
  });
  QIT.currentActiveFileFilter = 'ALL';
  QIT.applyFileFiltersAndRecalculate();
};
QIT.filterSoloFile = function (fileId) {
  QIT.currentActiveFileFilter = QIT.currentActiveFileFilter === fileId ? 'ALL' : fileId;
  QIT.applyFileFiltersAndRecalculate();
};
QIT.removeLoadedFile = function (fileId) {
  var f = QIT.loadedFilesMap.get(fileId);
  if (!f) return;
  QIT.loadedFilesMap.delete(fileId);
  QIT.timelineData = QIT.timelineData.filter(function (r) {
    return r.fileId !== fileId;
  });
  if (QIT.currentActiveFileFilter === fileId) QIT.currentActiveFileFilter = 'ALL';

  // Rebuild lookup maps
  QIT.dictLookupClean.clear();
  QIT.dictLookupSeri.clear();
  QIT.dictLookupModel.clear();
  QIT.timelineData.forEach(function (r) {
    if (r.cleanSN) QIT.dictLookupClean.set(r.cleanSN, r);
    if (r.cleanSeri && r.cleanSeri !== r.cleanSN) QIT.dictLookupSeri.set(r.cleanSeri, r);
    if (r.modelName) {
      if (!QIT.dictLookupModel.has(r.modelName)) QIT.dictLookupModel.set(r.modelName, []);
      QIT.dictLookupModel.get(r.modelName).push(r);
    }
  });
  QIT.applyFileFiltersAndRecalculate();
  QIT.showToast(QIT._t(' Đã gỡ tệp [{0}]', f.fileName), 'info');
};
})(window.QIT);
