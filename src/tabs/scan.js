/* tabs/scan.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.lastScannedRecord = null;
QIT.lastScannedMatchInfo = null;
QIT.currentScannedSerialsSet = new Set();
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
QIT.renderVerdictCard = function (status, rawScan, record, matchInfo) {
  QIT.currentVerdictView = { status: status, rawScan: rawScan, record: record, matchInfo: matchInfo };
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
  var tierName = matchInfo ? QIT.MATCH_TIER_NAME[matchInfo.matchType === 'EXACT_SERIAL' ? 80 : matchInfo.tier] || matchInfo.tierName : '';
  var tierBadge = tierName ? "<span class=\"meta-chip meta-chip-cyan\">".concat(QIT.escapeHtml(tierName), "</span>") : '';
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
QIT.bus.on('i18n:changed', function () {
  var view = QIT.currentVerdictView;
  if (view) QIT.renderVerdictCard(view.status, view.rawScan, view.record, view.matchInfo);
});
})(window.QIT);
