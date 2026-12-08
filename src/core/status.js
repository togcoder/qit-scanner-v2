/* core/status.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.updateStatusBar = function () {
  var stEl = document.getElementById('sb-stations');
  var cyEl = document.getElementById('sb-cycle');
  var recEl = document.getElementById('sb-records');
  var limEl = document.getElementById('sb-limits');
  var fpyEl = document.getElementById('sb-fpy');
  var audEl = document.getElementById('sb-audit');
  var navFilesBadge = document.getElementById('nav-badge-files');
  var navAuditBadge = document.getElementById('nav-badge-audit');
  var activeFiles = Array.from(QIT.loadedFilesMap.values()).filter(function (f) {
    return f.active;
  });
  var activeStations = Array.from(new Set(activeFiles.map(function (f) {
    return f.stationName;
  })));
  if (stEl) {
    stEl.textContent = activeStations.length > 0 ? "".concat(activeStations.join(' · '), " (").concat(QIT._t('{0}/{1} tệp', activeFiles.length, QIT.loadedFilesMap.size), ")") : QIT._t('Chưa nạp tệp');
  }
  if (cyEl) {
    cyEl.textContent = "".concat(QIT.currentGapThreshold, " ").concat(QIT._t('phút'));
  }
  if (recEl) {
    recEl.textContent = QIT._t('{0} mẫu ({1} DUT)', QIT.filteredTimelineData.length.toLocaleString(), QIT.analysisData.uniqueUnitsCount.toLocaleString());
  }
  if (fpyEl) {
    fpyEl.textContent = QIT.filteredTimelineData.length > 0 ? "".concat((QIT.analysisData.fpy || 0).toFixed(1), "% / ").concat((QIT.analysisData.finalPassRate || 0).toFixed(1), "%") : '—';
  }
  if (limEl) {
    limEl.textContent = QIT.allKnownMetrics.size > 0 ? QIT._t('{0} thông số SPC', QIT.allKnownMetrics.size) : QIT._t('Sẵn sàng');
  }
  if (audEl) {
    var gCount = QIT.auditState && QIT.auditState.groups ? QIT.auditState.groups.length : 0;
    var tot = QIT.auditState && QIT.auditState.targetList ? QIT.auditState.targetList.length : 0;
    var sc = QIT.auditState && QIT.auditState.scannedCount ? QIT.auditState.scannedCount : 0;
    audEl.textContent = tot > 0 ? QIT._t('{0}/{1} mã ({2} Group)', sc, tot, gCount) : QIT._t('0 mã');
  }
  if (navFilesBadge) {
    navFilesBadge.textContent = QIT.loadedFilesMap.size;
    navFilesBadge.style.display = QIT.loadedFilesMap.size > 0 ? 'inline-flex' : 'none';
  }
  if (navAuditBadge) {
    var _gCount = QIT.auditState && QIT.auditState.groups ? QIT.auditState.groups.length : 0;
    navAuditBadge.textContent = _gCount > 0 ? "".concat(_gCount, "G") : '';
    navAuditBadge.style.display = _gCount > 0 ? 'inline-flex' : 'none';
  }
};
QIT.initRealtimeClock = function () {
  function tick() {
    var clockEl = document.getElementById('sb-clock');
    if (clockEl) {
      clockEl.textContent = new Date().toLocaleTimeString('vi-VN', {
        hour12: false
      });
    }
  }
  tick();
  setInterval(tick, 1000);
};
})(window.QIT);
