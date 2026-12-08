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
/* ════════════ DRILLDOWN MODAL & CLIPBOARD TOOLS ════════════ */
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
/* ════════════ CÁC BỘ XUẤT BÁO CÁO ĐỘC LẬP TỪNG PHẦN (SPECIALIZED EXPORTS) ════════════ */
/**
 * Xuất Ma Trận Đa Lượt Đo ra tệp HTML độc lập tương tác cao (Standalone Interactive HTML)
 */
QIT.exportMatrixStandaloneHTML = function () {
  var _QIT$matrixData = QIT.matrixData,
    runs = _QIT$matrixData.runs,
    rows = _QIT$matrixData.rows;
  if (!rows || rows.length === 0) {
    QIT.showToast(QIT._t(' Không có dữ liệu ma trận để xuất.'), 'warning');
    return;
  }
  var totalUnits = rows.length;
  var totalRuns = runs.length;
  var failUnits = rows.filter(function (r) {
    return r.hasFail;
  }).length;
  var changedUnits = rows.filter(function (r) {
    return r.hasChanged;
  }).length;
  var retestUnits = rows.filter(function (r) {
    return r.totalScans > totalRuns;
  }).length;
  var headersHtml = "<th style=\"width:45px; text-align:center;\">STT</th><th style=\"text-align:left; min-width:180px;\">Serial Number / DUT</th>";
  runs.forEach(function (r) {
    headersHtml += "<th style=\"text-align:center; min-width:140px;\">".concat(QIT.escapeHtml(r.shortLabel || r.stationName), "<br><span style=\"font-size:10px; font-weight:normal; opacity:0.75;\">(").concat(r.recordCount, " ").concat(QIT._t('mẫu'), ")</span></th>");
  });
  headersHtml += "<th style=\"width:120px; text-align:center;\">".concat(QIT._t('Phán Định ({0})', QIT.matrixEvalMode === 'FIRST' ? QIT._t('Đầu') : QIT._t('Cuối')), "</th><th style=\"width:90px; text-align:center;\">").concat(QIT._t('Tổng Lần Đo'), "</th>");
  var rowsJson = QIT.jsonForScript(rows.map(function (row, idx) {
    var runResults = {};
    runs.forEach(function (r) {
      var res = row.runResults[r.id];
      runResults[r.id] = res ? {
        pass: res.pass,
        count: res.count,
        errors: res.errors,
        timestamp: res.timestamp
      } : null;
    });
    return {
      idx: idx + 1,
      sn: row.sn,
      rawSN: row.rawSN || row.sn,
      hasFail: row.hasFail,
      hasChanged: row.hasChanged,
      isRetest: row.totalScans > totalRuns,
      finalVerdict: row.finalVerdict,
      totalScans: row.totalScans,
      runResults: runResults
    };
  }));
  var runsJson = QIT.jsonForScript(runs.map(function (r) {
    return {
      id: r.id,
      label: r.label,
      shortLabel: r.shortLabel || r.stationName
    };
  }));
  var htmlContent = "<!DOCTYPE html>\n<html lang=\"vi\" data-theme=\"dark\">\n<head>\n<meta charset=\"utf-8\">\n<title>".concat(QIT._t('QIT Scanner v2 - Báo Cáo Ma Trận Đa Lượt Đo'), "</title>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  :root {\n    --bg: #090d16;\n    --bg-card: rgba(17, 24, 39, 0.88);\n    --bg-elevated: #1e293b;\n    --border: rgba(148, 163, 184, 0.16);\n    --border-hover: rgba(64, 137, 193, 0.45);\n    --txt: #f1f5f9;\n    --txt-sub: #94a3b8;\n    --cyan: #80B0D6;\n    --blue: #4089C1;\n    --foster-blue: #0062AC;\n    --pass: #10b981;\n    --pass-bg: rgba(16, 185, 129, 0.16);\n    --fail: #ef4444;\n    --fail-bg: rgba(239, 68, 68, 0.16);\n    --warn: #f59e0b;\n    --warn-bg: rgba(245, 158, 11, 0.16);\n    --purple: #a855f7;\n    --purple-bg: rgba(168, 85, 247, 0.16);\n    --shadow: 0 16px 36px -10px rgba(0,0,0,0.6);\n  }\n  [data-theme=\"light\"] {\n    --bg: #f1f5f9;\n    --bg-card: rgba(255, 255, 255, 0.94);\n    --bg-elevated: #e2e8f0;\n    --border: rgba(15, 23, 42, 0.1);\n    --border-hover: rgba(2, 132, 199, 0.4);\n    --txt: #0f172a;\n    --txt-sub: #475569;\n    --cyan: #0284c7;\n    --blue: #0369a1;\n    --pass: #059669;\n    --pass-bg: rgba(5, 150, 105, 0.12);\n    --fail: #dc2626;\n    --fail-bg: rgba(220, 38, 38, 0.12);\n    --warn: #d97706;\n    --warn-bg: rgba(217, 119, 6, 0.12);\n    --purple: #9333ea;\n    --purple-bg: rgba(147, 51, 234, 0.12);\n    --shadow: 0 16px 36px -10px rgba(15, 23, 42, 0.12);\n  }\n  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; }\n  body { background: var(--bg); color: var(--txt); padding: 24px; min-height: 100vh; transition: background 0.25s ease, color 0.25s ease; }\n  .container { max-width: 1600px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }\n  \n  .header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid var(--border); padding-bottom: 18px; }\n  .brand { display: flex; align-items: center; gap: 14px; }\n  .brand-text h1 { font-size: 19px; font-weight: 900; letter-spacing: 0.04em; background: linear-gradient(135deg, var(--cyan), var(--blue)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }\n  .brand-text p { font-size: 11px; color: var(--txt-sub); font-family: monospace; letter-spacing: 0.1em; margin-top: 2px; }\n  \n  .header-actions { display: flex; align-items: center; gap: 12px; }\n  .theme-toggle-btn { background: var(--bg-card); border: 1px solid var(--border); color: var(--txt); width: 38px; height: 38px; border-radius: 10px; cursor: pointer; display: grid; place-items: center; font-size: 16px; transition: all 0.2s ease; box-shadow: var(--shadow); }\n  .theme-toggle-btn:hover { border-color: var(--border-hover); transform: scale(1.05); }\n  .meta { font-size: 11.5px; color: var(--txt-sub); text-align: right; font-family: monospace; line-height: 1.5; }\n  \n  .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }\n  .kpi-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 12px 16px; text-align: center; box-shadow: var(--shadow); backdrop-filter: blur(10px); }\n  .kpi-label { font-size: 10.5px; font-weight: 800; color: var(--txt-sub); text-transform: uppercase; letter-spacing: 0.05em; }\n  .kpi-val { font-size: 21px; font-weight: 900; margin-top: 4px; font-family: monospace; }\n  \n  .controls { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; background: var(--bg-card); padding: 12px 18px; border-radius: 12px; border: 1px solid var(--border); box-shadow: var(--shadow); }\n  .search-input, .filter-select { background: var(--bg-elevated); border: 1px solid var(--border); color: var(--txt); padding: 8px 14px; border-radius: 8px; font-size: 12px; font-weight: 600; outline: none; transition: border-color 0.2s; }\n  .search-input:focus, .filter-select:focus { border-color: var(--cyan); }\n  .search-input { min-width: 260px; font-family: monospace; }\n  \n  .table-box { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; overflow: auto; max-height: 70vh; box-shadow: var(--shadow); }\n  table { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }\n  th { position: sticky; top: 0; background: var(--bg-elevated); color: var(--txt-sub); font-weight: 800; padding: 10px 14px; border-bottom: 1px solid var(--border); z-index: 10; font-size: 11.5px; }\n  td { padding: 9px 14px; border-bottom: 1px solid var(--border); text-align: center; }\n  tr:hover td { background: rgba(255, 255, 255, 0.03); }\n  \n  .badge { display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 800; letter-spacing: 0.02em; }\n  .badge-pass { background: var(--pass-bg); color: var(--pass); border: 1px solid var(--pass); }\n  .badge-fail { background: var(--fail-bg); color: var(--fail); border: 1px solid var(--fail); }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <div class=\"header\">\n    <div class=\"brand\">\n      <svg viewBox=\"50 50 200 200\" width=\"38\" height=\"38\">\n        <defs>\n          <linearGradient id=\"qGradExp\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#4089C1\"/><stop offset=\"100%\" stop-color=\"#0062AC\"/></linearGradient>\n          <linearGradient id=\"b1\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#0f2b5c\"/><stop offset=\"100%\" stop-color=\"#0ea5e9\"/></linearGradient>\n          <linearGradient id=\"b2\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#2d1363\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\"/></linearGradient>\n          <linearGradient id=\"b3\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#093d5c\"/><stop offset=\"100%\" stop-color=\"#06b6d4\"/></linearGradient>\n          <linearGradient id=\"b4\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#3b0764\"/><stop offset=\"100%\" stop-color=\"#a855f7\"/></linearGradient>\n        </defs>\n        <line x1=\"175\" y1=\"175\" x2=\"230\" y2=\"230\" stroke=\"url(#qGradExp)\" stroke-width=\"26\" stroke-linecap=\"round\"/>\n        <circle cx=\"140\" cy=\"140\" r=\"65\" fill=\"none\" stroke=\"url(#qGradExp)\" stroke-width=\"18\"/>\n        <rect x=\"90\" y=\"145\" width=\"14\" height=\"40\" fill=\"url(#b1)\"/>\n        <rect x=\"118\" y=\"160\" width=\"14\" height=\"25\" fill=\"url(#b2)\"/>\n        <rect x=\"146\" y=\"125\" width=\"14\" height=\"60\" fill=\"url(#b3)\"/>\n        <rect x=\"174\" y=\"135\" width=\"14\" height=\"50\" fill=\"url(#b4)\"/>\n        <polyline points=\"97,125 125,140 153,105 181,115\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"97\" cy=\"125\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n        <circle cx=\"125\" cy=\"140\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n        <circle cx=\"153\" cy=\"105\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n        <circle cx=\"181\" cy=\"115\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n      </svg>\n      <div class=\"brand-text\">\n        <h1> ").concat(QIT._t('BÁO CÁO MA TRẬN ĐA LƯỢT ĐO & BIẾN ĐỔI CHẤT LƯỢNG'), "</h1>\n        <p>QIT SCANNER V2 \xB7 KLIPPEL ACOUSTIC MULTI-RUN QUALITY MATRIX</p>\n      </div>\n    </div>\n    <div class=\"header-actions\">\n      <button class=\"theme-toggle-btn\" id=\"theme-btn\" data-qit-click=\"a118\" title=\"").concat(QIT._t('Chuyển đổi giao diện Sáng / Tối'), "\">\n        <span class=\"rpt-theme-icon\"></span>\n      </button>\n      <div class=\"meta\">\n        <div>").concat(QIT._t('Thời gian xuất'), ": <strong>").concat(new Date().toLocaleString(), "</strong></div>\n        <div>").concat(QIT._t('Đánh giá'), ": <strong>").concat(QIT.matrixEvalMode === 'FIRST' ? QIT._t('Lần đầu (FPY)') : QIT._t('Lần cuối (Final)'), "</strong></div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"kpi-grid\">\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('TỔNG SỐ LƯỢT ĐO'), "</div><div class=\"kpi-val\" style=\"color:var(--cyan);\">").concat(totalRuns, " ").concat(QIT._t('Lượt'), "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('TỔNG SỐ PCS'), "</div><div class=\"kpi-val\" style=\"color:var(--pass);\">").concat(totalUnits, " PCS</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('SẢN PHẨM LỖI (FAIL)'), "</div><div class=\"kpi-val\" style=\"color:var(--fail);\">").concat(failUnits, " (").concat(totalUnits > 0 ? (failUnits / totalUnits * 100).toFixed(1) : 0, "%)</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('ĐỔI KẾT QUẢ'), "</div><div class=\"kpi-val\" style=\"color:var(--warn);\">").concat(changedUnits, " PCS</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('ĐO LẠI (RETEST)'), "</div><div class=\"kpi-val\" style=\"color:var(--purple);\">").concat(retestUnits, " PCS</div></div>\n  </div>\n\n  <div class=\"controls\">\n    <select id=\"filterSelect\" class=\"filter-select\" data-qit-change=\"a89\">\n      <option value=\"ALL\">").concat(QIT._t('Tất cả trạng thái ({0})', totalUnits), "</option>\n      <option value=\"FAIL\">").concat(QIT._t('Chỉ PCS dính lỗi ({0})', failUnits), "</option>\n      <option value=\"CHANGED\">").concat(QIT._t('PCS đổi kết quả ({0})', changedUnits), "</option>\n      <option value=\"RETEST\">").concat(QIT._t('PCS đo lại nhiều lần ({0})', retestUnits), "</option>\n    </select>\n    <input type=\"text\" id=\"searchInput\" class=\"search-input\" placeholder=\"").concat(QIT._t(' Tìm kiếm Serial Number...'), "\" data-qit-input=\"a90\">\n    <span id=\"matchCount\" style=\"font-size:12px; color:var(--txt-sub); margin-left:auto; font-weight:700;\">").concat(QIT._t('Hiển thị'), ": <strong style=\"color:var(--cyan);\">").concat(totalUnits, "</strong> PCS</span>\n  </div>\n\n  <div class=\"table-box\">\n    <table>\n      <thead><tr>").concat(headersHtml, "</tr></thead>\n      <tbody id=\"matrixTbody\"></tbody>\n    </table>\n  </div>\n</div>\n\n<script>\ndocument.addEventListener('click', function(event) { var el=event.target.closest('[data-qit-click]'); if(el) { if(el.getAttribute('data-qit-click')==='a118') { toggleReportTheme(); } } });\ndocument.addEventListener('change',function(event) { var el=event.target; if(el.getAttribute('data-qit-change')==='a89') { applyFilters(); } });\ndocument.addEventListener('input',function(event) { var el=event.target; if(el.getAttribute('data-qit-input')==='a90') { applyFilters(); } });\n  const rawData = ").concat(rowsJson, ";\n  const runsData = ").concat(runsJson, ";\n\n  function initReportTheme() {\n    const saved = localStorage.getItem('qit_report_theme') || 'dark';\n    document.documentElement.setAttribute('data-theme', saved);\n    document.querySelector('.rpt-theme-icon').innerText = saved === 'light' ? '' : '';\n  }\n\n  function toggleReportTheme() {\n    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';\n    const next = cur === 'light' ? 'dark' : 'light';\n    document.documentElement.setAttribute('data-theme', next);\n    localStorage.setItem('qit_report_theme', next);\n    document.querySelector('.rpt-theme-icon').innerText = next === 'light' ? '' : '';\n  }\n\n  function applyFilters() {\n    const filter = document.getElementById('filterSelect').value;\n    const q = document.getElementById('searchInput').value.trim().toUpperCase();\n    const tbody = document.getElementById('matrixTbody');\n    \n    let matches = 0;\n    let html = '';\n\n    rawData.forEach((row, i) => {\n      if (filter === 'FAIL' && !row.hasFail) return;\n      if (filter === 'CHANGED' && !row.hasChanged) return;\n      if (filter === 'RETEST' && !row.isRetest) return;\n      if (q && !row.rawSN.toUpperCase().includes(q) && !row.sn.toUpperCase().includes(q)) return;\n\n      matches++;\n      const finalBadge = row.finalVerdict ? '<span class=\"badge badge-pass\">PASS</span>' : '<span class=\"badge badge-fail\">FAIL</span>';\n      \n      html += '<tr>';\n      html += '<td style=\"color:var(--txt-sub);\">' + matches + '</td>';\n      html += '<td style=\"text-align:left; font-family:monospace; font-weight:700;\">' + escapeHtml(row.rawSN) + '</td>';\n      \n      runsData.forEach(r => {\n        const res = row.runResults[r.id];\n        if (!res) {\n          html += '<td style=\"color:var(--txt-sub);\">\u2014</td>';\n        } else if (res.pass) {\n          const cTag = res.count > 1 ? ' (' + res.count + 'x)' : '';\n          html += '<td><span class=\"badge badge-pass\">PASS' + cTag + '</span></td>';\n        } else {\n          const errs = res.errors.length > 0 ? res.errors.join(', ') : 'FAIL';\n          const cTag = res.count > 1 ? ' (' + res.count + 'x)' : '';\n          html += '<td><span class=\"badge badge-fail\">' + escapeHtml(errs) + cTag + '</span></td>';\n        }\n      });\n\n      html += '<td>' + finalBadge + '</td>';\n      html += '<td style=\"font-family:monospace;\">' + row.totalScans + ' ").concat(QIT._t('lần'), "</td>';\n      html += '</tr>';\n    });\n\n    tbody.innerHTML = html || '<tr><td colspan=\"' + (runsData.length + 4) + '\" style=\"text-align:center; padding:30px; color:var(--txt-sub);\">").concat(QIT._t('Không tìm thấy bản ghi nào phù hợp.'), "</td></tr>';\n    document.getElementById('matchCount').innerHTML = '").concat(QIT._t('Hiển thị'), ": <strong style=\"color:var(--cyan);\">' + matches + '</strong> PCS';\n  }\n\n  initReportTheme();\n  applyFilters();\n</script>\n</body>\n</html>");
  htmlContent = htmlContent.replace("<script>\n", "<script>\nvar escapeHtml = " + QIT.escapeHtml.toString() + ";\n");
  QIT.downloadBlobFile(htmlContent, "QIT_MultiRun_Matrix_Report_".concat(QIT.toLocalDateStr(new Date()), ".html"), 'text/html;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất Ma Trận HTML độc lập thành công!'), 'success');
};
/**
 * Xuất Ma Trận Đa Lượt Đo ra tệp CSV / Excel
 */
QIT.exportMatrixExcel = function () {
  var _QIT$matrixData2 = QIT.matrixData,
    runs = _QIT$matrixData2.runs,
    rows = _QIT$matrixData2.rows;
  if (!rows || rows.length === 0) {
    QIT.showToast(QIT._t(' Không có dữ liệu ma trận để xuất.'), 'warning');
    return;
  }
  var csv = "\uFEFF" + QIT._t('STT') + ',Serial Number,' + QIT._t('Mã Thô') + ',';
  runs.forEach(function (r) {
    csv += "\"".concat(r.shortLabel, " - ").concat(QIT._t('Trạm'), " ").concat(r.stationName, " (").concat(r.fileName, ")\",");
  });
  csv += "".concat(QIT._t('Phán Định ({0})', QIT.matrixEvalMode === 'FIRST' ? QIT._t('Đầu') : QIT._t('Cuối')), ",").concat(QIT._t('Tổng Lần Đo'), ",").concat(QIT._t('Có Đổi Kết Quả'), "\n");
  rows.forEach(function (row, idx) {
    var line = "".concat(idx + 1, ",\"").concat(row.sn, "\",\"").concat(row.rawSN || row.sn, "\",");
    runs.forEach(function (r) {
      var res = row.runResults[r.id];
      if (!res) line += '"—",';else if (res.pass) line += "\"".concat(res.count > 1 ? 'PASS (' + res.count + 'x)' : 'PASS', "\",");else line += "\"FAIL: ".concat(res.errors.join('; '), "\",");
    });
    line += "\"".concat(row.finalVerdict ? 'PASS' : 'FAIL', "\",").concat(row.totalScans, ",\"").concat(row.hasChanged ? 'YES' : 'NO', "\"\n");
    csv += line;
  });
  QIT.downloadBlobFile(csv, "QIT_Matrix_Data_".concat(QIT.toLocalDateStr(new Date()), ".csv"), 'text/csv;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất dữ liệu Ma Trận Excel (CSV) thành công!'), 'success');
};
/**
 * Xuất Bảng Pareto 80/20 ra tệp CSV / Excel
 */
QIT.exportParetoExcel = function () {
  if (!QIT.analysisData.errorPareto || QIT.analysisData.errorPareto.length === 0) {
    QIT.showToast(QIT._t(' Không có dữ liệu lỗi Pareto để xuất.'), 'warning');
    return;
  }
  var csv = "\uFEFF" + QIT._t('Hạng') + ',' + QIT._t('Mã Lỗi Kỹ Thuật (Raw)') + ',' + QIT._t('Tên Hiển Thị (Alias)') + ',' + QIT._t('Số Lượng Lỗi') + ',' + QIT._t('% Đóng Góp Lỗi') + ',' + QIT._t('% SP Bị Ảnh Hưởng') + ',' + QIT._t('% Tích Lũy Pareto') + ',' + QIT._t('Phân Loại 80/20') + '\n';
  QIT.analysisData.errorPareto.forEach(function (item, idx) {
    var isVital = (item.cumPercent || 0) <= 80 || idx === 0;
    csv += "".concat(idx + 1, ",\"").concat(item.rawName, "\",\"").concat(QIT.getMappedName(item.rawName), "\",").concat(item.count, ",").concat((item.pctOfDefects || 0).toFixed(2), "%,").concat((item.pctOfUnits || 0).toFixed(2), "%,").concat((item.cumPercent || 0).toFixed(2), "%,\"").concat(isVital ? QIT._t('Top 80% Lỗi Trọng Tâm') : QIT._t('Vùng Dài 20%'), "\"\n");
  });
  QIT.downloadBlobFile(csv, "QIT_Pareto_80_20_".concat(QIT.toLocalDateStr(new Date()), ".csv"), 'text/csv;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất dữ liệu Pareto Excel (CSV) thành công!'), 'success');
};
/**
 * Xuất Báo Cáo Tổng Quan KPI & Pareto ra tệp HTML độc lập
 */
QIT.exportKPIStandaloneHTML = function () {
  var topDefects = QIT.analysisData.errorPareto;
  var paretoRowsHtml = '';
  topDefects.forEach(function (item, idx) {
    var isVital = (item.cumPercent || 0) <= 80 || idx === 0;
    paretoRowsHtml += "<tr>\n            <td style=\"color:var(--txt-sub); font-weight:700;\">#".concat(idx + 1, "</td>\n            <td style=\"font-weight:700; text-align:left;\">\n                ").concat(QIT.escapeHtml(QIT.getMappedName(item.rawName)), "\n                <div style=\"font-size:10px; color:var(--txt-sub); font-family:monospace;\">").concat(QIT.escapeHtml(item.rawName), "</div>\n            </td>\n            <td style=\"font-family:monospace; font-weight:800; color:#f87171;\">").concat(item.count, "</td>\n            <td style=\"font-family:monospace;\">").concat(item.pctOfDefects.toFixed(2), "%</td>\n            <td style=\"font-family:monospace; font-weight:700; color:").concat(isVital ? '#ef4444' : '#4089C1', ";\">").concat(item.cumPercent.toFixed(2), "%</td>\n            <td><span class=\"badge ").concat(isVital ? 'badge-fail' : 'badge-pass', "\">").concat(isVital ? QIT._t('Top 80% Trọng Tâm') : QIT._t('Vùng Dài 20%'), "</span></td>\n        </tr>");
  });
  var htmlContent = "<!DOCTYPE html>\n<html lang=\"vi\" data-theme=\"dark\">\n<head>\n<meta charset=\"utf-8\">\n<title>".concat(QIT._t('QIT Scanner v2 - Báo Cáo Tổng Quan KPI & Pareto'), "</title>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  :root {\n    --bg: #090d16;\n    --bg-card: rgba(17, 24, 39, 0.88);\n    --bg-elevated: #1e293b;\n    --border: rgba(148, 163, 184, 0.16);\n    --border-hover: rgba(64, 137, 193, 0.45);\n    --txt: #f1f5f9;\n    --txt-sub: #94a3b8;\n    --cyan: #80B0D6;\n    --blue: #4089C1;\n    --foster-blue: #0062AC;\n    --pass: #10b981;\n    --pass-bg: rgba(16, 185, 129, 0.16);\n    --fail: #ef4444;\n    --fail-bg: rgba(239, 68, 68, 0.16);\n    --warn: #f59e0b;\n    --warn-bg: rgba(245, 158, 11, 0.16);\n    --shadow: 0 16px 36px -10px rgba(0,0,0,0.6);\n  }\n  [data-theme=\"light\"] {\n    --bg: #f1f5f9;\n    --bg-card: rgba(255, 255, 255, 0.94);\n    --bg-elevated: #e2e8f0;\n    --border: rgba(15, 23, 42, 0.1);\n    --border-hover: rgba(2, 132, 199, 0.4);\n    --txt: #0f172a;\n    --txt-sub: #475569;\n    --cyan: #0284c7;\n    --blue: #0369a1;\n    --pass: #059669;\n    --pass-bg: rgba(5, 150, 105, 0.12);\n    --fail: #dc2626;\n    --fail-bg: rgba(220, 38, 38, 0.12);\n    --warn: #d97706;\n    --warn-bg: rgba(217, 119, 6, 0.12);\n    --shadow: 0 16px 36px -10px rgba(15, 23, 42, 0.12);\n  }\n  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; }\n  body { background: var(--bg); color: var(--txt); padding: 24px; min-height: 100vh; transition: background 0.25s ease, color 0.25s ease; }\n  .container { max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }\n  \n  .header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid var(--border); padding-bottom: 18px; }\n  .brand { display: flex; align-items: center; gap: 14px; }\n  .brand-text h1 { font-size: 19px; font-weight: 900; letter-spacing: 0.04em; background: linear-gradient(135deg, var(--cyan), var(--blue)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }\n  .brand-text p { font-size: 11px; color: var(--txt-sub); font-family: monospace; letter-spacing: 0.1em; margin-top: 2px; }\n  \n  .header-actions { display: flex; align-items: center; gap: 12px; }\n  .theme-toggle-btn { background: var(--bg-card); border: 1px solid var(--border); color: var(--txt); width: 38px; height: 38px; border-radius: 10px; cursor: pointer; display: grid; place-items: center; font-size: 16px; transition: all 0.2s ease; box-shadow: var(--shadow); }\n  .theme-toggle-btn:hover { border-color: var(--border-hover); transform: scale(1.05); }\n  .meta { font-size: 11.5px; color: var(--txt-sub); text-align: right; font-family: monospace; line-height: 1.5; }\n  \n  .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }\n  .kpi-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; text-align: center; box-shadow: var(--shadow); backdrop-filter: blur(10px); }\n  .kpi-label { font-size: 10.5px; font-weight: 800; color: var(--txt-sub); text-transform: uppercase; letter-spacing: 0.05em; }\n  .kpi-val { font-size: 22px; font-weight: 900; margin-top: 4px; font-family: monospace; }\n  \n  .card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; box-shadow: var(--shadow); }\n  table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: center; white-space: nowrap; }\n  th { background: var(--bg-elevated); color: var(--txt-sub); font-weight: 800; padding: 10px 14px; border-bottom: 1px solid var(--border); font-size: 11.5px; }\n  td { padding: 10px 14px; border-bottom: 1px solid var(--border); }\n  tr:hover td { background: rgba(255, 255, 255, 0.03); }\n  \n  .badge { display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 800; letter-spacing: 0.02em; }\n  .badge-pass { background: var(--pass-bg); color: var(--pass); border: 1px solid var(--pass); }\n  .badge-fail { background: var(--fail-bg); color: var(--fail); border: 1px solid var(--fail); }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <div class=\"header\">\n    <div class=\"brand\">\n      <svg viewBox=\"50 50 200 200\" width=\"38\" height=\"38\">\n        <defs>\n          <linearGradient id=\"qGradExp2\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#4089C1\"/><stop offset=\"100%\" stop-color=\"#0062AC\"/></linearGradient>\n          <linearGradient id=\"b12\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#0f2b5c\"/><stop offset=\"100%\" stop-color=\"#0ea5e9\"/></linearGradient>\n          <linearGradient id=\"b22\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#2d1363\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\"/></linearGradient>\n          <linearGradient id=\"b32\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#093d5c\"/><stop offset=\"100%\" stop-color=\"#06b6d4\"/></linearGradient>\n          <linearGradient id=\"b42\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#3b0764\"/><stop offset=\"100%\" stop-color=\"#a855f7\"/></linearGradient>\n        </defs>\n        <line x1=\"175\" y1=\"175\" x2=\"230\" y2=\"230\" stroke=\"url(#qGradExp2)\" stroke-width=\"26\" stroke-linecap=\"round\"/>\n        <circle cx=\"140\" cy=\"140\" r=\"65\" fill=\"none\" stroke=\"url(#qGradExp2)\" stroke-width=\"18\"/>\n        <rect x=\"90\" y=\"145\" width=\"14\" height=\"40\" fill=\"url(#b12)\"/>\n        <rect x=\"118\" y=\"160\" width=\"14\" height=\"25\" fill=\"url(#b22)\"/>\n        <rect x=\"146\" y=\"125\" width=\"14\" height=\"60\" fill=\"url(#b32)\"/>\n        <rect x=\"174\" y=\"135\" width=\"14\" height=\"50\" fill=\"url(#b42)\"/>\n        <polyline points=\"97,125 125,140 153,105 181,115\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"97\" cy=\"125\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n        <circle cx=\"125\" cy=\"140\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n        <circle cx=\"153\" cy=\"105\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n        <circle cx=\"181\" cy=\"115\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\"/>\n      </svg>\n      <div class=\"brand-text\">\n        <h1> ").concat(QIT._t('BÁO CÁO TỔNG QUAN CHẤT LƯỢNG & PARETO 80/20'), "</h1>\n        <p>QIT SCANNER V2 \xB7 KLIPPEL ACOUSTIC QUALITY AUDIT</p>\n      </div>\n    </div>\n    <div class=\"header-actions\">\n      <button class=\"theme-toggle-btn\" data-qit-click=\"a118\" title=\"").concat(QIT._t('Chuyển đổi giao diện Sáng / Tối'), "\">\n        <span class=\"rpt-theme-icon\"></span>\n      </button>\n      <div class=\"meta\">\n        <div>").concat(QIT._t('Thời gian xuất'), ": <strong>").concat(new Date().toLocaleString(), "</strong></div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"kpi-grid\">\n    <div class=\"kpi-card\"><div class=\"kpi-label\">FIRST PASS YIELD</div><div class=\"kpi-val\" style=\"color:var(--pass);\">").concat((QIT.analysisData.fpy || 0).toFixed(1), "%</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">FINAL PASS YIELD</div><div class=\"kpi-val\" style=\"color:var(--blue);\">").concat((QIT.analysisData.finalPassRate || 0).toFixed(1), "%</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('TỔNG SỐ PCS'), "</div><div class=\"kpi-val\">").concat(QIT.analysisData.uniqueUnitsCount, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('SẢN PHẨM ĐẠT'), "</div><div class=\"kpi-val\" style=\"color:var(--pass);\">").concat(QIT.analysisData.passCount, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('SẢN PHẨM LỖI'), "</div><div class=\"kpi-val\" style=\"color:var(--fail);\">").concat(QIT.analysisData.failCount, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('ĐO LẠI (RETEST)'), "</div><div class=\"kpi-val\" style=\"color:var(--warn);\">").concat(QIT.analysisData.retestCount, "</div></div>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-bottom:14px; font-size:14px; font-weight:800; color:var(--cyan); display:flex; align-items:center; gap:8px;\">\n      <span></span> ").concat(QIT._t('BẢNG PHÂN TÍCH LỖI PARETO 80/20'), "\n    </h3>\n    <div style=\"overflow-x:auto;\">\n      <table>\n        <thead>\n          <tr>\n            <th style=\"width:50px;\">").concat(QIT._t('Hạng'), "</th>\n            <th style=\"text-align:left;\">").concat(QIT._t('Thông Số Lỗi'), "</th>\n            <th>").concat(QIT._t('Số Lượng Lỗi'), "</th>\n            <th>").concat(QIT._t('Tỷ Lệ %'), "</th>\n            <th>").concat(QIT._t('% Tích Lũy'), "</th>\n            <th>").concat(QIT._t('Phân Loại 80/20'), "</th>\n          </tr>\n        </thead>\n        <tbody>").concat(paretoRowsHtml || '<tr><td colspan="6" style="padding:24px; color:var(--txt-sub);">' + QIT._t('Không ghi nhận lỗi nào.') + '</td></tr>', "</tbody>\n      </table>\n    </div>\n  </div>\n</div>\n\n<script>\ndocument.addEventListener('click', function(event) { var el=event.target.closest('[data-qit-click]'); if(el) { if(el.getAttribute('data-qit-click')==='a118') { toggleReportTheme(); } } });\ndocument.addEventListener('change',function(event) { var el=event.target; if(el.getAttribute('data-qit-change')==='a89') { applyFilters(); } });\ndocument.addEventListener('input',function(event) { var el=event.target; if(el.getAttribute('data-qit-input')==='a90') { applyFilters(); } });\n  function initReportTheme() {\n    const saved = localStorage.getItem('qit_report_theme') || 'dark';\n    document.documentElement.setAttribute('data-theme', saved);\n    document.querySelector('.rpt-theme-icon').innerText = saved === 'light' ? '' : '';\n  }\n  function toggleReportTheme() {\n    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';\n    const next = cur === 'light' ? 'dark' : 'light';\n    document.documentElement.setAttribute('data-theme', next);\n    localStorage.setItem('qit_report_theme', next);\n    document.querySelector('.rpt-theme-icon').innerText = next === 'light' ? '' : '';\n  }\n  initReportTheme();\n</script>\n</body>\n</html>");
  htmlContent = htmlContent.replace("<script>\n", "<script>\nvar escapeHtml = " + QIT.escapeHtml.toString() + ";\n");
  QIT.downloadBlobFile(htmlContent, "QIT_KPI_Pareto_Report_".concat(QIT.toLocalDateStr(new Date()), ".html"), 'text/html;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất Báo Cáo KPI HTML độc lập thành công!'), 'success');
};
})(window.QIT);
