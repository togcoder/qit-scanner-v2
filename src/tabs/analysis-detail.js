/* tabs/analysis-detail.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
QIT.onMatrixFilterChange = function (val) {
  QIT.matrixFilterStatus = val;
  QIT.renderAnalysisDashboard();
};
QIT.onMatrixSearchInput = function (val) {
  QIT.matrixSearchKeyword = QIT.getAlphaNum(val);
  QIT.renderAnalysisDashboard();
};
QIT.onMatrixEvalModeChange = function (val) {
  QIT.matrixEvalMode = val;
  QIT.calculateMatrixData();
  QIT.renderAnalysisDashboard();
  QIT.showToast(QIT._t('✓ Đã chuyển sang chế độ: {0}', val === 'FIRST' ? QIT._t('Lấy kết quả LẦN ĐẦU (FPY)') : QIT._t('Lấy kết quả LẦN CUỐI (Final)')), 'info');
};
QIT.openMatrixDetailModal = function (sn, runId) {
  var showAllRuns = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  var ev = QIT.analysisData.events.find(function (e) {
    return e.sn === sn;
  });
  if (!ev) return;
  var modal = document.getElementById('drilldown-modal');
  if (!modal) return;
  var titleEl = document.getElementById('drilldown-modal-title');
  var tbody = document.getElementById('drilldown-modal-tbody');
  var thead = modal.querySelector('.modal-body thead');
  var runInfo = runId ? QIT.matrixData.runs.find(function (r) {
    return r.id === runId;
  }) : null;
  var targetRecords = !showAllRuns && runId ? ev.records.filter(function (r) {
    return r.fileId === runId;
  }) : ev.records;
  if (titleEl) {
    if (runInfo && !showAllRuns) {
      titleEl.innerHTML = "\n                <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <span style=\"color:var(--accent-blue);\"> ".concat(QIT.escapeHtml(runInfo.shortLabel), "</span> \n                        <span style=\"font-size:12px; color:var(--text-muted); font-weight:normal;\">(").concat(QIT._t('Trạm'), ": ").concat(QIT.escapeHtml(runInfo.stationName), ")</span>\n                        <div style=\"font-size:13px; color:var(--text-main); font-weight:700; margin-top:2px;\">\n                            PCS: <strong style=\"font-family:var(--font-mono); color:var(--accent-ink);\">").concat(QIT.escapeHtml(ev.rawSN || sn), "</strong>\n                        </div>\n                    </div>\n                    <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a116\" data-qit-arg-0=\"").concat(QIT.escapeHtml(sn), "\" data-qit-arg-1=\"").concat(QIT.escapeHtml(runId), "\" style=\"font-size:11px;\">\n                         ").concat(QIT._t('Xem toàn bộ {0} lần đo của PCS này', ev.records.length), "\n                    </button>\n                </div>\n            ");
    } else {
      titleEl.innerHTML = "\n                <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <span style=\"color:var(--accent-ink);\"> ".concat(QIT._t('TOÀN BỘ LỊCH SỬ ĐO ({0} LẦN)', ev.records.length), "</span>\n                        <div style=\"font-size:13px; color:var(--text-main); font-weight:700; margin-top:2px;\">\n                            PCS: <strong style=\"font-family:var(--font-mono); color:var(--accent-blue);\">").concat(QIT.escapeHtml(ev.rawSN || sn), "</strong>\n                        </div>\n                    </div>\n                    ").concat(runId ? "<button class=\"btn btn-sm btn-outline\" data-qit-click=\"a117\" data-qit-arg-0=\"".concat(QIT.escapeHtml(sn), "\" data-qit-arg-1=\"").concat(QIT.escapeHtml(runId), "\" style=\"font-size:11px;\"> ").concat(QIT._t('Chỉ xem lượt {0}', QIT.escapeHtml(runInfo ? runInfo.shortLabel : '')), "</button>") : '', "\n                </div>\n            ");
    }
  }
  if (thead) {
    thead.innerHTML = "\n            <tr>\n                <th style=\"width:40px; text-align:center;\">#</th>\n                <th>".concat(QIT._t('Model & Trạm Đo'), "</th>\n                <th>").concat(QIT._t('Thời Gian'), "</th>\n                <th style=\"text-align:center;\">").concat(QIT._t('Phán Định'), "</th>\n                <th>").concat(QIT._t('Chi Tiết Lỗi & Thông Số Vật Lý'), "</th>\n            </tr>\n        ");
  }
  if (tbody) {
    tbody.innerHTML = '';
    if (targetRecords.length === 0) {
      tbody.innerHTML = "<tr><td colspan=\"5\" style=\"text-align:center; padding:20px; color:var(--text-muted);\">".concat(QIT._t('Không tìm thấy bản ghi đo nào trong lượt này.'), "</td></tr>");
    } else {
      targetRecords.forEach(function (rec, idx) {
        var tr = document.createElement('tr');
        var pass = QIT.isRecordPass(rec);
        var errs = QIT.activeErrors(rec.errors);
        var detailsHtml = '';
        if (!pass && errs.length > 0) {
          detailsHtml = errs.map(function (e) {
            return "<span class=\"badge-pill badge-fail\" style=\"margin-right:4px; font-size:11px;\"> ".concat(QIT.escapeHtml(QIT.getMappedName(e)), "</span>");
          }).join('');
        } else if (pass) {
          detailsHtml = "<span class=\"badge-pill badge-pass\" style=\"font-size:11px;\">".concat(QIT._t('✓ Đạt tất cả tiêu chuẩn kiểm tra'), "</span>");
        }

        // Nếu có thông số đo vật lý
        var metricsList = Object.entries(rec.metrics || {});
        if (metricsList.length > 0) {
          detailsHtml += "<div style=\"margin-top:6px; display:flex; flex-wrap:wrap; gap:6px;\">";
          metricsList.forEach(function (_ref) {
            var _ref2 = _slicedToArray(_ref, 2),
              mKey = _ref2[0],
              mVal = _ref2[1];
            var valStr = typeof mVal.value === 'number' ? mVal.value.toFixed(2) : mVal.value;
            detailsHtml += "<span style=\"font-size:10px; background:rgba(255,255,255,0.06); padding:2px 6px; border-radius:4px; font-family:var(--font-mono);\">".concat(QIT.escapeHtml(mKey), ": <strong>").concat(valStr, " ").concat(QIT.escapeHtml(mVal.unit || ''), "</strong></span>");
          });
          detailsHtml += "</div>";
        }
        tr.innerHTML = "\n                    <td style=\"text-align:center; font-weight:700; color:var(--text-muted);\">#".concat(idx + 1, "</td>\n                    <td>\n                        <strong style=\"color:var(--accent-blue);\">").concat(QIT.escapeHtml(rec.modelName ? 'Model ' + rec.modelName : rec.fileName), "</strong>\n                        <div style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT._t('Trạm'), ": ").concat(QIT.escapeHtml(rec.stationName), " \xB7 ").concat(QIT._t('Tệp'), ": ").concat(QIT.escapeHtml(rec.fileName), "</div>\n                    </td>\n                    <td style=\"font-family:var(--font-mono); font-size:12px;\">").concat(rec.timestamp ? rec.timestamp.toLocaleString() : '—', "</td>\n                    <td style=\"text-align:center;\">").concat(pass ? '<span class="badge-pill badge-pass">PASS</span>' : '<span class="badge-pill badge-fail">FAIL</span>', "</td>\n                    <td>").concat(detailsHtml, "</td>\n                ");
        tbody.appendChild(tr);
      });
    }
  }
  modal.classList.remove('hidden');
};
QIT.openDrilldownModal = function (errorName) {
  QIT.currentDrilldownError = errorName;
  var modal = document.getElementById('drilldown-modal');
  if (!modal) return;
  var titleEl = document.getElementById('drilldown-modal-title');
  var tbody = document.getElementById('drilldown-modal-tbody');
  var thead = modal.querySelector('.modal-body thead');
  var affected = [];
  QIT.analysisData.events.forEach(function (ev) {
    var lastErrs = QIT.activeErrors(ev.lastRun.errors);
    var mapped = lastErrs.map(function (e) {
      return QIT.getMappedName(e);
    });
    if (errorName === 'ALL_FAIL') {
      if (!QIT.isRecordPass(ev.lastRun) || lastErrs.length > 0) affected.push(ev);
    } else if (lastErrs.includes(errorName) || mapped.includes(errorName) || mapped.join(' + ') === errorName) {
      affected.push(ev);
    }
  });
  QIT.currentDrilldownList = affected;
  if (titleEl) {
    var mappedTitle = errorName === 'ALL_FAIL' ? QIT._t('TẤT CẢ SẢN PHẨM LỖI (NG)') : QIT.getMappedName(errorName);
    titleEl.innerHTML = " ".concat(QIT._t('CHI TIẾT PCS BỊ LỖI:'), " <strong style=\"color:#f87171;\">").concat(QIT.escapeHtml(mappedTitle), "</strong> (").concat(affected.length, " ").concat(QIT._t('mẫu'), ")");
  }
  if (thead) {
    thead.innerHTML = "\n            <tr>\n                <th style=\"width:40px; text-align:center;\">#</th>\n                <th>Serial Number</th>\n                <th>".concat(QIT._t('Thời Gian Đo'), "</th>\n                <th>").concat(QIT._t('Trạm Đo'), "</th>\n                <th>").concat(QIT._t('Tệp Nguồn / Phán Định'), "</th>\n            </tr>\n        ");
  }
  if (tbody) {
    tbody.innerHTML = '';
    if (affected.length === 0) {
      tbody.innerHTML = "<tr><td colspan=\"5\" style=\"text-align:center; color:var(--text-muted); padding:20px;\">".concat(QIT._t('Không tìm thấy PCS nào'), "</td></tr>");
    } else {
      affected.forEach(function (ev, idx) {
        var tr = document.createElement('tr');
        var rec = ev.lastRun;
        tr.innerHTML = "\n                    <td style=\"text-align:center; font-weight:700; color:var(--text-muted);\">".concat(idx + 1, "</td>\n                    <td style=\"font-family:var(--font-mono); font-weight:700; color:var(--text-main);\">\n                        <div style=\"display:flex; justify-content:space-between; align-items:center;\">\n                            <span>").concat(QIT.escapeHtml(ev.rawSN || ev.sn), "</span>\n                            <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a114\" data-qit-arg-0=\"").concat(QIT.escapeHtml(ev.rawSN || ev.sn), "\"></button>\n                        </div>\n                    </td>\n                    <td style=\"font-family:var(--font-mono); font-size:12px;\">").concat(rec.timestamp ? rec.timestamp.toLocaleString() : '—', "</td>\n                    <td><span style=\"font-weight:700; color:var(--accent-blue);\">").concat(QIT.escapeHtml(rec.stationName), "</span></td>\n                    <td style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT.escapeHtml(rec.fileName), "</td>\n                ");
        tbody.appendChild(tr);
      });
    }
  }
  modal.classList.remove('hidden');
};
QIT.closeDrilldownModal = function () {
  var modal = document.getElementById('drilldown-modal');
  if (modal) modal.classList.add('hidden');
};
QIT.copySingleSN = function (sn) {
  if (!sn) return;
  QIT.copyTextSafe(sn, " ".concat(QIT._t('Đã sao chép:'), " ").concat(sn));
};
QIT.copyAllDefectSNs = function () {
  var failed = [];
  QIT.analysisData.events.forEach(function (ev) {
    if (!QIT.isRecordPass(ev.lastRun) || QIT.activeErrors(ev.lastRun.errors).length > 0) {
      failed.push(ev.rawSN || ev.sn);
    }
  });
  if (failed.length === 0) {
    QIT.showToast(' ' + QIT._t('Không ghi nhận lỗi nào'), 'info');
    return;
  }
  QIT.copyTextSafe(failed.join('\n'), " ".concat(QIT._t('Đã sao chép tất cả'), " ").concat(failed.length, " ").concat(QIT._t('mã lỗi vào Clipboard!')));
};
})(window.QIT);
