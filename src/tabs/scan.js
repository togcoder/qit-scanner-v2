(function (QIT) {
"use strict";
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
/* ════════════ GIAO DIỆN QUÉT SẢN XUẤT THỜI GIAN THỰC (LIVE SCAN UI) V2 PRO ════════════ */
QIT.lastScannedRecord = null;
QIT.lastScannedMatchInfo = null;
QIT.currentScannedSerialsSet = new Set();
// Set of scanned cleanSNs in current session
QIT.onScanInputKeydown = function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    QIT.onScanManualSubmit();
  } else if (e.key === 'Escape') {
    QIT.clearScanInput();
  }
};
QIT.toggleScanClearBtn = function (val) {
  var btn = document.getElementById('btn-scan-clear');
  if (btn) {
    btn.style.display = val && String(val).trim().length > 0 ? 'inline-flex' : 'none';
  }
};
QIT.clearScanInput = function () {
  var input = document.getElementById('scanner-input');
  if (input) {
    input.value = '';
    QIT.toggleScanClearBtn('');
    input.focus();
  }
};
QIT.onScanManualSubmit = function () {
  var input = document.getElementById('scanner-input');
  if (!input) return;
  var val = input.value.trim();
  if (val) {
    QIT.handleScanBarcode(val);
    input.value = '';
    QIT.toggleScanClearBtn('');
    input.focus();
  }
};
QIT.setLiveScanStationFilter = function (station) {
  QIT.liveScanSession.stationFilter = station || 'ALL';
  QIT.renderScanStatsOverview();
  QIT.focusActiveScanInput();
};
QIT.setLiveScanMatchMode = function (mode) {
  QIT.CFG.SCAN_MATCH_MODE = mode === 'exact' ? 'exact' : 'flex';
  QIT.saveCustomConfig();
  QIT.renderScanStatsOverview();
  QIT.showToast(QIT._t('✓ Chế độ so khớp mã vạch: {0}', QIT.CFG.SCAN_MATCH_MODE === 'exact' ? QIT._t('Chính xác 100% (Exact)') : QIT._t('Đa tầng thông minh 3-Tier O(1)')), 'info');
  QIT.focusActiveScanInput();
};
QIT.setScanHistoryFilter = function (filterVal) {
  QIT.liveScanSession.historyFilter = filterVal || 'ALL';
  QIT.renderScanHistoryTable();
};
QIT.onScanHistorySearch = function (q) {
  QIT.liveScanSession.historySearch = String(q || '').trim();
  QIT.renderScanHistoryTable();
};
QIT.triggerQuickSampleScan = function (type) {
  var pool = QIT.filteredTimelineData && QIT.filteredTimelineData.length > 0 ? QIT.filteredTimelineData : QIT.timelineData;
  if (pool.length === 0) {
    QIT.loadBuiltInDemoKlippelLogs();
    return;
  }
  var candidate = null;
  if (type === 'PASS') {
    candidate = pool.find(function (r) {
      return QIT.isRecordPass(r);
    });
  } else if (type === 'FAIL') {
    candidate = pool.find(function (r) {
      return !QIT.isRecordPass(r);
    });
  } else if (type === 'PURE_SERIAL') {
    candidate = pool.find(function (r) {
      return r.serialNo && r.serialNo !== r.displayID;
    });
    if (candidate) {
      QIT.handleScanBarcode(candidate.serialNo);
      return;
    }
  }
  if (!candidate) candidate = pool[0];
  if (candidate) {
    QIT.handleScanBarcode(candidate.displayID || candidate.rawSN);
  }
};
QIT.handleScanBarcode = function (rawBarcode) {
  var processed = typeof QIT.preprocessRawScan === 'function' ? QIT.preprocessRawScan(rawBarcode) : String(rawBarcode || '').trim();
  var cleanScan = QIT.getAlphaNum(processed);
  if (!cleanScan || cleanScan.length < QIT.CFG.MIN_SCAN_LEN) {
    QIT.showToast(' ' + QIT._t('Mã quét quá ngắn hoặc không hợp lệ') + ' (' + QIT._t('Tối thiểu {0} ký tự', QIT.CFG.MIN_SCAN_LEN) + ')', 'warning');
    return;
  }
  var now = Date.now();
  QIT.liveScanSession.totalScans++;
  QIT.liveScanSession.timestamps.push(now);
  if (QIT.liveScanSession.timestamps.length > 30) QIT.liveScanSession.timestamps.shift();
  var match = QIT.findRecordByBarcode(rawBarcode, QIT.liveScanSession.stationFilter);
  var historyEntry = {
    id: 'SCN_' + now + '_' + Math.random().toString(36).substr(2, 4),
    time: new Date().toLocaleTimeString('vi-VN', {
      hour12: false
    }),
    rawScan: rawBarcode,
    cleanScan: cleanScan,
    status: 'NOT_FOUND',
    isDuplicate: false,
    matchTier: '',
    record: null
  };
  if (!match) {
    QIT.liveScanSession.notFoundScans++;
    QIT.lastScannedRecord = null;
    QIT.lastScannedMatchInfo = null;
    QIT.renderVerdictCard('NOT_FOUND', rawBarcode, null, null);
    QIT.playScanSound('NOT_FOUND');
    QIT.recordRobotStats(1, 0, 0, 1);
    historyEntry.status = 'NOT_FOUND';
    if (QIT.loadedFilesMap.size === 0) {
      QIT.showToast(QIT._t(' Chưa nạp tệp log Klippel. Bấm [ Nạp Dữ Liệu Mẫu] hoặc sang tab [ KIỂM TRA DANH SÁCH] để đối soát.'), 'info');
    }
  } else {
    var rec = match.record;
    var isPass = QIT.isRecordPass(rec);
    var isDuplicate = QIT.currentScannedSerialsSet.has(rec.cleanSN);
    QIT.currentScannedSerialsSet.add(rec.cleanSN);
    QIT.lastScannedRecord = rec;
    QIT.lastScannedMatchInfo = match;
    if (isDuplicate) {
      QIT.liveScanSession.dupScans++;
    }
    if (isPass) {
      QIT.liveScanSession.passScans++;
    } else {
      QIT.liveScanSession.failScans++;
    }
    if (isDuplicate) {
      QIT.renderVerdictCard(isPass ? 'PASS_DUP' : 'FAIL_DUP', rawBarcode, rec, match);
      QIT.playScanSound('DUPLICATE');
    } else {
      QIT.renderVerdictCard(isPass ? 'PASS' : 'FAIL', rawBarcode, rec, match);
      QIT.playScanSound(isPass ? 'PASS' : 'FAIL');
    }
    QIT.recordRobotStats(1, isPass ? 1 : 0, isPass ? 0 : 1, 0);
    historyEntry.status = isPass ? 'PASS' : 'FAIL';
    historyEntry.isDuplicate = isDuplicate;
    historyEntry.matchTier = match.tierName || match.matchType || '';
    historyEntry.record = rec;
  }
  QIT.scanHistory.unshift(historyEntry);
  if (QIT.bus) QIT.bus.emit("scan:changed");
  if (QIT.scanHistory.length > QIT.CFG.HISTORY_LIMIT) {
    QIT.scanHistory.pop();
  }
  try {
    localStorage.setItem(QIT.LS.HISTORY, JSON.stringify(QIT.scanHistory.slice(0, 50)));
  } catch (e) {}
  QIT.renderScanHistoryTable();
  QIT.renderScanStatsOverview();
};
/**
 * Hiển thị thẻ phán định công nghiệp (Verdict Band) + Dải 6 thông số đo + Hồ sơ kỹ thuật DUT
 */
QIT.renderVerdictCard = function (status, rawScan, record, matchInfo) {
  var band = document.getElementById('verdict-band');
  var mark = document.getElementById('verdict-mark');
  var title = document.getElementById('verdict-title');
  var sub = document.getElementById('verdict-sub');
  var detailDrawer = document.getElementById('verdict-details');
  var snapshotContainer = document.getElementById('parametric-snapshot-container');
  var inspectorContainer = document.getElementById('dut-inspector-container');
  if (!band || !mark || !title) return;
  band.className = 'verdict-band';
  void band.offsetWidth; // Trigger DOM reflow để làm mới animation dứt khoát
  detailDrawer.innerHTML = '';
  var allRuns = matchInfo && matchInfo.allRecords ? matchInfo.allRecords : record ? QIT.findAllRecordsForDUT(record) : [];
  var runCount = allRuns.length || 1;
  var tierBadge = matchInfo && matchInfo.tierName ? "<span class=\"meta-chip meta-chip-cyan\">".concat(QIT.escapeHtml(matchInfo.tierName), "</span>") : '';
  var retestBadge = runCount > 1 ? "<span class=\"meta-chip meta-chip-warn\">".concat(QIT._t(' Đo {0} lượt (Retest ×{1})', runCount, runCount - 1), "</span>") : "<span class=\"meta-chip\">".concat(QIT._t('Lần đo thứ 1 (First Run)'), "</span>");
  if (status === 'PASS' || status === 'PASS_DUP') {
    band.classList.add('verdict-pass', 'verdict-glow');
    mark.style.display = 'flex';
    mark.className = 'vb-mark vb-mark-pop';
    mark.innerHTML = '✓';
    title.innerHTML = QIT._t('PASS · ĐẠT CHUẨN') + (status === 'PASS_DUP' ? " <span class=\"badge-dup\">".concat(QIT._t(' QUÉT LẶP'), "</span>") : '');
    sub.innerHTML = "\n            <div class=\"verdict-meta-grid\">\n                <div><span class=\"vm-lbl\">".concat(QIT._t('MÃ ĐỊNH DANH (DUT):'), "</span> <strong class=\"vm-mono\">").concat(QIT.escapeHtml(record ? record.displayID : rawScan), "</strong></div>\n                <div><span class=\"vm-lbl\">MODEL / SERIAL:</span> <strong class=\"vm-mono\">").concat(QIT.escapeHtml(record ? record.modelName || '—' : '—'), "</strong> \xB7 <strong class=\"vm-mono\" style=\"color:var(--accent-cyan);\">").concat(QIT.escapeHtml(record ? record.serialNo || '—' : '—'), "</strong></div>\n                <div><span class=\"vm-lbl\">").concat(QIT._t('TRẠM ĐO & GIỜ ĐO:'), "</span> <strong style=\"color:var(--accent-blue);\">").concat(QIT.escapeHtml(record ? record.stationName : '—'), "</strong> \xB7 <span class=\"vm-mono\">").concat(record && record.timestamp ? record.timestamp.toLocaleString('vi-VN', {
      hour12: false
    }) : '—', "</span></div>\n            </div>\n        ");
    detailDrawer.innerHTML = "\n            <div style=\"display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; align-items:center;\">\n                <span class=\"badge-pill badge-pass\">".concat(QIT._t('✓ Đạt 100% bài kiểm tra Klippel QC'), "</span>\n                ").concat(tierBadge, "\n                ").concat(retestBadge, "\n                ").concat(record && record.userName ? "<span class=\"meta-chip\"> OP: ".concat(QIT.escapeHtml(record.userName), "</span>") : '', "\n            </div>\n        ");
  } else if (status === 'FAIL' || status === 'FAIL_DUP') {
    band.classList.add('verdict-fail', 'verdict-shake');
    mark.style.display = 'flex';
    mark.className = 'vb-mark vb-mark-pop';
    mark.innerHTML = '✕';
    title.innerHTML = QIT._t('FAIL · SẢN PHẨM LỖI') + (status === 'FAIL_DUP' ? " <span class=\"badge-dup\">".concat(QIT._t(' QUÉT LẶP'), "</span>") : '');
    sub.innerHTML = "\n            <div class=\"verdict-meta-grid\">\n                <div><span class=\"vm-lbl\">".concat(QIT._t('MÃ ĐỊNH DANH (DUT):'), "</span> <strong class=\"vm-mono\">").concat(QIT.escapeHtml(record ? record.displayID : rawScan), "</strong></div>\n                <div><span class=\"vm-lbl\">MODEL / SERIAL:</span> <strong class=\"vm-mono\">").concat(QIT.escapeHtml(record ? record.modelName || '—' : '—'), "</strong> \xB7 <strong class=\"vm-mono\" style=\"color:#fca5a5;\">").concat(QIT.escapeHtml(record ? record.serialNo || '—' : '—'), "</strong></div>\n                <div><span class=\"vm-lbl\">").concat(QIT._t('TRẠM ĐO & GIỜ ĐO:'), "</span> <strong style=\"color:var(--accent-blue);\">").concat(QIT.escapeHtml(record ? record.stationName : '—'), "</strong> \xB7 <span class=\"vm-mono\">").concat(record && record.timestamp ? record.timestamp.toLocaleString('vi-VN', {
      hour12: false
    }) : '—', "</span></div>\n            </div>\n        ");
    var errBadges = '<div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; align-items:center;">';
    var actErrs = record ? QIT.activeErrors(record.errors) : [];
    if (actErrs.length > 0) {
      actErrs.forEach(function (err) {
        errBadges += "<span class=\"badge-pill badge-fail\">\u2715 ".concat(QIT._t('LỖI:'), " ").concat(QIT.escapeHtml(QIT.getMappedName(err)), " <small style=\"opacity:0.8;\">(").concat(QIT.escapeHtml(err), ")</small></span>");
      });
    } else {
      errBadges += "<span class=\"badge-pill badge-fail\">\u2715 Verdict Overall FAIL</span>";
    }
    errBadges += "".concat(tierBadge, " ").concat(retestBadge, "</div>");
    detailDrawer.innerHTML = errBadges;
  } else if (status === 'NOT_FOUND') {
    band.classList.add('verdict-notfound');
    mark.style.display = 'flex';
    mark.innerHTML = '?';
    title.innerHTML = QIT._t('KHÔNG TÌM THẤY DỮ LIỆU');
    sub.innerHTML = "\n            <div class=\"verdict-meta-grid\">\n                <div><span class=\"vm-lbl\">".concat(QIT._t('CHUỖI QUÉT THÔ:'), "</span> <strong class=\"vm-mono\">").concat(QIT.escapeHtml(rawScan), "</strong></div>\n                <div><span class=\"vm-lbl\">").concat(QIT._t('CHUỖI CHUẨN HÓA:'), "</span> <strong class=\"vm-mono\">").concat(QIT.escapeHtml(QIT.getAlphaNum(rawScan)), "</strong></div>\n                <div><span class=\"vm-lbl\">").concat(QIT._t('TRẠNG THÁI KHO LOG:'), "</span> <span>").concat(QIT.loadedFilesMap.size > 0 ? QIT._t('Đã tra cứu trên {0} DUT nhưng không có bản ghi khớp', QIT.dictLookupClean.size.toLocaleString()) : QIT._t('Chưa nạp tệp nhật ký Klippel nào vào hệ thống'), "</span></div>\n            </div>\n        ");
  } else {
    band.classList.add('verdict-idle');
    mark.style.display = 'none';
    title.innerHTML = QIT._t('CHỜ QUÉT…');
    sub.innerHTML = QIT._t('Thẻ phán định sẽ hiển thị ngay khi nhận được serial từ đầu đọc.');
  }

  // Cập nhật Dải 6 Thẻ Thông Số Đo Vật Lý (Parametric Snapshot Band)
  if (snapshotContainer) {
    QIT.renderParametricSnapshotBand(snapshotContainer, record);
  }

  // Cập nhật Hồ Sơ Kỹ Thuật Chi Tiết DUT (DUT Deep Inspector)
  if (inspectorContainer) {
    QIT.renderDUTDeepInspector(inspectorContainer, record, allRuns, rawScan, status);
  }
};
/**
 * Hiển thị dải 6 thẻ thông số vật lý với thanh dung sai trực quan [LSL ───●─── USL]
 */
QIT.renderParametricSnapshotBand = function (container, record) {
  container.style.display = 'block';
  if (!record || !record.metrics || Object.keys(record.metrics).length === 0) {
    // Hiển thị 6 khung chờ chuẩn công nghiệp khi chưa quét hoặc bản ghi không có metric
    var placeholders = [{
      key: 'Re (DC Resistance)',
      unit: 'Ω',
      spec: 'LSL 14.90 · USL 18.30 Ω'
    }, {
      key: 'fs (Resonance Freq)',
      unit: 'Hz',
      spec: 'LSL 93.50 · USL 126.50 Hz'
    }, {
      key: 'SPL / Level',
      unit: 'dB',
      spec: 'LSL 103.79 · USL 105.79 dB'
    }, {
      key: 'Qts (Total Q Factor)',
      unit: '',
      spec: 'LSL 0.58 · USL 0.80'
    }, {
      key: 'impPt (Impedance)',
      unit: 'Ω',
      spec: 'LSL 17.50 · USL 21.50 Ω'
    }, {
      key: 'rmseZ (Model Error)',
      unit: '%',
      spec: 'LSL 0.00 · USL 2.50 %'
    }];
    var _html = "<div class=\"snapshot-grid\">";
    placeholders.forEach(function (p) {
      _html += "\n                <div class=\"snapshot-card snapshot-idle\">\n                    <div class=\"snapshot-head\">\n                        <span class=\"snapshot-name\">".concat(QIT.escapeHtml(p.key), "</span>\n                        <span class=\"snapshot-dot dot-idle\"></span>\n                    </div>\n                    <div class=\"snapshot-val\">\u2014 <small>").concat(QIT.escapeHtml(p.unit), "</small></div>\n                    <div class=\"snapshot-bar-track\"><div class=\"snapshot-bar-fill\" style=\"width:0%;\"></div></div>\n                    <div class=\"snapshot-spec\">").concat(QIT.escapeHtml(p.spec), "</div>\n                </div>\n            ");
    });
    _html += "</div>";
    container.innerHTML = _html;
    return;
  }
  var metricKeys = Object.keys(record.metrics);
  var html = "<div class=\"snapshot-grid\">";
  metricKeys.slice(0, 6).forEach(function (k) {
    var m = record.metrics[k];
    var hasMin = m.minLimit !== null && !isNaN(m.minLimit);
    var hasMax = m.maxLimit !== null && !isNaN(m.maxLimit);
    var stateClass = 'pass';
    var statusLabel = 'OK';
    var pctPos = 50;
    if (hasMin && m.value < m.minLimit) {
      stateClass = 'fail';
      statusLabel = QIT._t('LOW (Dưới LSL)');
      pctPos = 4;
    } else if (hasMax && m.value > m.maxLimit) {
      stateClass = 'fail';
      statusLabel = QIT._t('HIGH (Vượt USL)');
      pctPos = 96;
    } else if (hasMin && hasMax && m.maxLimit - m.minLimit > 0) {
      var span = m.maxLimit - m.minLimit;
      var marginPct = QIT.CFG && QIT.CFG.NEAR_FAIL_MARGIN_PCT ? QIT.CFG.NEAR_FAIL_MARGIN_PCT : 15;
      var margin = span * (marginPct / 100);
      pctPos = Math.max(5, Math.min(95, (m.value - m.minLimit) / span * 100));
      if (m.value - m.minLimit <= margin || m.maxLimit - m.value <= margin) {
        stateClass = 'warn';
        statusLabel = QIT._t('CẬN BIÊN');
      }
    }
    var formattedVal = Math.abs(m.value) >= 100 ? m.value.toFixed(2) : Math.abs(m.value) >= 0.1 ? m.value.toFixed(3) : m.value.toFixed(4);
    html += "\n            <div class=\"snapshot-card snapshot-".concat(stateClass, "\">\n                <div class=\"snapshot-head\">\n                    <span class=\"snapshot-name\" title=\"").concat(QIT.escapeHtml(k), "\">").concat(QIT.escapeHtml(m.name), " ").concat(m.condition ? "<small>(".concat(QIT.escapeHtml(m.condition), ")</small>") : '', "</span>\n                    <span class=\"snapshot-status-tag tag-").concat(stateClass, "\">").concat(statusLabel, "</span>\n                </div>\n                <div class=\"snapshot-val\">").concat(formattedVal, " <small>").concat(QIT.escapeHtml(m.unit || ''), "</small></div>\n                <div class=\"snapshot-bar-track\" title=\"\" data-i18n-title=\"V\u1ECB tr\xED gi\xE1 tr\u1ECB \u0111o trong d\u1EA3i dung sai [LSL - USL]\">\n                    <div class=\"snapshot-bar-zone\"></div>\n                    <div class=\"snapshot-bar-marker marker-").concat(stateClass, "\" style=\"left:").concat(pctPos.toFixed(1), "%;\"></div>\n                </div>\n                <div class=\"snapshot-spec\">\n                    <span>LSL: <strong>").concat(hasMin ? m.minLimit : '—', "</strong></span>\n                    <span>USL: <strong>").concat(hasMax ? m.maxLimit : '—', "</strong></span>\n                </div>\n            </div>\n        ");
  });
  html += "</div>";
  container.innerHTML = html;
};
/**
 * Hiển thị Bảng Hồ Sơ Kỹ Thuật Chi Tiết của sản phẩm vừa quét (Task Verdicts, Grades, DB Path, Lịch sử Retest)
 */
QIT.renderDUTDeepInspector = function (container, record, allRuns, rawScan, status) {
  if (!record) {
    container.style.display = 'none';
    container.innerHTML = '';
    return;
  }
  container.style.display = 'block';

  // 1. Danh sách toàn bộ Task Verdicts
  var taskEntries = Object.entries(record.taskVerdicts || {});
  var tasksHtml = '';
  if (taskEntries.length === 0) {
    tasksHtml = "<span style=\"font-size:11.5px; color:var(--text-muted);\">".concat(QIT._t('Không có cột Task rời rạc'), "</span>");
  } else {
    tasksHtml = "<div style=\"display:flex; flex-wrap:wrap; gap:6px;\">";
    taskEntries.forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        tName = _ref2[0],
        vCode = _ref2[1];
      var grade = record.taskGrades && record.taskGrades[tName] ? " \xB7 Grade ".concat(record.taskGrades[tName]) : '';
      if (vCode === 1) {
        tasksHtml += "<span class=\"badge-pill badge-pass\" style=\"font-size:11px;\">\u2713 ".concat(QIT.escapeHtml(QIT.getMappedName(tName))).concat(QIT.escapeHtml(grade), "</span>");
      } else if (vCode === 0) {
        var isHidden = !QIT.isErrorVisible(tName);
        tasksHtml += "<span class=\"badge-pill ".concat(isHidden ? 'badge-warn' : 'badge-fail', "\" style=\"font-size:11px;\">").concat(isHidden ? QIT._t(' (Đã ẩn)') : '✕', " ").concat(QIT.escapeHtml(QIT.getMappedName(tName))).concat(QIT.escapeHtml(grade), "</span>");
      } else {
        tasksHtml += "<span class=\"badge-pill\" style=\"background:rgba(148,163,184,0.12); color:var(--text-muted); border:1px solid var(--border-color); font-size:11px;\">\u2014 ".concat(QIT.escapeHtml(QIT.getMappedName(tName)), " (SKIP)</span>");
      }
    });
    tasksHtml += "</div>";
  }

  // 2. Bảng lịch sử các lần đo của cùng mã Serial này
  var runsHtml = '';
  if (allRuns && allRuns.length > 1) {
    runsHtml = "\n            <div style=\"margin-top:12px; padding-top:12px; border-top:1px solid var(--border-color);\">\n                <div style=\"font-size:11px; font-weight:800; color:var(--accent-cyan); text-transform:uppercase; margin-bottom:8px;\">\n                    ".concat(QIT._t(' LỊCH SỬ CÁC LƯỢT ĐO CỦA SẢN PHẨM NÀY ({0} LẦN ĐO TRONG HỆ THỐNG)', allRuns.length), "\n                </div>\n                <div class=\"table-wrapper\">\n                    <table class=\"data-table\" style=\"font-size:11.5px;\">\n                        <thead>\n                            <tr>\n                                <th>").concat(QIT._t('Lần Đo'), "</th>\n                                <th>").concat(QIT._t('Thời Gian'), "</th>\n                                <th>").concat(QIT._t('Trạm Đo'), "</th>\n                                <th>").concat(QIT._t('Tệp Nguồn'), "</th>\n                                <th>").concat(QIT._t('Phán Định'), "</th>\n                                <th>").concat(QIT._t('Chi Tiết Lỗi / Thông Số'), "</th>\n                            </tr>\n                        </thead>\n                        <tbody>\n                            ").concat(allRuns.map(function (r, i) {
      var p = QIT.isRecordPass(r);
      var errs = QIT.activeErrors(r.errors).map(QIT.getMappedName).join(', ');
      var isCurrent = r.id === record.id;
      return "\n                                    <tr style=\"".concat(isCurrent ? 'background:rgba(0,242,254,0.08);' : '', "\">\n                                        <td style=\"font-family:var(--font-mono); font-weight:700;\">").concat(QIT._t('Lần #{0}', i + 1), " ").concat(isCurrent ? "<span style=\"color:var(--accent-cyan);\">(".concat(QIT._t('Đang xem'), ")</span>") : '', "</td>\n                                        <td style=\"font-family:var(--font-mono);\">").concat(r.timestamp ? r.timestamp.toLocaleString('vi-VN', {
        hour12: false
      }) : '—', "</td>\n                                        <td><strong style=\"color:var(--accent-blue);\">").concat(QIT.escapeHtml(r.stationName), "</strong></td>\n                                        <td style=\"color:var(--text-muted);\">").concat(QIT.escapeHtml(r.fileName), "</td>\n                                        <td><span class=\"badge-pill ").concat(p ? 'badge-pass' : 'badge-fail', "\">").concat(p ? 'PASS' : 'FAIL', "</span></td>\n                                        <td>").concat(p ? "<span style=\"color:#10b981;\">".concat(QIT._t('Đạt tất cả tiêu chí'), "</span>") : "<span style=\"color:#f87171; font-weight:700;\">".concat(QIT.escapeHtml(errs || 'Overall FAIL'), "</span>"), "</td>\n                                    </tr>\n                                ");
    }).join(''), "\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n        ");
  }
  container.innerHTML = "\n        <div class=\"card\" style=\"padding:14px 18px; border-left:4px solid var(--accent-cyan);\">\n            <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;\">\n                <div style=\"display:flex; align-items:center; gap:10px; flex-wrap:wrap;\">\n                    <span style=\"font-size:11px; font-weight:800; letter-spacing:0.1em; color:var(--accent-cyan); text-transform:uppercase;\">".concat(QIT._t(' HỒ SƠ KỸ THUẬT CHI TIẾT DUT'), "</span>\n                    <span class=\"meta-chip\">").concat(QIT._t('Tệp:'), " <strong>").concat(QIT.escapeHtml(record.fileName), "</strong></span>\n                    ").concat(record.dbPath ? "<span class=\"meta-chip\" title=\"".concat(QIT.escapeHtml(record.dbPath), "\"> DB: <span style=\"font-family:var(--font-mono);\">").concat(QIT.escapeHtml(record.dbPath.length > 55 ? '...' + record.dbPath.slice(-52) : record.dbPath), "</span></span>") : '', "\n                </div>\n                <div style=\"display:flex; gap:6px;\">\n                    <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a74\" data-qit-arg-0=\"").concat(QIT.escapeHtml(record.displayID), "\" data-qit-arg-1=\"").concat(QIT._t(' Đã copy mã DUT: {0}', QIT.escapeHtml(record.displayID)), "\">").concat(QIT._t(' Copy Mã DUT'), "</button>\n                    <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a75\" data-qit-arg-0=\"").concat(QIT.escapeHtml(record.id), "\">").concat(QIT._t(' Mở Cửa Sổ Đầy Đủ'), "</button>\n                </div>\n            </div>\n            <div>\n                <div style=\"font-size:10.5px; font-weight:700; color:var(--text-muted); margin-bottom:6px; text-transform:uppercase;\">").concat(QIT._t('Trạng Thái Từng Bài Đo Âm Học (Klippel Task Verdicts):'), "</div>\n                ").concat(tasksHtml, "\n            </div>\n            ").concat(runsHtml, "\n        </div>\n    ");
};
/**
 * Mở Modal hiển thị toàn bộ thông số của 1 bản ghi bất kỳ khi nhấp từ bảng Lịch sử hoặc Đối soát
 */
QIT.inspectRecordInModal = function (recordId) {
  var rec = QIT.timelineData.find(function (r) {
    return r.id === recordId;
  }) || QIT.lastScannedRecord;
  if (!rec) return;
  var allRuns = QIT.findAllRecordsForDUT(rec);
  QIT.openMatrixDetailModal(rec.displayID || rec.cleanSN, null, true);
};
/**
 * Xem lại 1 lượt quét trong lịch sử ngay trên Verdict Card & Inspector
 */
QIT.selectScanHistoryItem = function (index) {
  var item = QIT.scanHistory[index];
  if (!item) return;
  if (item.record) {
    var match = QIT.findRecordByBarcode(item.rawScan);
    QIT.renderVerdictCard(item.isDuplicate ? item.status + '_DUP' : item.status, item.rawScan, item.record, match);
  } else {
    QIT.renderVerdictCard('NOT_FOUND', item.rawScan, null, null);
  }
};
QIT.renderScanHistoryTable = function () {
  var tbody = document.getElementById('scan-history-tbody');
  var countLabel = document.getElementById('scan-history-count-label');
  if (!tbody) return;
  if (QIT.VirtualTable) QIT.VirtualTable.clear(tbody);
  var filter = QIT.liveScanSession.historyFilter || 'ALL';
  var q = (QIT.liveScanSession.historySearch || '').toUpperCase();
  var filtered = QIT.scanHistory.filter(function (item) {
    if (filter === 'PASS' && item.status !== 'PASS') return false;
    if (filter === 'FAIL' && item.status !== 'FAIL') return false;
    if (filter === 'DUP' && !item.isDuplicate) return false;
    if (filter === 'NOT_FOUND' && item.status !== 'NOT_FOUND') return false;
    if (q) {
      var hay = "".concat(item.rawScan, " ").concat(item.cleanScan, " ").concat(item.record ? item.record.stationName : '', " ").concat(item.record ? item.record.modelName : '').toUpperCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (countLabel) {
    countLabel.textContent = "".concat(filtered.length, " / ").concat(QIT.scanHistory.length, " ").concat(QIT._t('lượt'));
  }
  if (filtered.length === 0) {
    tbody.innerHTML = "<tr><td colspan=\"9\" style=\"text-align:center; color:var(--text-muted); padding:24px;\">".concat(QIT.scanHistory.length === 0 ? QIT._t('Chưa có lượt quét nào trong phiên. Hãy quét mã vạch hoặc bấm nút [Quét Thử Mẫu] phía trên.') : QIT._t('Không có lượt quét nào khớp với bộ lọc hiện tại.'), "</td></tr>");
    return;
  }
  var originals = new Map();
  QIT.scanHistory.forEach(function (item, i) { originals.set(item, i); });
  function row(item, idx) {
    var html = '';
    var origIdx = originals.get(item);
    var isPass = item.status === 'PASS';
    var isNotFound = item.status === 'NOT_FOUND';
    var badgeClass = isNotFound ? 'badge-warn' : isPass ? 'badge-pass' : 'badge-fail';
    var badgeText = isNotFound ? 'NOT FOUND' : isPass ? 'PASS' : 'FAIL';
    var dupTag = item.isDuplicate ? "<span class=\"badge-pill badge-warn\" style=\"font-size:9.5px; margin-left:4px;\">".concat(QIT._t('LẶP'), "</span>") : '';
    var rec = item.record;
    var reVal = '—',
      fsVal = '—',
      splVal = '—';
    if (rec && rec.metrics) {
      for (var mk in rec.metrics) {
        var lower = mk.toLowerCase();
        if (lower.startsWith('re') || lower.includes('ohm')) reVal = rec.metrics[mk].value.toFixed(2);else if (lower.startsWith('fs') || lower.includes('hz')) fsVal = rec.metrics[mk].value.toFixed(1);else if (lower.includes('level') || lower.includes('spl') || lower.includes('sens')) splVal = rec.metrics[mk].value.toFixed(2);
      }
    }
    var errText = rec && !isPass && rec.errors && rec.errors.length > 0 ? QIT.activeErrors(rec.errors).map(QIT.getMappedName).join(', ') : isNotFound ? QIT._t('Không có bản ghi log') : QIT._t('Đạt 100%');
    var rowClass = idx === 0 ? 'row-just-scanned' : '';
    html += "\n            <tr class=\"".concat(rowClass, "\" style=\"cursor:pointer;\" data-qit-click=\"a76\" data-qit-arg-0=\"").concat(origIdx, "\" title=\"\" data-i18n-title=\"Nh\u1EA5p \u0111\u1EC3 xem l\u1EA1i to\xE0n b\u1ED9 h\u1ED3 s\u01A1 \u0111o c\u1EE7a l\u01B0\u1EE3t qu\xE9t n\xE0y\">\n                <td style=\"text-align:center; font-weight:700; color:var(--text-muted);\">").concat(QIT.scanHistory.length - origIdx, "</td>\n                <td style=\"font-family:var(--font-mono); color:var(--text-muted); font-size:11.5px;\">").concat(item.time, "</td>\n                <td style=\"font-weight:700; font-family:var(--font-mono); color:var(--text-main);\">\n                    ").concat(QIT.escapeHtml(item.rawScan), "\n                    ").concat(rec && rec.modelName ? "<div style=\"font-size:10px; color:var(--text-muted);\">Model: ".concat(QIT.escapeHtml(rec.modelName), "</div>") : '', "\n                </td>\n                <td><span style=\"font-weight:700; color:var(--accent-blue);\">").concat(rec ? QIT.escapeHtml(rec.stationName) : '—', "</span></td>\n                <td style=\"font-family:var(--font-mono); text-align:right;\">").concat(reVal, "</td>\n                <td style=\"font-family:var(--font-mono); text-align:right;\">").concat(fsVal, "</td>\n                <td style=\"font-family:var(--font-mono); text-align:right;\">").concat(splVal, "</td>\n                <td><span class=\"badge-pill ").concat(badgeClass, "\">").concat(badgeText, "</span>").concat(dupTag, "</td>\n                <td style=\"font-size:11px; color:").concat(isPass ? 'var(--text-muted)' : '#fca5a5', "; max-width:190px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;\" title=\"").concat(QIT.escapeHtml(errText), "\">").concat(QIT.escapeHtml(errText), "</td>\n            </tr>\n        ");
    return html;
  }
  if (QIT.VirtualTable && tbody.closest) {
    QIT.VirtualTable.mount(tbody, { rows: filtered, columns: 9, rowHeight: 52, renderRow: row });
  } else { tbody.innerHTML = filtered.slice(0,50).map(row).join(''); }

};
QIT.renderScanStatsOverview = function () {
  var scTotal = document.getElementById('sc-total-count');
  var scPass = document.getElementById('sc-pass-count');
  var scFail = document.getElementById('sc-fail-count');
  var scYield = document.getElementById('sc-yield-rate');
  var banner = document.getElementById('scan-no-log-banner');

  // Cập nhật thống kê phiên quét trực tiếp (Live Session KPIs)
  var sesTotalEl = document.getElementById('ses-total-count');
  var sesPassEl = document.getElementById('ses-pass-count');
  var sesFailEl = document.getElementById('ses-fail-count');
  var sesDupEl = document.getElementById('ses-dup-count');
  var sesNfEl = document.getElementById('ses-nf-count');
  var sesPaceEl = document.getElementById('ses-pace-val');
  if (banner) {
    banner.style.display = QIT.loadedFilesMap.size === 0 ? 'flex' : 'none';
  }
  if (scTotal) scTotal.textContent = QIT.filteredTimelineData.length.toLocaleString();
  if (scPass) scPass.textContent = QIT.analysisData.passCount.toLocaleString();
  if (scFail) scFail.textContent = QIT.analysisData.failCount.toLocaleString();
  if (scYield) scYield.textContent = (QIT.analysisData.finalPassRate || 0).toFixed(1) + '%';
  if (sesTotalEl) sesTotalEl.textContent = QIT.liveScanSession.totalScans.toLocaleString();
  if (sesPassEl) sesPassEl.textContent = QIT.liveScanSession.passScans.toLocaleString();
  if (sesFailEl) sesFailEl.textContent = QIT.liveScanSession.failScans.toLocaleString();
  if (sesDupEl) sesDupEl.textContent = QIT.liveScanSession.dupScans.toLocaleString();
  if (sesNfEl) sesNfEl.textContent = QIT.liveScanSession.notFoundScans.toLocaleString();
  if (sesPaceEl) {
    var ts = QIT.liveScanSession.timestamps;
    if (ts.length >= 2) {
      var avgSec = (ts[ts.length - 1] - ts[0]) / (ts.length - 1) / 1000;
      sesPaceEl.textContent = avgSec < 60 ? "".concat(avgSec.toFixed(1)).concat(QIT._t('s/mã')) : '—';
    } else {
      sesPaceEl.textContent = '—';
    }
  }

  // Cập nhật dropdown lọc trạm đo tại màn hình Scan nếu có
  var stSelect = document.getElementById('scan-station-filter');
  if (stSelect) {
    var stations = Array.from(new Set(Array.from(QIT.loadedFilesMap.values()).filter(function (f) {
      return f.active;
    }).map(function (f) {
      return f.stationName;
    })));
    var cur = QIT.liveScanSession.stationFilter || 'ALL';
    var opts = "<option value=\"ALL\" ".concat(cur === 'ALL' ? 'selected' : '', ">").concat(QIT._t(' Tất cả trạm đo ({0})', stations.length), "</option>");
    stations.forEach(function (s) {
      opts += "<option value=\"".concat(QIT.escapeHtml(s), "\" ").concat(cur === s ? 'selected' : '', ">").concat(QIT._t('Trạm: {0}', QIT.escapeHtml(s)), "</option>");
    });
    stSelect.innerHTML = opts;
  }

  // Khởi tạo dải 6 thẻ thông số nếu chưa quét lần nào
  var snapshotContainer = document.getElementById('parametric-snapshot-container');
  if (snapshotContainer && !QIT.lastScannedRecord && snapshotContainer.innerHTML.trim() === '') {
    QIT.renderParametricSnapshotBand(snapshotContainer, null);
  }
};
QIT.resetLiveScanSessionStats = function () {
  QIT.liveScanSession.totalScans = 0;
  QIT.liveScanSession.passScans = 0;
  QIT.liveScanSession.failScans = 0;
  QIT.liveScanSession.dupScans = 0;
  QIT.liveScanSession.notFoundScans = 0;
  QIT.liveScanSession.timestamps = [];
  QIT.currentScannedSerialsSet.clear();
  QIT.renderScanStatsOverview();
  QIT.showToast(QIT._t('✓ Đã đặt lại bộ đếm phiên quét hiện tại'), 'info');
};
/**
 * Xuất Lịch Sử Quét Trực Tiếp ra tệp CSV / Excel
 */
QIT.exportScanHistoryExcel = function () {
  if (!QIT.scanHistory || QIT.scanHistory.length === 0) {
    QIT.showToast(QIT._t(' Chưa có lượt quét nào để xuất.'), 'warning');
    return;
  }
  var csv = "\uFEFF" + [QIT._t('STT'), QIT._t('Thời Gian'), QIT._t('Mã Quét Thô'), QIT._t('Serial Chuẩn Hóa'), QIT._t('Trạng Thái'), QIT._t('Quét Lặp'), QIT._t('Trạm Đo'), 'Model', 'Re (Ω)', 'fs (Hz)', 'SPL (dB)', QIT._t('Lỗi Chi Tiết')].join(',') + '\n';
  QIT.scanHistory.forEach(function (item, idx) {
    var rec = item.record;
    var reVal = '',
      fsVal = '',
      splVal = '';
    if (rec && rec.metrics) {
      for (var mk in rec.metrics) {
        var lower = mk.toLowerCase();
        if (lower.startsWith('re') || lower.includes('ohm')) reVal = rec.metrics[mk].value;else if (lower.startsWith('fs') || lower.includes('hz')) fsVal = rec.metrics[mk].value;else if (lower.includes('level') || lower.includes('spl') || lower.includes('sens')) splVal = rec.metrics[mk].value;
      }
    }
    var errs = rec && rec.errors ? QIT.activeErrors(rec.errors).map(QIT.getMappedName).join('; ') : '';
    csv += "".concat(idx + 1, ",\"").concat(item.time, "\",\"").concat(item.rawScan, "\",\"").concat(item.cleanScan, "\",\"").concat(item.status, "\",\"").concat(item.isDuplicate ? 'YES' : 'NO', "\",\"").concat(rec ? rec.stationName : '', "\",\"").concat(rec ? rec.modelName || '' : '', "\",\"").concat(reVal, "\",\"").concat(fsVal, "\",\"").concat(splVal, "\",\"").concat(errs, "\"\n");
  });
  QIT.downloadBlobFile(csv, "QIT_Live_Scan_History_".concat(QIT.toLocalDateStr(new Date()), ".csv"), 'text/csv;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất lịch sử quét thành công!'), 'success');
};
})(window.QIT);
