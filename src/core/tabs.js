/* core/tabs.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.currentTab = 'scan';
QIT.switchTab = function (tabId) {
  if (tabId === 'settings') {
    QIT.openSettingsModal();
    return;
  }

  // Tự động giải phóng màn hình nạp ban đầu khi người dùng chủ động chọn bất kỳ tab nào
  var setupScr = document.getElementById('setup-screen');
  var mainScr = document.getElementById('main-app-screen');
  if (setupScr && !setupScr.classList.contains('hidden')) {
    setupScr.classList.add('hidden');
  }
  if (mainScr && mainScr.classList.contains('hidden')) {
    mainScr.classList.remove('hidden');
  }
  QIT.currentTab = tabId;

  // Cập nhật trạng thái các nút tab
  document.querySelectorAll('.header-nav .nav-tab').forEach(function (btn) {
    btn.classList.remove('active');
  });
  var activeBtn = document.getElementById('tab-btn-' + tabId);
  if (activeBtn) activeBtn.classList.add('active');

  // Cập nhật hiển thị các pane
  document.querySelectorAll('.tab-pane').forEach(function (pane) {
    pane.classList.remove('active');
    pane.classList.add('hidden');
  });
  var activePane = document.getElementById('pane-' + tabId);
  if (activePane) {
    activePane.classList.remove('hidden');
    activePane.classList.add('active');
  }

  // Render nội dung tương ứng theo tab
  if (tabId === 'scan') {
    QIT.renderScanStatsOverview();
    QIT.renderScanHistoryTable();
    QIT.focusActiveScanInput();
  } else if (tabId === 'audit') {
    QIT.renderAuditDashboard();
    QIT.focusActiveScanInput();
  } else if (tabId === 'analysis') {
    QIT.renderAnalysisDashboard();
  } else if (tabId === 'parametric') {
    QIT.renderParametricDashboard();
  } else if (tabId === 'files') {
    QIT.renderFilesManager();
  }
  QIT.updateStatusBar();
};
QIT.focusActiveScanInput = function () {
  var id = QIT.currentTab === 'audit' ? 'audit-scanner-input' : 'scanner-input';
  var el = document.getElementById(id);
  if (el && el.offsetParent !== null) {
    setTimeout(function () {
      if (!QIT.isUserInteractingWithUI || !QIT.isUserInteractingWithUI()) el.focus();
    }, 100);
  }
};
})(window.QIT);
