(function (QIT) {
"use strict";
/* ════════════ THỐNG KÊ TUỔI THỌ ROBOT & HIỆU ỨNG TƯƠNG TÁC V2 ════════════ */
QIT.showRobotLifetimeStats = function () {
  if (!QIT.CFG.ENABLE_EASTER_EGGS) return;
  var modal = document.getElementById('robot-stats-modal');
  if (!modal) return;
  var totalEl = document.getElementById('robot-stat-total');
  var passEl = document.getElementById('robot-stat-pass');
  var failEl = document.getElementById('robot-stat-fail');
  var nodataEl = document.getElementById('robot-stat-nodata');
  if (totalEl) totalEl.textContent = QIT.robotLifetimeStats.total.toLocaleString();
  if (passEl) passEl.textContent = QIT.robotLifetimeStats.pass.toLocaleString();
  if (failEl) failEl.textContent = QIT.robotLifetimeStats.fail.toLocaleString();
  if (nodataEl) nodataEl.textContent = QIT.robotLifetimeStats.nodata.toLocaleString();
  modal.classList.remove('hidden');
};
QIT.closeRobotLifetimeModal = function () {
  var modal = document.getElementById('robot-stats-modal');
  if (modal) modal.classList.add('hidden');
};
QIT.triggerConfetti = function () {
  if (QIT.CFG.ENABLE_EASTER_EGGS && window.QIT && QIT.bus) QIT.bus.emit('audit:complete');
};
})(window.QIT);
