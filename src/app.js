/* app.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.renderAllViews = function () {
  QIT.renderScanStatsOverview();
  QIT.renderScanHistoryTable();
  if (typeof QIT.renderAuditDashboard === 'function') QIT.renderAuditDashboard();
  QIT.renderAnalysisDashboard();
  QIT.renderParametricDashboard();
  QIT.renderFilesManager();
  QIT.updateStatusBar();
};
QIT.resetApp = function () {
  QIT.openAppDialog({
    title: QIT._t(' Nạp Mới & Quản Lý Nguồn Dữ Liệu'),
    message: QIT._t('Bạn muốn quay về màn hình nạp tệp nhật ký Klippel mới (và làm mới dữ liệu log hiện tại)? Dữ liệu các Group kiểm tra danh sách (Audit) vẫn được giữ an toàn.'),
    confirmText: QIT._t(' Về Màn Hình Nạp Tệp'),
    cancelText: QIT._t('Ở Lại'),
    onConfirm: function onConfirm() {
      QIT.resetAllData();
      QIT.filesToLoad = [];
      var prev = document.getElementById('file-list-preview');
      if (prev) prev.innerHTML = '';
      var finput = document.getElementById('file-input');
      if (finput) finput.value = '';
      QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU'));
      document.getElementById('main-app-screen').classList.add('hidden');
      document.getElementById('setup-screen').classList.remove('hidden');
      QIT.updateStatusBar();
    }
  });
};
})(window.QIT);
