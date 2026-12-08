/* components/dut-inspector.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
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
QIT.inspectRecordInModal = function (recordId) {
  var rec = QIT.timelineData.find(function (r) {
    return r.id === recordId;
  }) || QIT.lastScannedRecord;
  if (!rec) return;
  var allRuns = QIT.findAllRecordsForDUT(rec);
  QIT.openMatrixDetailModal(rec.displayID || rec.cleanSN, null, true);
};
})(window.QIT);
