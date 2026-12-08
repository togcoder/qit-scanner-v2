(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* ════════════ PHÂN TÍCH CHẤT LƯỢNG CHUYÊN SÂU (3 UNIFIED WORKSPACES) V2 ════════════ */
QIT.currentAnalysisWorkspace = 'pareto';
// 'pareto' | 'matrix' | 'timeline'
QIT.currentDrilldownError = null;
QIT.currentDrilldownList = [];
QIT.matrixFilterStatus = 'ALL';
// 'ALL' | 'FAIL' | 'CHANGED' | 'RETEST'
QIT.matrixSearchKeyword = '';
QIT.switchAnalysisWorkspace = function (workspaceId) {
  QIT.currentAnalysisWorkspace = workspaceId;
  QIT.renderAnalysisDashboard();
};
QIT.renderAnalysisDashboard = function () {
  var pane = document.getElementById('pane-analysis');
  if (!pane) return;

  // 1. Render Thanh Sub-Navigation (3 Unified Workspaces)
  var subnav = document.getElementById('analysis-subnav-container');
  if (!subnav) {
    subnav = document.createElement('div');
    subnav.id = 'analysis-subnav-container';
    subnav.className = 'analysis-subnav-wrapper';
    pane.insertBefore(subnav, pane.firstChild);
  }
  subnav.innerHTML = "\n        <div class=\"analysis-subnav-bar\">\n            <button class=\"analysis-subnav-btn ".concat(QIT.currentAnalysisWorkspace === 'pareto' ? 'active' : '', "\" data-qit-click=\"a91\">\n                <span></span> ").concat(QIT._t('1. TỔNG QUAN & PARETO'), "\n            </button>\n            <button class=\"analysis-subnav-btn ").concat(QIT.currentAnalysisWorkspace === 'matrix' ? 'active' : '', "\" data-qit-click=\"a92\">\n                <span></span> ").concat(QIT._t('2. MA TRẬN ĐA LƯỢT'), "\n            </button>\n            <button class=\"analysis-subnav-btn ").concat(QIT.currentAnalysisWorkspace === 'timeline' ? 'active' : '', "\" data-qit-click=\"a93\">\n                <span></span> ").concat(QIT._t('3. THỜI GIAN & CA KÍP'), "\n            </button>\n        </div>\n    ");
  var contentContainer = document.getElementById('analysis-workspace-content');
  if (!contentContainer) {
    contentContainer = document.createElement('div');
    contentContainer.id = 'analysis-workspace-content';
    pane.appendChild(contentContainer);
  }
  if (QIT.loadedFilesMap.size === 0) {
    subnav.style.display = 'none';
    contentContainer.innerHTML = "\n            <div class=\"card\" style=\"padding:48px 24px; text-align:center; max-width:680px; margin:20px auto;\">\n                <div style=\"font-size:48px; margin-bottom:14px;\"></div>\n                <h3 style=\"font-size:17px; font-weight:900; margin:0 0 8px; color:var(--text-main);\">".concat(QIT._t('CHƯA CÓ DỮ LIỆU PHÂN TÍCH CHẤT LƯỢNG'), "</h3>\n                <p style=\"font-size:12.5px; color:var(--text-muted); line-height:1.6; margin:0 auto 24px;\">\n                    ").concat(QIT._t('Tính năng Phân Tích Chất Lượng (Pareto 80/20, Ma Trận Đa Lượt Đo, Diễn Biến Sản Xuất) cần dữ liệu từ các tệp nhật ký đo Klippel (Summary .txt / .log).'), "\n                </p>\n                <div style=\"display:flex; justify-content:center; gap:14px; flex-wrap:wrap;\">\n                    <button class=\"btn btn-primary\" data-qit-click=\"a9\" style=\"padding:10px 22px; font-weight:800; font-size:13.5px; display:inline-flex; align-items:center; gap:8px;\">\n                        <span></span> <span>").concat(QIT._t('Nạp Bộ Dữ Liệu Mẫu Klippel (3 Trạm · 3 Ca)'), "</span>\n                    </button>\n                    <button class=\"btn btn-outline\" data-qit-click=\"a94\" style=\"padding:10px 20px; font-weight:700; font-size:13.5px; display:inline-flex; align-items:center; gap:8px;\">\n                        <span></span> <span>").concat(QIT._t('Quét Thư Mục Summary'), "</span>\n                    </button>\n                    <button class=\"btn btn-outline\" data-qit-click=\"a20\" style=\"padding:10px 20px; font-size:13.5px; display:inline-flex; align-items:center; gap:8px;\">\n                        <span></span> <span>").concat(QIT._t('Chọn Tệp Riêng Lẻ'), "</span>\n                    </button>\n                    <button class=\"btn btn-secondary\" data-qit-click=\"a1\" style=\"padding:10px 20px; font-size:13.5px; display:inline-flex; align-items:center; gap:8px;\">\n                        <span></span> <span>").concat(QIT._t('Sang Kiểm Tra Danh Sách (Không cần log)'), "</span>\n                    </button>\n                </div>\n            </div>\n        ");
    return;
  }
  subnav.style.display = 'block';
  if (QIT.currentAnalysisWorkspace === 'pareto') {
    QIT.renderWorkspace1_Pareto(contentContainer);
  } else if (QIT.currentAnalysisWorkspace === 'matrix') {
    QIT.renderWorkspace2_Matrix(contentContainer);
  } else if (QIT.currentAnalysisWorkspace === 'timeline') {
    QIT.renderWorkspace3_Timeline(contentContainer);
  }
};
/* ════════════ KHÔNG GIAN 1: TỔNG QUAN & PARETO 80/20 ════════════ */
QIT.renderWorkspace1_Pareto = function (container) {
  var topDefects = QIT.analysisData.errorPareto.slice(0, 5);
  var colors = ['#ef4444', '#f97316', '#f59e0b', '#4089C1', '#a855f7'];
  var topBarsHtml = '';
  if (topDefects.length > 0) {
    topBarsHtml = "\n            <div class=\"card\" style=\"padding:16px 18px; margin-bottom:16px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;\">\n                    <div style=\"font-size:11px; font-weight:800; text-transform:uppercase; color:var(--text-muted);\">\n                         ".concat(QIT._t('TOP 5 NGUYÊN NHÂN LỖI LỚN NHẤT (PARETO SUMMARY)'), "\n                    </div>\n                    <div style=\"display:flex; gap:8px; flex-wrap:wrap;\">\n                        <button class=\"btn btn-sm btn-outline-danger\" data-qit-click=\"a70\"> ").concat(QIT._t('Copy Tất Cả Mã Lỗi'), "</button>\n                        <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a95\"> ").concat(QIT._t('Xuất Báo Cáo HTML'), "</button>\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a96\"> ").concat(QIT._t('Xuất Excel Pareto'), "</button>\n                    </div>\n                </div>\n                <div class=\"pareto-bars-stack\">\n        ");
    topDefects.forEach(function (item, idx) {
      var color = colors[idx % colors.length];
      topBarsHtml += "\n                <div class=\"pareto-bar-row\" data-qit-click=\"a97\" data-qit-arg-0=\"".concat(QIT.escapeHtml(item.rawName), "\" title=\"").concat(QIT._t('Xem danh sách PCS dính lỗi:'), " ").concat(QIT.escapeHtml(item.mappedName), "\">\n                    <span class=\"pareto-bar-label\" style=\"color:").concat(color, ";\">#").concat(idx + 1, " ").concat(QIT.escapeHtml(item.mappedName), "</span>\n                    <div class=\"pareto-bar-track\">\n                        <div class=\"pareto-bar-fill\" style=\"width:").concat(Math.min(item.pctOfDefects, 100), "%; background:").concat(color, ";\"></div>\n                    </div>\n                    <span class=\"pareto-bar-val\">").concat(item.count, " ").concat(QIT._t('Lượt'), " (").concat(item.pctOfDefects.toFixed(1), "%)</span>\n                </div>\n            ");
    });
    topBarsHtml += "</div></div>";
  }
  container.innerHTML = "\n        <div style=\"display:flex; flex-direction:column; gap:16px;\">\n            ".concat(QIT.analysisData.noTimestamp ? "<div class=\"card\" style=\"background:rgba(245,158,11,0.15); border-color:rgba(245,158,11,0.4); color:#fbbf24; padding:10px 14px; font-size:12.5px; font-weight:700;\"> ".concat(QIT._t('Tệp không có cột thời gian — FPY và Biểu đồ theo giờ không khả dụng'), "</div>") : '', "\n\n            <!-- 6 Th\u1EBB KPI V\xE0ng -->\n            <div style=\"display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px;\">\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('FIRST PASS YIELD (FPY)'), "</div>\n                    <div class=\"kpi-val\" style=\"color:#10b981;\">").concat(QIT.analysisData.noTimestamp ? '—' : QIT.analysisData.fpy.toFixed(1) + '%', "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Tỷ lệ đạt lần đo đầu'), "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('TỶ LỆ PASS THỰC TẾ'), "</div>\n                    <div class=\"kpi-val\" style=\"color:var(--accent-ink);\">").concat(QIT.analysisData.finalPassRate.toFixed(1), "%</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Tỷ lệ đạt cuối cùng'), "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('TỔNG SỐ SẢN PHẨM'), "</div>\n                    <div class=\"kpi-val\">").concat(QIT.analysisData.uniqueUnitsCount.toLocaleString(), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Số đơn vị độc lập'), "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('SỐ LẦN ĐO LẠI'), "</div>\n                    <div class=\"kpi-val\" style=\"color:#f59e0b;\">").concat(QIT.analysisData.noTimestamp ? '—' : QIT.analysisData.retestCount.toLocaleString(), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Sản phẩm đo > 1 lần'), "</div>\n                </div>\n                <div class=\"kpi-card\" style=\"cursor:pointer;\" data-qit-click=\"a98\" title=\"").concat(QIT._t('Nhấp để xem toàn bộ danh sách PCS lỗi'), "\">\n                    <div class=\"kpi-label\">").concat(QIT._t('SẢN PHẨM LỖI (NG) '), "</div>\n                    <div class=\"kpi-val\" style=\"color:#ef4444;\">").concat(QIT.analysisData.failCount.toLocaleString(), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Click xem danh sách'), "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('TỔNG BẢN GHI ĐO'), "</div>\n                    <div class=\"kpi-val\">").concat(QIT.analysisData.rawRecordsCount.toLocaleString(), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Tổng các lượt đo thô'), "</div>\n                </div>\n            </div>\n\n            <!-- Top 5 L\u1ED7i Bars -->\n            ").concat(topBarsHtml, "\n\n            <!-- Dual-Column: Pareto Chart + Pareto Table -->\n            <div style=\"display:grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: 16px;\">\n                <div class=\"card\" style=\"padding:18px;\">\n                    <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;\">\n                        <h4 style=\"font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin:0;\">\n                            ").concat(QIT._t(' BIỂU ĐỒ PARETO LỖI 80/20 · DUAL AXIS'), "\n                        </h4>\n                        <div style=\"display:flex; gap:12px; font-size:10px; color:var(--text-sub); font-family:var(--font-mono);\">\n                            <span>").concat(QIT._t('■ SỐ LỖI'), "</span><span style=\"color:var(--accent-ink);\">").concat(QIT._t('— % LUỸ KẾ'), "</span><span style=\"color:#ef4444;\">-- 80%</span>\n                        </div>\n                    </div>\n                    <div style=\"position:relative; height:300px; width:100%;\">\n                        <div id=\"pareto-chart-canvas\" class=\"qit-chart\"></div>\n                    </div>\n                </div>\n\n                <div class=\"card\" style=\"padding:18px;\">\n                    <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;\">\n                        <h4 style=\"font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin:0;\">\n                            ").concat(QIT._t(' BẢNG LỖI · DRILLDOWN CHI TIẾT'), "\n                        </h4>\n                        <span style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT._t('{0} danh mục', QIT.analysisData.errorPareto.length), "</span>\n                    </div>\n                    <div class=\"table-wrapper\" style=\"max-height:300px; overflow-y:auto;\">\n                        <table class=\"data-table\">\n                            <thead>\n                                <tr>\n                                    <th style=\"width:36px; text-align:center;\">#</th>\n                                    <th>").concat(QIT._t('Thông Số Lỗi'), "</th>\n                                    <th style=\"text-align:center;\">").concat(QIT._t('Số Lượng'), "</th>\n                                    <th style=\"text-align:center;\">%</th>\n                                    <th>").concat(QIT._t('% Tích Lũy'), "</th>\n                                </tr>\n                            </thead>\n                            <tbody id=\"pareto-tbody\"></tbody>\n                        </table>\n                    </div>\n                </div>\n            </div>\n        </div>\n    ");
  QIT.renderParetoTableAndChart();
};
QIT.renderFlagZoneChips = function () {
  if (!QIT.flagZones || QIT.flagZones.length === 0) {
    return "<div style=\"font-size:11.5px; color:var(--text-muted); font-style:italic;\">".concat(QIT._t('Chưa có mốc sự kiện nào được ghi nhận trong ca. Bấm + Thêm Mốc Sự Kiện để đánh dấu.'), "</div>");
  }
  var html = '';
  QIT.flagZones.forEach(function (fz, idx) {
    html += "\n            <div style=\"background:rgba(0,98,172,0.1); border:1px solid rgba(0,98,172,0.32); border-radius:8px; padding:6px 12px; font-size:12px; display:flex; align-items:center; gap:8px;\">\n                <span style=\"font-family:var(--font-mono); font-weight:700; color:var(--accent-blue);\"> ".concat(QIT.escapeHtml(fz.time), "</span>\n                <span style=\"font-weight:600; color:var(--text-main);\">").concat(QIT.escapeHtml(fz.label), "</span>\n                <button data-qit-click=\"a99\" data-qit-arg-0=\"").concat(idx, "\" style=\"background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:13px;\" title=\"").concat(QIT._t('Xóa mốc'), "\">\u2715</button>\n            </div>\n        ");
  });
  return html;
};
QIT.promptAddNewFlagZone = function () {
  QIT.openAppDialog({
    title: QIT._t(' Ghi Nhận Cột Mốc Sự Kiện Kỹ Thuật'),
    message: QIT._t('Nhập nội dung can thiệp kỹ thuật trong ca sản xuất (VD: Đổi lô cuộn dây, Thay Jig gá, Hiệu chuẩn Mic đo):'),
    showInput: true,
    inputPlaceholder: QIT._t('VD: Thay Jig trạm SAS208-01 / Đổi lô màng loa...'),
    inputDefault: '',
    confirmText: QIT._t('Lưu Mốc Sự Kiện'),
    onConfirm: function onConfirm(label) {
      if (!label || !String(label).trim()) return;
      var timeStr = new Date().toLocaleTimeString('vi-VN', {
        hour12: false
      });
      QIT.flagZones.push({
        time: timeStr,
        label: String(label).trim()
      });
      try {
        localStorage.setItem(QIT.LS.FLAGS, JSON.stringify(QIT.flagZones));
      } catch (e) {}
      QIT.renderAnalysisDashboard();
      QIT.showToast(QIT._t('✓ Đã ghi nhận mốc sự kiện mới: {0}', String(label).trim()), 'success');
    }
  });
};
QIT.removeFlagZone = function (idx) {
  QIT.flagZones.splice(idx, 1);
  try {
    localStorage.setItem(QIT.LS.FLAGS, JSON.stringify(QIT.flagZones));
  } catch (e) {}
  QIT.renderAnalysisDashboard();
};
/* ════════════ KHÔNG GIAN 2: MA TRẬN ĐA LƯỢT & TƯƠNG QUAN LỖI CHÉO ════════════ */
QIT.renderWorkspace2_Matrix = function (container) {
  var _QIT$matrixData = QIT.matrixData,
    runs = _QIT$matrixData.runs,
    rows = _QIT$matrixData.rows;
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
  var filteredRows = rows.filter(function (row) {
    if (QIT.matrixSearchKeyword && !QIT.getAlphaNum(row.sn).includes(QIT.matrixSearchKeyword) && !QIT.getAlphaNum(row.rawSN).includes(QIT.matrixSearchKeyword)) {
      return false;
    }
    if (QIT.matrixFilterStatus === 'FAIL' && !row.hasFail) return false;
    if (QIT.matrixFilterStatus === 'CHANGED' && !row.hasChanged) return false;
    if (QIT.matrixFilterStatus === 'RETEST' && row.totalScans <= totalRuns) return false;
    return true;
  });
  function renderMatrixRow(row, idx) {
    var html = "";
        var finalBadge = row.finalVerdict ? "<span class=\"badge-pill badge-pass\">PASS</span>" : "<span class=\"badge-pill badge-fail\">FAIL</span>";
        html += "\n                    <tr>\n                        <td style=\"text-align:center; color:var(--text-muted);\">".concat(idx + 1, "</td>\n                        <td style=\"font-family:var(--font-mono); font-weight:700; color:var(--text-main);\">").concat(QIT.escapeHtml(row.rawSN || row.sn), "</td>\n                ");
        runs.forEach(function (r) {
          var result = row.runResults[r.id];
          if (!result) {
            html += "<td style=\"text-align:center; color:var(--text-muted); font-size:12px;\">\u2014</td>";
          } else if (result.pass) {
            var countTag = result.count > 1 ? "<span style=\"font-size:10px; opacity:0.8;\"> (".concat(result.count, "x)</span>") : '';
            html += "\n                            <td style=\"text-align:center; cursor:pointer;\" data-qit-click=\"a100\" data-qit-arg-0=\"".concat(QIT.escapeHtml(row.sn), "\" data-qit-arg-1=\"").concat(QIT.escapeHtml(r.id), "\" title=\"").concat(QIT._t('Nhấp xem chi tiết'), " (").concat(result.count, " ").concat(QIT._t('lần đo trong lượt này'), ") | ").concat(QIT._t('Giờ'), ": ").concat(result.timestamp, "\">\n                                <span class=\"badge-pill badge-pass\">PASS").concat(countTag, " </span>\n                            </td>\n                        ");
          } else {
            var errName = result.errors.length > 0 ? result.errors.join(', ') : 'FAIL';
            var _countTag = result.count > 1 ? "<span style=\"font-size:10px; opacity:0.8;\"> (".concat(result.count, "x)</span>") : '';
            html += "\n                            <td style=\"text-align:center; cursor:pointer;\" data-qit-click=\"a100\" data-qit-arg-0=\"".concat(QIT.escapeHtml(row.sn), "\" data-qit-arg-1=\"").concat(QIT.escapeHtml(r.id), "\" title=\"").concat(QIT._t('Nhấp xem chi tiết'), " (").concat(result.count, " ").concat(QIT._t('lần đo trong lượt này'), ") | ").concat(QIT._t('Lỗi'), ": ").concat(QIT.escapeHtml(errName), "\">\n                                <span class=\"badge-pill badge-fail\" style=\"max-width:140px; overflow:hidden; text-overflow:ellipsis; display:inline-block; vertical-align:middle;\"> ").concat(QIT.escapeHtml(errName)).concat(_countTag, " </span>\n                            </td>\n                        ");
          }
        });
        html += "\n                        <td style=\"text-align:center;\">".concat(finalBadge, "</td>\n                        <td style=\"text-align:center; font-family:var(--font-mono);\">").concat(QIT._t('{0} lần', row.totalScans), "</td>\n                    </tr>\n                ");
    return html;
  }
  var matrixTableHtml = '';
  if (runs.length === 0 || rows.length === 0) {
    matrixTableHtml = "<div style=\"text-align:center; padding:30px; color:var(--text-muted);\">".concat(QIT._t('Nạp từ 2 tệp log/trạm đo trở lên để xem ma trận so sánh từng PCS'), "</div>");
  } else {
    matrixTableHtml = "\n            <div class=\"table-wrapper\" style=\"max-height:640px; min-height:420px; overflow-y:auto;\">\n                <table class=\"data-table\" style=\"white-space:nowrap;\">\n                    <thead>\n                        <tr>\n                            <th style=\"width:40px; text-align:center;\">STT</th>\n                            <th style=\"min-width:180px; text-align:left;\">Serial Number / DUT</th>\n        ";
    runs.forEach(function (r) {
      matrixTableHtml += "\n                <th style=\"text-align:center; min-width:140px;\" title=\"".concat(QIT.escapeHtml(r.fileName), " (").concat(QIT._t('Trạm'), ": ").concat(QIT.escapeHtml(r.stationName), ")\">\n                    <div style=\"font-weight:800; color:var(--accent-blue); font-size:12.5px;\">").concat(QIT.escapeHtml(r.shortLabel), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted); font-weight:normal; margin-top:2px;\">\n                        ").concat(QIT._t('Trạm {0} · {1} mẫu', QIT.escapeHtml(r.stationName), "<strong style=\"color:var(--text-main); font-family:var(--font-mono);\">".concat(r.recordCount, "</strong>")), "\n                    </div>\n                </th>\n            ");
    });
    matrixTableHtml += "\n                            <th style=\"width:120px; text-align:center;\">".concat(QIT._t('Phán Định ({0})', QIT.matrixEvalMode === 'FIRST' ? QIT._t('Đầu') : QIT._t('Cuối')), "</th>\n                            <th style=\"width:90px; text-align:center;\">").concat(QIT._t('Tổng Lần Đo'), "</th>\n                        </tr>\n                    </thead>\n                    <tbody id=\"matrix-table-tbody\">\n        ");
    if (filteredRows.length === 0) {
      matrixTableHtml += "<tr><td colspan=\"".concat(runs.length + 4, "\" style=\"text-align:center; color:var(--text-muted); padding:30px;\">").concat(QIT._t('Không tìm thấy sản phẩm nào phù hợp bộ lọc.'), "</td></tr>");
    }
    matrixTableHtml += "</tbody></table></div>";
  }
  if (QIT.VirtualTable) QIT.VirtualTable.clear(container.querySelector('#matrix-table-tbody'));
  container.innerHTML = "\n        <div style=\"display:flex; flex-direction:column; gap:20px;\">\n            <!-- PH\u1EA6N A: MA TR\u1EACN \u0110A L\u01AF\u1EE2T \u0110O -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;\">\n                    <div>\n                        <h3 style=\"font-size:15px; font-weight:900; margin:0; display:flex; align-items:center; gap:8px;\">\n                            <span></span> ".concat(QIT._t('MA TRẬN ĐA LƯỢT ĐO & BIẾN ĐỔI CHẤT LƯỢNG (MULTI-RUN MATRIX)'), "\n                        </h3>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(QIT._t('Theo dõi sự thay đổi phán định của từng PCS qua các trạm/lượt đo. Click vào ô bất kỳ để xem chi tiết riêng lượt đó.'), "\n                        </div>\n                    </div>\n                    <div style=\"display:flex; gap:8px; align-items:center; flex-wrap:wrap;\">\n                        <select class=\"settings-select\" style=\"font-weight:700; font-size:12px;\" data-qit-change=\"a101\" title=\"").concat(QIT._t('Chọn quy tắc lấy kết quả phán định'), "\">\n                            <option value=\"LAST\" ").concat(QIT.matrixEvalMode === 'LAST' ? 'selected' : '', ">").concat(QIT._t(' Lấy KQ Lần Cuối (Final)'), "</option>\n                            <option value=\"FIRST\" ").concat(QIT.matrixEvalMode === 'FIRST' ? 'selected' : '', ">").concat(QIT._t(' Lấy KQ Lần Đầu (FPY)'), "</option>\n                        </select>\n                        <select class=\"settings-select\" style=\"font-weight:700; font-size:12px;\" data-qit-change=\"a102\">\n                            <option value=\"ALL\" ").concat(QIT.matrixFilterStatus === 'ALL' ? 'selected' : '', ">").concat(QIT._t('Tất cả trạng thái'), "</option>\n                            <option value=\"FAIL\" ").concat(QIT.matrixFilterStatus === 'FAIL' ? 'selected' : '', ">").concat(QIT._t('Chỉ PCS dính lỗi (FAIL)'), "</option>\n                            <option value=\"CHANGED\" ").concat(QIT.matrixFilterStatus === 'CHANGED' ? 'selected' : '', ">").concat(QIT._t('PCS bị đổi kết quả (PASS  FAIL)'), "</option>\n                            <option value=\"RETEST\" ").concat(QIT.matrixFilterStatus === 'RETEST' ? 'selected' : '', ">").concat(QIT._t('PCS đo lại nhiều lần (Retest)'), "</option>\n                        </select>\n                        <input type=\"text\" placeholder=\"").concat(QIT._t(' Tìm Serial Number...'), "\" value=\"").concat(QIT.escapeHtml(QIT.matrixSearchKeyword), "\" class=\"settings-input\" style=\"width:180px; font-size:12px;\" data-qit-input=\"a103\">\n                        <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a104\"> ").concat(QIT._t('Xuất Ma Trận HTML'), "</button>\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a105\"> ").concat(QIT._t('Xuất Excel Ma Trận'), "</button>\n                    </div>\n                </div>\n\n                <!-- 5 Th\u1EBB T\xF3m T\u1EAFt Ma Tr\u1EADn -->\n                <div style=\"display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:10px; margin-bottom:14px;\">\n                    <div style=\"background:rgba(0,98,172,0.1); border:1px solid rgba(0,98,172,0.25); border-radius:8px; padding:8px 10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted);\">").concat(QIT._t('TỔNG SỐ LƯỢT ĐO'), "</div>\n                        <div style=\"font-size:17px; font-weight:900; color:var(--accent-ink); font-family:var(--font-mono); margin-top:2px;\">").concat(totalRuns, " ").concat(QIT._t('Lượt'), "</div>\n                    </div>\n                    <div style=\"background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); border-radius:8px; padding:8px 10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted);\">").concat(QIT._t('TỔNG SỐ PCS'), "</div>\n                        <div style=\"font-size:17px; font-weight:900; color:#34d399; font-family:var(--font-mono); margin-top:2px;\">").concat(totalUnits, " PCS</div>\n                    </div>\n                    <div style=\"background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.25); border-radius:8px; padding:8px 10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted);\">").concat(QIT._t('SẢN PHẨM LỖI'), "</div>\n                        <div style=\"font-size:17px; font-weight:900; color:#f87171; font-family:var(--font-mono); margin-top:2px;\">").concat(failUnits, " (").concat(totalUnits > 0 ? (failUnits / totalUnits * 100).toFixed(1) : 0, "%)</div>\n                    </div>\n                    <div style=\"background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.25); border-radius:8px; padding:8px 10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted);\">").concat(QIT._t('ĐỔI KẾT QUẢ'), "</div>\n                        <div style=\"font-size:17px; font-weight:900; color:#f59e0b; font-family:var(--font-mono); margin-top:2px;\">").concat(changedUnits, " PCS</div>\n                    </div>\n                    <div style=\"background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.25); border-radius:8px; padding:8px 10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted);\">").concat(QIT._t('ĐO LẠI (RETEST)'), "</div>\n                        <div style=\"font-size:17px; font-weight:900; color:#c084fc; font-family:var(--font-mono); margin-top:2px;\">").concat(retestUnits, " PCS</div>\n                    </div>\n                </div>\n\n                ").concat(matrixTableHtml, "\n            </div>\n\n            <!-- PH\u1EA6N B: MA TR\u1EACN T\u01AF\u01A0NG QUAN L\u1ED6I CH\xC9O (DEFECT CO-OCCURRENCE) -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <h3 style=\"font-size:15px; font-weight:900; margin:0; display:flex; align-items:center; gap:8px;\">\n                            <span></span> ").concat(QIT._t('MA TRẬN TƯƠNG QUAN LỖI CHÉO (DEFECT CO-OCCURRENCE MATRIX)'), "\n                        </h3>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(QIT._t('Phân tích xác suất các lỗi xảy ra đồng thời trên cùng 1 con hàng (Giúp phân biệt nguyên nhân Cơ khí vs Điện tử).'), "\n                        </div>\n                    </div>\n                </div>\n\n                <div style=\"display:grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; align-items:start;\">\n                    <!-- B\u1EA3ng Nhi\u1EC7t Ma Tr\u1EADn N x N -->\n                    <div class=\"table-wrapper\" style=\"max-height:340px; overflow-x:auto;\">\n                        ").concat(QIT.renderCorrelationMatrixTable(), "\n                    </div>\n\n                    <!-- Danh S\xE1ch Top Combo L\u1ED7i -->\n                    <div style=\"background:rgba(255,255,255,0.02); border:1px solid var(--border-color); border-radius:10px; padding:14px;\">\n                        <div style=\"font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:10px;\">\n                             ").concat(QIT._t('TOP TỔ HỢP LỖI KÉP PHỔ BIẾN NHẤT'), "\n                        </div>\n                        <div style=\"display:flex; flex-direction:column; gap:8px;\">\n                            ").concat(QIT.renderTopCombosList(), "\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    ");
  if (filteredRows.length && QIT.VirtualTable) QIT.VirtualTable.mount(container.querySelector('#matrix-table-tbody'), { rows: filteredRows, columns: runs.length + 4, rowHeight: 44, renderRow: renderMatrixRow });
};
QIT.renderCorrelationMatrixTable = function () {
  var _QIT$correlationData = QIT.correlationData,
    tasks = _QIT$correlationData.tasks,
    matrix = _QIT$correlationData.matrix;
  if (!tasks || tasks.length === 0) {
    return "<div style=\"text-align:center; padding:30px; color:var(--text-muted);\">".concat(QIT._t('Chưa ghi nhận đủ dữ liệu lỗi để lập ma trận tương quan'), "</div>");
  }
  var html = "<table class=\"data-table\" style=\"font-size:11px; text-align:center; white-space:nowrap;\"><thead><tr><th></th>";
  tasks.forEach(function (t) {
    html += "<th style=\"max-width:90px; overflow:hidden; text-overflow:ellipsis;\" title=\"".concat(QIT.escapeHtml(QIT.getMappedName(t)), "\">").concat(QIT.escapeHtml(QIT.getMappedName(t)), "</th>");
  });
  html += "</tr></thead><tbody>";
  for (var i = 0; i < tasks.length; i++) {
    html += "<tr><td style=\"font-weight:700; text-align:left; background:var(--bg-surface-elevated); max-width:110px; overflow:hidden; text-overflow:ellipsis;\" title=\"".concat(QIT.escapeHtml(QIT.getMappedName(tasks[i])), "\">").concat(QIT.escapeHtml(QIT.getMappedName(tasks[i])), "</td>");
    for (var j = 0; j < tasks.length; j++) {
      var count = matrix[i][j];
      var bg = 'transparent';
      var color = 'var(--text-muted)';
      if (count > 0) {
        if (i === j) {
          bg = 'rgba(0,98,172,0.18)';
          color = 'var(--accent-ink)';
        } else if (count >= 20) {
          bg = 'rgba(239,68,68,0.35)';
          color = '#fca5a5';
        } else if (count >= 5) {
          bg = 'rgba(245,158,11,0.25)';
          color = '#fbbf24';
        } else {
          bg = 'rgba(0,98,172,0.08)';
          color = 'var(--text-main)';
        }
      }
      html += "<td style=\"background:".concat(bg, "; color:").concat(color, "; font-weight:").concat(count > 0 ? '700' : 'normal', "; font-family:var(--font-mono);\">").concat(count > 0 ? count : '—', "</td>");
    }
    html += "</tr>";
  }
  html += "</tbody></table>";
  return html;
};
QIT.renderTopCombosList = function () {
  var combos = QIT.correlationData.combos;
  if (!combos || combos.length === 0) {
    return "<div style=\"font-size:11.5px; color:var(--text-muted); font-style:italic;\">".concat(QIT._t('Không có sản phẩm nào dính đồng thời nhiều lỗi.'), "</div>");
  }
  var html = '';
  combos.forEach(function (c, idx) {
    html += "\n            <div style=\"background:rgba(239,68,68,0.06); border:1px solid rgba(239,68,68,0.2); border-radius:8px; padding:8px 10px; display:flex; justify-content:space-between; align-items:center; gap:8px;\">\n                <span style=\"font-size:11.5px; font-weight:700; color:#f87171; flex:1;\">#".concat(idx + 1, " ").concat(QIT.escapeHtml(c.comboKey), "</span>\n                <span style=\"font-size:12px; font-family:var(--font-mono); font-weight:800; color:var(--text-main);\">").concat(c.count, " PCS (").concat(c.pct.toFixed(1), "%)</span>\n            </div>\n        ");
  });
  return html;
};
/* ════════════ KHÔNG GIAN 3: DIỄN BIẾN SẢN XUẤT, CHẤT LƯỢNG & CA KÍP ════════════ */
QIT.openShiftSettingsModal = function () {
  QIT.openSettingsModal();
  QIT.switchSettingsSubTab('shifts');
};
QIT.setProductionTimelineInterval = function (interval) {
  QIT.currentProductionInterval = interval;
  QIT.calculateProductionTimelineData();
  var contentContainer = document.getElementById('analysis-workspace-content');
  if (contentContainer) QIT.renderWorkspace3_Timeline(contentContainer);
};
QIT.setProductionTimelineDefectFilter = function (defectKey) {
  QIT.currentProductionDefectFilter = defectKey;
  QIT.calculateProductionTimelineData();
  var contentContainer = document.getElementById('analysis-workspace-content');
  if (contentContainer) QIT.renderWorkspace3_Timeline(contentContainer);
};
QIT.filterTimelineBySpecificError = function (rawName) {
  QIT.setProductionTimelineDefectFilter(rawName);
  QIT.showToast(QIT._t(' Đang lọc diễn biến theo lỗi: {0}', QIT.getMappedName(rawName)), 'info');
};
QIT.renderWorkspace3_Timeline = function (container) {
  var sum = QIT.productionTimelineData.summary || {
    total: 0,
    pass: 0,
    fail: 0,
    yieldRate: 0,
    filteredDefectCount: 0,
    filteredDefectRate: 0
  };
  var isFilteringDefect = QIT.currentProductionDefectFilter !== 'ALL';
  var activeDefectName = isFilteringDefect ? QIT.getMappedName(QIT.currentProductionDefectFilter) : '';

  // Tạo danh sách tùy chọn lỗi từ Pareto
  var defectOptionsHtml = "<option value=\"ALL\" ".concat(!isFilteringDefect ? 'selected' : '', ">").concat(QIT._t(' Tất Cả Các Lỗi (Tổng Hợp NG Toàn Diện)'), "</option>");
  (QIT.analysisData.errorPareto || []).forEach(function (err) {
    var isSel = QIT.currentProductionDefectFilter === err.rawName ? 'selected' : '';
    defectOptionsHtml += "<option value=\"".concat(QIT.escapeHtml(err.rawName), "\" ").concat(isSel, "> [").concat(err.count, " ").concat(QIT._t('Lỗi'), "] ").concat(QIT.escapeHtml(err.mappedName), " (").concat(QIT.escapeHtml(err.rawName), ")</option>");
  });

  // 8 Mốc Khung Thời Gian
  var intervals = [{
    id: '15_MIN',
    label: QIT._t('15 Phút')
  }, {
    id: '30_MIN',
    label: QIT._t('30 Phút')
  }, {
    id: '45_MIN',
    label: QIT._t('45 Phút')
  }, {
    id: '60_MIN',
    label: QIT._t('60 Phút (1h)')
  }, {
    id: '2_HOUR',
    label: QIT._t('2 Giờ')
  }, {
    id: '5_HOUR',
    label: QIT._t('5 Giờ')
  }, {
    id: '1_DAY',
    label: QIT._t('1 Ngày (24h)')
  }, {
    id: 'SHIFT',
    label: QIT._t('Theo Ca Kíp')
  }];
  var intervalButtonsHtml = '';
  intervals.forEach(function (it) {
    var isActive = (QIT.currentProductionInterval || '60_MIN') === it.id;
    intervalButtonsHtml += "\n            <button class=\"btn btn-sm ".concat(isActive ? 'btn-primary' : 'btn-outline', "\" \n                    data-qit-click=\"a106\" data-qit-arg-0=\"").concat(it.id, "\"\n                    style=\"font-size:11.5px; padding:4px 10px; font-weight:").concat(isActive ? '800' : '600', ";\">\n                ").concat(it.label, "\n            </button>\n        ");
  });
  container.innerHTML = "\n        <div style=\"display:flex; flex-direction:column; gap:20px;\">\n            <!-- THANH \u0110I\u1EC0U KHI\u1EC2N & B\u1ED8 L\u1ECCC \u0110A KHUNG TH\u1EDCI GIAN / L\u1ED6I C\u1EE4 TH\u1EC2 -->\n            <div class=\"card\" style=\"padding:16px 18px; border-color:var(--accent-blue); box-shadow:0 8px 24px rgba(0,242,254,0.06);\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;\">\n                    <div>\n                        <h3 style=\"font-size:15px; font-weight:900; margin:0; display:flex; align-items:center; gap:8px;\">\n                            <span></span> ".concat(QIT._t('DIỄN BIẾN CHẤT LƯỢNG SẢN XUẤT THEO KHUNG THỜI GIAN CHUẨN'), "\n                        </h3>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(QIT._t('Phân tích chi tiết năng suất & chất lượng trong từng {0} theo timestamp tệp Klippel.', '<strong>15p, 30p, 45p, 60p, 2h, 5h, 1 ngày</strong>'), "\n                        </div>\n                    </div>\n                    <div style=\"display:flex; gap:8px; flex-wrap:wrap;\">\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a107\"> ").concat(QIT._t('Xuất Excel Diễn Biến'), "</button>\n                        <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a108\"> ").concat(QIT._t('Cài Đặt Giờ Ca'), "</button>\n                    </div>\n                </div>\n\n                <!-- D\u1EA3i n\xFAt ch\u1ECDn Khung th\u1EDDi gian & Dropdown l\u1ECDc l\u1ED7i -->\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px solid var(--border-color); flex-wrap:wrap; gap:12px;\">\n                    <div style=\"display:flex; align-items:center; gap:6px; flex-wrap:wrap;\">\n                        <span style=\"font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-right:4px;\"> ").concat(QIT._t('Khung Chia'), ":</span>\n                        ").concat(intervalButtonsHtml, "\n                    </div>\n\n                    <div style=\"display:flex; align-items:center; gap:8px; flex-wrap:wrap;\">\n                        <span style=\"font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;\"> ").concat(QIT._t('Lọc Lỗi'), ":</span>\n                        <select id=\"timeline-defect-select\" class=\"form-select\" data-qit-change=\"a109\" style=\"min-width:280px; font-size:12px; font-weight:700; background:var(--bg-surface); border-color:var(--border-color); color:var(--text-main); padding:5px 10px; border-radius:8px;\">\n                            ").concat(defectOptionsHtml, "\n                        </select>\n                        ").concat(isFilteringDefect ? "<button class=\"btn btn-sm btn-outline-danger\" data-qit-click=\"a110\" style=\"font-size:11px;\">\u2715 ".concat(QIT._t('Hủy Lọc'), "</button>") : '', "\n                    </div>\n                </div>\n            </div>\n\n            <!-- 4 TH\u1EBA T\u1ED4NG QUAN DI\u1EC4N BI\u1EBEN S\u1EA2N XU\u1EA4T -->\n            <div style=\"display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px;\">\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('TỔNG SẢN LƯỢNG ĐO'), "</div>\n                    <div class=\"kpi-val\">").concat(sum.total.toLocaleString(), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(QIT._t('Tổng các lượt đo trong giai đoạn'), "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(isFilteringDefect ? QIT._t('SỐ LƯỢNG LỖI ĐANG LỌC') : QIT._t('TỔNG LỖI PHÁT SINH'), "</div>\n                    <div class=\"kpi-val\" style=\"color:#ef4444;\">").concat((isFilteringDefect ? sum.filteredDefectCount : sum.fail).toLocaleString(), "</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(isFilteringDefect ? QIT._t('Chiếm {0}% sản lượng', sum.filteredDefectRate.toFixed(1)) : QIT._t('Tỷ lệ NG: {0}%', sum.ngRate.toFixed(1)), "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(isFilteringDefect ? QIT._t('TỶ LỆ LỖI TRUNG BÌNH') : QIT._t('TỶ LỆ ĐẠT TRUNG BÌNH'), "</div>\n                    <div class=\"kpi-val\" style=\"color:").concat(isFilteringDefect ? '#f59e0b' : '#10b981', ";\">").concat((isFilteringDefect ? sum.filteredDefectRate : sum.yieldRate).toFixed(1), "%</div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(isFilteringDefect ? activeDefectName : 'First/Final Pass Yield', "</div>\n                </div>\n                <div class=\"kpi-card\">\n                    <div class=\"kpi-label\">").concat(QIT._t('KHUNG GIỜ ĐẠT CAO NHẤT'), "</div>\n                    <div class=\"kpi-val\" style=\"color:var(--accent-ink); font-size:16px; margin-top:2px;\">\n                        ").concat(sum.peakBucket ? "".concat(sum.peakBucket.label, " (").concat(sum.peakBucket.yieldRate.toFixed(1), "%)") : '—', "\n                    </div>\n                    <div style=\"font-size:10px; color:var(--text-muted);\">").concat(sum.worstBucket ? QIT._t('Thấp nhất: {0} ({1}%)', sum.worstBucket.label, sum.worstBucket.yieldRate.toFixed(1)) : '—', "</div>\n                </div>\n            </div>\n\n            <!-- PH\u1EA6N 2: BI\u1EC2U \u0110\u1ED2 DI\u1EC4N BI\u1EBEN S\u1EA2N L\u01AF\u1EE2NG & T\u1EF6 L\u1EC6 \u0110\u1EA0T / L\u1ED6I (\u0110\u01AF\u1EDCNG TR\xCAN C\u1ED8T) -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <h4 style=\"font-size:13.5px; font-weight:900; margin:0; display:flex; align-items:center; gap:8px;\">\n                            <span></span> ").concat(QIT._t('BIỂU ĐỒ DIỄN BIẾN'), " ").concat(isFilteringDefect ? "".concat(QIT._t('LỖI'), ": \"").concat(QIT.escapeHtml(activeDefectName), "\"") : QIT._t('SẢN LƯỢNG & TỶ LỆ ĐẠT'), "\n                        </h4>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(isFilteringDefect ? QIT._t('Theo dõi số lần xuất hiện và tỷ lệ phát sinh của lỗi {0} qua từng khung thời gian.', "<strong>".concat(QIT.escapeHtml(activeDefectName), "</strong>")) : QIT._t('Biểu đồ kết hợp Sản lượng Đạt (PASS), Lỗi (FAIL/NG) và Đường Tỷ lệ Đạt (Yield %) hiển thị lớp trên cùng.'), "\n                        </div>\n                    </div>\n                    <div style=\"display:flex; gap:14px; font-size:11px; color:var(--text-sub); font-family:var(--font-mono); align-items:center;\">\n                        ").concat(!isFilteringDefect ? "\n                            <span style=\"color:#10b981;\">\u25A0 ".concat(QIT._t('ĐẠT (PASS)'), "</span>\n                            <span style=\"color:#ef4444;\">\u25A0 ").concat(QIT._t('LỖI (FAIL)'), "</span>\n                            <span style=\"color:var(--accent-ink); font-weight:800;\">\u2014 ").concat(QIT._t('TỶ LỆ ĐẠT (%)'), "</span>\n                        ") : "\n                            <span style=\"color:#0ea5e9;\">\u25A0 ".concat(QIT._t('KHÔNG BỊ LỖI NÀY'), "</span>\n                            <span style=\"color:#ef4444; font-weight:700;\">\u25A0 ").concat(QIT._t('SỐ LẦN DÍNH LỖI NÀY'), "</span>\n                            <span style=\"color:#f59e0b; font-weight:800;\">\u2014 ").concat(QIT._t('TỶ LỆ LỖI (%)'), "</span>\n                        "), "\n                    </div>\n                </div>\n                <div style=\"position:relative; height:320px; width:100%;\">\n                    <div id=\"production-chart-canvas\" class=\"qit-chart\"></div>\n                </div>\n            </div>\n\n            <!-- PH\u1EA6N 3: B\u1EA2NG PH\xC2N T\xCDCH DI\u1EC4N BI\u1EBEN CHI TI\u1EBET & B\xD3C T\xC1CH L\u1ED6I C\u1EE4 TH\u1EC2 T\u1EEANG KHUNG GI\u1EDC -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <h4 style=\"font-size:13.5px; font-weight:900; margin:0; display:flex; align-items:center; gap:8px;\">\n                            <span></span> ").concat(QIT._t('BẢNG CHI TIẾT SẢN XUẤT & BÓC TÁCH LỖI NG CỤ THỂ TỪNG KHUNG GIỜ'), "\n                        </h4>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(QIT._t('Hiển thị chi tiết từng lỗi phát sinh (Defect Breakdown Tag Cloud). Nhấp vào bất kỳ mã lỗi nào để lọc biểu đồ hoặc bấm "Xem PCS" để truy vết mã vạch.'), "\n                        </div>\n                    </div>\n                </div>\n                ").concat(QIT.renderProductionTimelineBreakdownTable(), "\n            </div>\n\n            <!-- PH\u1EA6N 4: C\u1ED8T M\u1ED0C S\u1EF0 KI\u1EC6N CA S\u1EA2N XU\u1EA4T (EVENT MILESTONES) -->\n            <div class=\"card\" style=\"padding:16px 18px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <h4 style=\"font-size:12.5px; font-weight:800; text-transform:uppercase; color:var(--text-main); margin:0; display:flex; align-items:center; gap:6px;\">\n                            <span></span> ").concat(QIT._t('CỘT MỐC SỰ KIỆN CA SẢN XUẤT (EVENT MILESTONES)'), "\n                        </h4>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(QIT._t('Đánh dấu các mốc can thiệp kỹ thuật (Đổi cuộn dây, Thay Jig, Giao ca, Hiệu chuẩn) để đối chiếu trực tiếp với diễn biến lỗi theo thời gian.'), "\n                        </div>\n                    </div>\n                    <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a111\">+ ").concat(QIT._t('Thêm Mốc Sự Kiện'), "</button>\n                </div>\n                <div id=\"flag-zones-container\" style=\"display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;\">\n                    ").concat(QIT.renderFlagZoneChips(), "\n                </div>\n            </div>\n\n            <!-- PH\u1EA6N 5: HI\u1EC6U SU\u1EA4T THEO CA S\u1EA2N XU\u1EA4T -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <h3 style=\"font-size:15px; font-weight:900; margin:0; display:flex; align-items:center; gap:8px;\">\n                            <span></span> ").concat(QIT._t('HIỆU SUẤT THEO CA SẢN XUẤT'), "\n                        </h3>\n                        <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                            ").concat(QIT._t('Thống kê sản lượng, tỷ lệ Đạt (FPY) và Top 3 lỗi trọng điểm của từng ca làm việc.'), "\n                        </div>\n                    </div>\n                    <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a108\"> ").concat(QIT._t('Cài Đặt Giờ Ca'), "</button>\n                </div>\n                <div style=\"display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px;\">\n                    ").concat(QIT.renderShiftCards(), "\n                </div>\n            </div>\n\n            <!-- PH\u1EA6N 6: SO S\xC1NH TR\u1EA0M & MODEL -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <h3 style=\"font-size:15px; font-weight:900; margin:0 0 14px; display:flex; align-items:center; gap:8px;\">\n                    <span></span> ").concat(QIT._t('SO SÁNH NĂNG LỰC TRẠM ĐO & MODEL'), "\n                </h3>\n                <div style=\"display:grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px;\">\n                    <!-- Tr\u1EA1m \u0111o -->\n                    <div style=\"background:rgba(255,255,255,0.02); border:1px solid var(--border-color); border-radius:10px; padding:14px;\">\n                        <div style=\"font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:10px;\">\n                             ").concat(QIT._t('SO SÁNH GIỮA CÁC TRẠM / MÁY ĐO KLIPPEL'), "\n                        </div>\n                        <div class=\"table-wrapper\">\n                            ").concat(QIT.renderStationBenchmarkTable(), "\n                        </div>\n                    </div>\n\n                    <!-- Model -->\n                    <div style=\"background:rgba(255,255,255,0.02); border:1px solid var(--border-color); border-radius:10px; padding:14px;\">\n                        <div style=\"font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:10px;\">\n                             ").concat(QIT._t('PHÂN BỔ TỶ LỆ LỖI THEO MODEL SẢN PHẨM'), "\n                        </div>\n                        <div class=\"table-wrapper\">\n                            ").concat(QIT.renderModelBenchmarkTable(), "\n                        </div>\n                    </div>\n                </div>\n            </div>\n            <!-- PH\u1EA6N 7: B\u1EA2N \u0110\u1ED2 NHI\u1EC6T T\u1EF6 L\u1EC6 \u0110\u1EA0T THEO 24 KHUNG GI\u1EDC TRONG NG\xC0Y -->\n            <div class=\"card\" style=\"padding:18px;\">\n                <h3 style=\"font-size:15px; font-weight:900; margin:0 0 10px; display:flex; align-items:center; gap:8px;\">\n                    <span></span> ").concat(QIT._t('BẢN ĐỒ NHIỆT HIỆU SUẤT THEO KHUNG GIỜ TRONG NGÀY (24H YIELD HEATMAP)'), "\n                </h3>\n                <div id=\"hourly-yield-container\"></div>\n            </div>\n        </div>\n    ");
  QIT.renderProductionTimelineChart();
  QIT.renderHourlyYieldHeatmap();
};
/**
 * Biểu đồ diễn biến sản xuất & chất lượng đa khung thời gian
 * BẢO ĐẢM 100%: Đường biểu diễn (Line) luôn vẽ ĐÈ LÊN TRÊN (order: 1) so với Cột (order: 2)
 */
QIT.renderProductionTimelineChart = function () {
  var canvas = document.getElementById('production-chart-canvas');
  if (!canvas || !QIT.chart) return;
  if (QIT.productionTimelineChartInstance) {
    QIT.productionTimelineChartInstance.destroy();
    QIT.productionTimelineChartInstance = null;
  }
  var buckets = QIT.productionTimelineData.buckets || [];
  if (buckets.length === 0) return;
  var labels = buckets.map(function (b) {
    return b.label;
  });
  var isFilteringDefect = QIT.currentProductionDefectFilter !== 'ALL';
  var isLight = document.body.classList.contains('light-theme');
  var textCol = isLight ? '#475569' : '#94a3b8';
  var gridCol = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  var datasets = [];
  if (!isFilteringDefect) {
    var passData = buckets.map(function (b) {
      return b.pass;
    });
    var failData = buckets.map(function (b) {
      return b.fail;
    });
    var yieldData = buckets.map(function (b) {
      return Number(b.yieldRate.toFixed(1));
    });
    datasets = [{
      label: QIT._t('Sản Lượng ĐẠT (PASS)'),
      data: passData,
      type: 'bar',
      order: 2,
      // CỘT Ở DƯỚI
      backgroundColor: 'rgba(16, 185, 129, 0.75)',
      borderColor: '#10b981',
      borderWidth: 1,
      borderRadius: 4,
      stack: 'output',
      yAxisID: 'y'
    }, {
      label: QIT._t('Sản Lượng LỖI (FAIL/NG)'),
      data: failData,
      type: 'bar',
      order: 2,
      // CỘT Ở DƯỚI
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      borderColor: '#ef4444',
      borderWidth: 1,
      borderRadius: 4,
      stack: 'output',
      yAxisID: 'y'
    }, {
      label: QIT._t('Tỷ Lệ Đạt (Yield %)'),
      data: yieldData,
      type: 'line',
      order: 1,
      // ĐƯỜNG Ở TRÊN CÙNG
      borderColor: '#4089C1',
      backgroundColor: 'rgba(64, 137, 193, 0.15)',
      borderWidth: 3,
      pointBackgroundColor: '#0062AC',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 1.5,
      pointRadius: 4.5,
      pointHoverRadius: 7,
      tension: 0.25,
      yAxisID: 'y1'
    }];
  } else {
    var otherData = buckets.map(function (b) {
      return b.total - b.selectedDefectCount;
    });
    var defectCounts = buckets.map(function (b) {
      return b.selectedDefectCount;
    });
    var defectRates = buckets.map(function (b) {
      return Number(b.selectedDefectRate.toFixed(1));
    });
    datasets = [{
      label: QIT._t('Sản Phẩm Không Dính Lỗi Này'),
      data: otherData,
      type: 'bar',
      order: 2,
      // CỘT Ở DƯỚI
      backgroundColor: 'rgba(14, 165, 233, 0.5)',
      borderColor: '#0ea5e9',
      borderWidth: 1,
      borderRadius: 4,
      stack: 'output',
      yAxisID: 'y'
    }, {
      label: "".concat(QIT._t('Số Lần Dính Lỗi:'), " ").concat(QIT.getMappedName(QIT.currentProductionDefectFilter)),
      data: defectCounts,
      type: 'bar',
      order: 2,
      // CỘT Ở DƯỚI
      backgroundColor: 'rgba(239, 68, 68, 0.9)',
      borderColor: '#ef4444',
      borderWidth: 1.5,
      borderRadius: 4,
      stack: 'output',
      yAxisID: 'y'
    }, {
      label: QIT._t('Tỷ Lệ Lỗi Này (%)'),
      data: defectRates,
      type: 'line',
      order: 1,
      // ĐƯỜNG Ở TRÊN CÙNG
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245, 158, 11, 0.2)',
      borderWidth: 3,
      pointBackgroundColor: '#fbbf24',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 1.5,
      pointRadius: 4.5,
      pointHoverRadius: 7,
      tension: 0.25,
      yAxisID: 'y1'
    }];
  }
  QIT.productionTimelineChartInstance = QIT.chart.category(canvas, labels, datasets, function (event) {
    if (buckets[event.dataIndex]) QIT.openBucketDrilldown(buckets[event.dataIndex].key);
  });
};
/**
 * Render Bảng Chi Tiết Diễn Biến Sản Xuất & Bóc Tách Lỗi NG Cụ Thể Từng Khung Giờ
 */
QIT.renderProductionTimelineBreakdownTable = function () {
  var buckets = QIT.productionTimelineData.buckets || [];
  if (buckets.length === 0) {
    return "<div style=\"text-align:center; color:var(--text-muted); padding:20px;\">".concat(QIT._t('Không có dữ liệu thời gian để lập bảng chi tiết'), "</div>");
  }
  var html = "\n        <div class=\"table-wrapper\" style=\"max-height:420px; overflow-y:auto;\">\n            <table class=\"data-table\" style=\"font-size:12px;\">\n                <thead style=\"position:sticky; top:0; z-index:2; background:var(--bg-surface-elevated);\">\n                    <tr>\n                        <th style=\"width:45px; text-align:center;\">STT</th>\n                        <th>".concat(QIT._t('Khung Thời Gian'), "</th>\n                        <th style=\"text-align:center;\">").concat(QIT._t('Sản Lượng'), "</th>\n                        <th style=\"text-align:center;\">").concat(QIT._t('Đạt (PASS)'), "</th>\n                        <th style=\"text-align:center;\">").concat(QIT._t('Lỗi (FAIL/NG)'), "</th>\n                        <th style=\"text-align:center;\">").concat(QIT._t('Tỷ Lệ Đạt'), "</th>\n                        <th>").concat(QIT._t('Bóc Tách Các Lỗi NG Cụ Thể (Số lượng PCS dính lỗi)'), "</th>\n                        <th style=\"text-align:center; width:90px;\">").concat(QIT._t('Thao Tác'), "</th>\n                    </tr>\n                </thead>\n                <tbody>\n    ");
  buckets.forEach(function (b, idx) {
    var rateColor = b.yieldRate >= 90 ? '#10b981' : b.yieldRate >= 80 ? '#f59e0b' : '#ef4444';
    var errorChipsHtml = '';
    if (!b.errorBreakdown || b.errorBreakdown.length === 0) {
      errorChipsHtml = "<span style=\"color:#10b981; font-size:11.5px; font-weight:600;\">".concat(QIT._t('✓ 100% Đạt Chuẩn (0 lỗi)'), "</span>");
    } else {
      errorChipsHtml = "<div style=\"display:flex; flex-wrap:wrap; gap:5px;\">";
      b.errorBreakdown.forEach(function (err) {
        var isSelected = QIT.currentProductionDefectFilter === err.rawName;
        var chipBg = isSelected ? 'rgba(239,68,68,0.35)' : 'rgba(239,68,68,0.12)';
        var chipBorder = isSelected ? 'rgba(239,68,68,0.8)' : 'rgba(239,68,68,0.3)';
        errorChipsHtml += "\n                    <span class=\"badge-pill badge-fail\" \n                          style=\"background:".concat(chipBg, "; border:1px solid ").concat(chipBorder, "; font-size:11px; cursor:pointer;\"\n                          data-qit-click=\"a112\" data-qit-arg-0=\"").concat(QIT.escapeHtml(err.rawName), "\"\n                          title=\"").concat(QIT._t('Bấm để lọc biểu đồ theo lỗi này:'), " ").concat(QIT.escapeHtml(err.mappedName), "\">\n                        ").concat(QIT.escapeHtml(err.mappedName), ": <strong>").concat(err.count, "</strong>\n                    </span>\n                ");
      });
      errorChipsHtml += "</div>";
    }
    html += "\n            <tr>\n                <td style=\"text-align:center; color:var(--text-muted); font-weight:700;\">".concat(idx + 1, "</td>\n                <td>\n                    <strong style=\"color:var(--accent-blue); font-family:var(--font-mono);\">").concat(QIT.escapeHtml(b.label), "</strong>\n                    <div style=\"font-size:10.5px; color:var(--text-muted);\">").concat(QIT.escapeHtml(b.dateStr), "</div>\n                </td>\n                <td style=\"text-align:center; font-weight:800; font-family:var(--font-mono);\">").concat(b.total.toLocaleString(), "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono); color:#10b981; font-weight:700;\">").concat(b.pass.toLocaleString(), "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono); color:#ef4444; font-weight:800;\">").concat(b.fail.toLocaleString(), "</td>\n                <td style=\"text-align:center; font-weight:900; font-family:var(--font-mono); color:").concat(rateColor, "; font-size:13px;\">\n                    ").concat(b.yieldRate.toFixed(1), "%\n                </td>\n                <td>").concat(errorChipsHtml, "</td>\n                <td style=\"text-align:center;\">\n                    <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a113\" data-qit-arg-0=\"").concat(QIT.escapeHtml(b.key), "\" style=\"font-size:11px; padding:3px 8px;\" title=\"").concat(QIT._t('Xem danh sách mã vạch đo trong khung giờ này'), "\">\n                         ").concat(QIT._t('Xem PCS'), "\n                    </button>\n                </td>\n            </tr>\n        ");
  });
  html += "</tbody></table></div>";
  return html;
};
/**
 * Mở modal xem danh sách các bản ghi trong khung thời gian cụ thể
 */
QIT.openBucketDrilldown = function (bucketKey) {
  var bucket = (QIT.productionTimelineData.buckets || []).find(function (b) {
    return b.key === bucketKey;
  });
  if (!bucket || !bucket.records || bucket.records.length === 0) {
    QIT.showToast(QIT._t('Không có dữ liệu trong khung giờ này'), 'warning');
    return;
  }
  QIT.openCustomRecordsModal("".concat(QIT._t('Chi Tiết Bản Ghi'), " \xB7 ").concat(bucket.label, " (").concat(bucket.dateStr, ")"), bucket.records);
};
QIT.openCustomRecordsModal = function (hourOrFilter, optionalRecords) {
  var title = '';
  var recordsList = [];
  if (Array.isArray(optionalRecords)) {
    title = String(hourOrFilter || QIT._t('Chi Tiết Bản Ghi'));
    recordsList = optionalRecords;
  } else if (typeof hourOrFilter === 'number' || typeof hourOrFilter === 'string' && /^\d{1,2}(:00)?$/.test(String(hourOrFilter).trim())) {
    var h = typeof hourOrFilter === 'number' ? hourOrFilter : parseInt(hourOrFilter, 10);
    title = "".concat(QIT._t('Khung Giờ'), " ").concat(String(h).padStart(2, '0'), ":00 - ").concat(String((h + 1) % 24).padStart(2, '0'), ":00");
    var pool = QIT.filteredTimelineData && QIT.filteredTimelineData.length > 0 ? QIT.filteredTimelineData : QIT.timelineData;
    recordsList = pool.filter(function (r) {
      return r.timestamp && r.timestamp.getHours() === h;
    });
  } else if (typeof hourOrFilter === 'string') {
    var _pool = QIT.filteredTimelineData && QIT.filteredTimelineData.length > 0 ? QIT.filteredTimelineData : QIT.timelineData;
    var bucket = (QIT.productionTimelineData.buckets || []).find(function (b) {
      return b.key === hourOrFilter;
    });
    if (bucket && bucket.records) {
      title = "".concat(QIT._t('Chi Tiết Bản Ghi'), " \xB7 ").concat(bucket.label, " (").concat(bucket.dateStr, ")");
      recordsList = bucket.records;
    } else {
      var filterName = hourOrFilter;
      title = "".concat(QIT._t('Bản Ghi Lỗi:'), " ").concat(QIT.getMappedName(filterName));
      recordsList = _pool.filter(function (r) {
        return r.errors && r.errors.includes(filterName);
      });
    }
  } else if (hourOrFilter && _typeof(hourOrFilter) === 'object') {
    if (hourOrFilter.title) title = hourOrFilter.title;
    if (Array.isArray(hourOrFilter.records)) recordsList = hourOrFilter.records;
  }
  if (!recordsList || recordsList.length === 0) {
    QIT.showToast(QIT._t('Không có dữ liệu trong khung giờ này'), 'info');
    return;
  }
  var modal = document.getElementById('drilldown-modal');
  if (!modal) return;
  var titleEl = document.getElementById('drilldown-modal-title');
  var tbody = document.getElementById('drilldown-modal-tbody');
  var thead = modal.querySelector('.modal-body thead');
  if (titleEl) {
    titleEl.innerHTML = " <strong style=\"color:var(--accent-cyan);\">".concat(QIT.escapeHtml(title), "</strong> (").concat(recordsList.length, " ").concat(QIT._t('mẫu'), ")");
  }
  if (thead) {
    thead.innerHTML = "\n            <tr>\n                <th style=\"width:40px; text-align:center;\">#</th>\n                <th>Serial Number / DUT</th>\n                <th>".concat(QIT._t('Thời Gian Đo'), "</th>\n                <th>").concat(QIT._t('Trạm Đo & Model'), "</th>\n                <th>").concat(QIT._t('Phán Định & Chi Tiết Lỗi'), "</th>\n            </tr>\n        ");
  }
  if (tbody) {
    tbody.innerHTML = recordsList.map(function (rec, idx) {
      var pass = QIT.isRecordPass(rec);
      var errs = QIT.activeErrors(rec.errors).map(QIT.getMappedName).join(', ');
      return "\n                <tr>\n                    <td style=\"text-align:center; font-weight:700; color:var(--text-muted);\">".concat(idx + 1, "</td>\n                    <td style=\"font-family:var(--font-mono); font-weight:700;\">\n                        <div style=\"display:flex; justify-content:space-between; align-items:center; gap:8px;\">\n                            <span>").concat(QIT.escapeHtml(rec.displayID || rec.rawSN), "</span>\n                            <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a114\" data-qit-arg-0=\"").concat(QIT.escapeHtml(rec.displayID || rec.rawSN), "\"></button>\n                        </div>\n                    </td>\n                    <td style=\"font-family:var(--font-mono); font-size:12px;\">").concat(rec.timestamp ? rec.timestamp.toLocaleString('vi-VN', {
        hour12: false
      }) : '—', "</td>\n                    <td><strong style=\"color:var(--accent-blue);\">").concat(QIT.escapeHtml(rec.stationName), "</strong> \xB7 <span style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT.escapeHtml(rec.modelName || ''), "</span></td>\n                    <td>\n                        <span class=\"badge-pill ").concat(pass ? 'badge-pass' : 'badge-fail', "\">").concat(pass ? 'PASS' : 'FAIL', "</span>\n                        ").concat(!pass && errs ? "<span style=\"font-size:11px; color:#fca5a5; margin-left:6px; font-weight:700;\">".concat(QIT.escapeHtml(errs), "</span>") : '', "\n                    </td>\n                </tr>\n            ");
    }).join('');
  }
  modal.classList.remove('hidden');
};
/**
 * Xuất Excel chuyên biệt cho Bảng Diễn Biến Sản Xuất & Bóc Tách Lỗi Theo Khung Giờ
 */
QIT.exportProductionTimelineExcel = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  var buckets, workbook, ws, buffer, blob, url, a;
  return _regenerator().w(function (_context) {
    while (1) switch (_context.n) {
      case 0:
        if (!(typeof ExcelJS === 'undefined')) {
          _context.n = 1;
          break;
        }
        QIT.showToast(QIT._t(' Thư viện ExcelJS chưa tải xong.'), 'warning');
        return _context.a(2);
      case 1:
        buckets = QIT.productionTimelineData.buckets || [];
        if (!(buckets.length === 0)) {
          _context.n = 2;
          break;
        }
        QIT.showToast(QIT._t(' Không có dữ liệu diễn biến để xuất.'), 'warning');
        return _context.a(2);
      case 2:
        QIT.showToast(QIT._t(' Đang xuất báo cáo Excel Diễn Biến Sản Xuất...'), 'info');
        workbook = new ExcelJS.Workbook();
        workbook.creator = 'QIT Scanner v2';
        workbook.created = new Date();
        ws = workbook.addWorksheet('Production Timeline');
        ws.addRow([QIT._t('QIT SCANNER V2 — BÁO CÁO DIỄN BIẾN SẢN XUẤT & BÓC TÁCH LỖI THEO THỜI GIAN')]);
        ws.addRow([QIT._t('Khung chia thời gian:'), QIT.currentProductionInterval || '60_MIN']);
        ws.addRow([QIT._t('Bộ lọc lỗi hiện tại:'), QIT.currentProductionDefectFilter === 'ALL' ? QIT._t('Tất cả lỗi') : QIT.getMappedName(QIT.currentProductionDefectFilter)]);
        ws.addRow([QIT._t('Thời gian xuất:'), new Date().toLocaleString()]);
        ws.addRow([]);
        ws.addRow([QIT._t('STT'), QIT._t('Ngày'), QIT._t('Khung Giờ'), QIT._t('Tổng Sản Lượng'), QIT._t('Đạt (PASS)'), QIT._t('Lỗi (FAIL)'), QIT._t('Tỷ Lệ Đạt (Yield %)'), QIT._t('Chi Tiết Phân Tách Các Lỗi NG')]);
        buckets.forEach(function (b, idx) {
          var errDetail = (b.errorBreakdown || []).map(function (e) {
            return "".concat(e.mappedName, ": ").concat(e.count);
          }).join(' | ');
          ws.addRow([idx + 1, b.dateStr, b.label, b.total, b.pass, b.fail, b.yieldRate.toFixed(2) + '%', errDetail || QIT._t('100% Đạt Chuẩn (0 lỗi)')]);
        });
        _context.n = 3;
        return workbook.xlsx.writeBuffer();
      case 3:
        buffer = _context.v;
        blob = new Blob([buffer], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        url = URL.createObjectURL(blob);
        a = document.createElement('a');
        a.href = url;
        a.download = "QIT_Production_Timeline_".concat(QIT.currentProductionInterval, "_").concat(Date.now(), ".xlsx");
        a.click();
        URL.revokeObjectURL(url);
        QIT.showToast(QIT._t(' Đã xuất báo cáo Excel Diễn Biến Sản Xuất thành công!'), 'success');
      case 4:
        return _context.a(2);
    }
  }, _callee);
}));
QIT.renderShiftCards = function () {
  var shifts = QIT.shiftData.shifts || [];
  if (shifts.length === 0) {
    return "<div style=\"text-align:center; padding:20px; color:var(--text-muted);\">".concat(QIT._t('Chưa có dữ liệu ca'), "</div>");
  }
  var html = '';
  shifts.forEach(function (s) {
    var yieldColor = s.fpy >= 90 ? '#10b981' : s.fpy >= 80 ? '#f59e0b' : '#ef4444';
    var topErrHtml = s.topErrors && s.topErrors.length > 0 ? s.topErrors.map(function (e) {
      return "<span class=\"badge-pill badge-fail\" style=\"font-size:10px;\">".concat(QIT.escapeHtml(e.name), ": ").concat(e.count, "</span>");
    }).join(' ') : "<span style=\"font-size:11px; color:var(--text-muted);\">".concat(QIT._t('Không ghi nhận lỗi'), "</span>");
    html += "\n            <div style=\"background:var(--bg-surface-elevated); border:1px solid var(--border-color); border-radius:12px; padding:14px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center;\">\n                    <strong style=\"font-size:13px; color:var(--text-main);\">".concat(QIT.escapeHtml(s.name), "</strong>\n                    <span style=\"font-size:17px; font-weight:900; font-family:var(--font-mono); color:").concat(yieldColor, ";\">").concat(s.fpy.toFixed(1), "%</span>\n                </div>\n                <div style=\"display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted); border-top:1px solid var(--border-color); padding-top:8px;\">\n                    <span>").concat(QIT._t('Tổng sản lượng'), ": <strong style=\"color:var(--text-main); font-family:var(--font-mono);\">").concat(s.total, "</strong></span>\n                    <span>").concat(QIT._t('Đạt / Lỗi'), ": <strong style=\"color:#10b981;\">").concat(s.pass, "</strong> / <strong style=\"color:#ef4444;\">").concat(s.fail, "</strong></span>\n                </div>\n                <div style=\"font-size:11px; color:var(--text-sub);\">\n                    ").concat(QIT._t('Top lỗi'), ": ").concat(topErrHtml, "\n                </div>\n            </div>\n        ");
  });
  return html;
};
QIT.renderStationBenchmarkTable = function () {
  var stations = QIT.benchmarkData.stations;
  if (!stations || stations.length === 0) {
    return "<div style=\"text-align:center; padding:20px; color:var(--text-muted);\">".concat(QIT._t('Chưa có dữ liệu trạm đo'), "</div>");
  }
  var html = "\n        <table class=\"data-table\" style=\"font-size:11.5px;\">\n            <thead>\n                <tr>\n                    <th>".concat(QIT._t('Tên Trạm'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Sản Lượng'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Đạt (PASS)'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Lỗi (FAIL)'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Tỷ Lệ Đạt'), "</th>\n                </tr>\n            </thead>\n            <tbody>\n    ");
  stations.forEach(function (st) {
    var rateCol = st.passRate >= 90 ? '#10b981' : st.passRate >= 80 ? '#f59e0b' : '#ef4444';
    html += "\n            <tr>\n                <td style=\"font-weight:700; color:var(--accent-blue);\">".concat(QIT.escapeHtml(st.stationName), "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono);\">").concat(st.total, "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono); color:#10b981;\">").concat(st.pass, "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono); color:#ef4444;\">").concat(st.fail, "</td>\n                <td style=\"text-align:center; font-weight:800; font-family:var(--font-mono); color:").concat(rateCol, ";\">").concat(st.passRate.toFixed(1), "%</td>\n            </tr>\n        ");
  });
  html += "</tbody></table>";
  return html;
};
QIT.renderModelBenchmarkTable = function () {
  var models = QIT.benchmarkData.models;
  if (!models || models.length === 0) {
    return "<div style=\"text-align:center; padding:20px; color:var(--text-muted);\">".concat(QIT._t('Chưa có dữ liệu Model'), "</div>");
  }
  var html = "\n        <table class=\"data-table\" style=\"font-size:11.5px;\">\n            <thead>\n                <tr>\n                    <th>".concat(QIT._t('Mã Model'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Sản Lượng'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Lỗi (FAIL)'), "</th>\n                    <th style=\"text-align:center;\">").concat(QIT._t('Tỷ Lệ Đạt'), "</th>\n                </tr>\n            </thead>\n            <tbody>\n    ");
  models.forEach(function (md) {
    var rateCol = md.passRate >= 90 ? '#10b981' : md.passRate >= 80 ? '#f59e0b' : '#ef4444';
    html += "\n            <tr>\n                <td style=\"font-weight:700; font-family:var(--font-mono);\">".concat(QIT.escapeHtml(md.modelName), "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono);\">").concat(md.total, "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono); color:#ef4444;\">").concat(md.fail, "</td>\n                <td style=\"text-align:center; font-weight:800; font-family:var(--font-mono); color:").concat(rateCol, ";\">").concat(md.passRate.toFixed(1), "%</td>\n            </tr>\n        ");
  });
  html += "</tbody></table>";
  return html;
};
/* ════════════ PARETO CHART & TABLE HELPER (ĐƯỜNG TRÊN CỘT) ════════════ */
QIT.renderParetoTableAndChart = function () {
  var tbody = document.getElementById('pareto-tbody');
  if (tbody) {
    tbody.innerHTML = '';
    if (QIT.analysisData.errorPareto.length === 0) {
      tbody.innerHTML = "<tr><td colspan=\"5\" style=\"text-align:center; color:var(--text-muted); padding:20px;\">".concat(QIT._t('Không ghi nhận lỗi nào'), "</td></tr>");
    } else {
      QIT.analysisData.errorPareto.forEach(function (item, idx) {
        var tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.onclick = function () {
          return QIT.openDrilldownModal(item.rawName);
        };
        var is80Cutoff = item.cumPercent <= 80 || idx > 0 && QIT.analysisData.errorPareto[idx - 1].cumPercent < 80;
        var cumColor = is80Cutoff ? '#ef4444' : '#4089C1';
        tr.innerHTML = "\n                    <td style=\"text-align:center; font-weight:700; color:var(--text-muted);\">".concat(idx + 1, "</td>\n                    <td>\n                        <strong>").concat(QIT.escapeHtml(item.mappedName), "</strong>\n                        <div style=\"font-size:10px; color:var(--text-muted); font-family:var(--font-mono);\">").concat(QIT.escapeHtml(item.rawName), "</div>\n                    </td>\n                    <td style=\"color:#f87171; font-weight:800; text-align:center; font-family:var(--font-mono);\">").concat(item.count, "</td>\n                    <td style=\"text-align:center;\"><span class=\"badge-pill\" style=\"background:rgba(239,68,68,0.12); color:#fca5a5; border:1px solid rgba(239,68,68,0.3);\">").concat(item.pctOfDefects.toFixed(1), "%</span></td>\n                    <td>\n                        <div style=\"display:flex; align-items:center; gap:8px;\">\n                            <div style=\"flex:1; background:rgba(255,255,255,0.06); height:8px; border-radius:4px; overflow:hidden;\">\n                                <div style=\"width:").concat(Math.min(item.cumPercent, 100), "%; background:").concat(cumColor, "; height:100%; border-radius:4px;\"></div>\n                            </div>\n                            <span style=\"font-size:11px; font-weight:700; font-family:var(--font-mono); color:").concat(cumColor, "; width:42px; text-align:right;\">").concat(item.cumPercent.toFixed(1), "%</span>\n                        </div>\n                    </td>\n                ");
        tbody.appendChild(tr);
      });
    }
  }
  var canvas = document.getElementById('pareto-chart-canvas');
  if (!canvas || !QIT.chart) return;
  if (QIT.paretoChartInstance) {
    QIT.paretoChartInstance.destroy();
    QIT.paretoChartInstance = null;
  }
  if (QIT.analysisData.errorPareto.length === 0) return;
  var labels = QIT.analysisData.errorPareto.map(function (item) {
    return item.mappedName;
  });
  var counts = QIT.analysisData.errorPareto.map(function (item) {
    return item.count;
  });
  var cumPcts = QIT.analysisData.errorPareto.map(function (item) {
    return item.cumPercent;
  });
  var isLight = document.body.classList.contains('light-theme');
  var textCol = isLight ? '#475569' : '#94a3b8';
  var gridCol = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  QIT.paretoChartInstance = QIT.chart.category(canvas, labels, [{
    type: 'bar',
    label: QIT._t('Số Lượng Lỗi'),
    data: counts
  }, {
    type: 'line',
    label: QIT._t('% Tích Lũy'),
    data: cumPcts,
    yAxisID: 'y1'
  }], function (event) {
    if (QIT.analysisData.errorPareto[event.dataIndex]) QIT.openDrilldownModal(QIT.analysisData.errorPareto[event.dataIndex].rawName);
  });
};
/* ════════════ BẢN ĐỒ NHIỆT THEO CA / KHUNG GIỜ ════════════ */
QIT.renderHourlyYieldHeatmap = function () {
  var container = document.getElementById('hourly-yield-container');
  if (!container) return;
  if (QIT.analysisData.noTimestamp || QIT.filteredTimelineData.length === 0) {
    container.innerHTML = "<div style=\"text-align:center; color:var(--text-muted); padding:20px;\">".concat(QIT._t('Không có dữ liệu thời gian để lập bản đồ nhiệt'), "</div>");
    return;
  }
  var hourlyStats = Array.from({
    length: 24
  }, function (_, h) {
    return {
      hour: h,
      total: 0,
      pass: 0,
      fail: 0
    };
  });
  QIT.filteredTimelineData.forEach(function (r) {
    if (r.timestamp) {
      var h = r.timestamp.getHours();
      hourlyStats[h].total++;
      if (QIT.isRecordPass(r)) hourlyStats[h].pass++;else hourlyStats[h].fail++;
    }
  });
  var activeHours = hourlyStats.filter(function (s) {
    return s.total > 0;
  });
  if (activeHours.length === 0) {
    container.innerHTML = "<div style=\"text-align:center; color:var(--text-muted); padding:20px;\">".concat(QIT._t('Chưa có lượt đo nào trong các khung giờ'), "</div>");
    return;
  }
  var html = "\n        <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; font-size:11px; color:var(--text-muted); flex-wrap:wrap; gap:8px;\">\n            <div>".concat(QIT._t('Mức độ tỷ lệ lỗi'), ": <span style=\"color:#10b981;\">").concat(QIT._t('0% (Xanh)'), "</span> \u2192 <span style=\"color:#ef4444;\">").concat(QIT._t('Cao (Đỏ đậm)'), "</span></div>\n            <div>").concat(QIT._t('Tổng số khung giờ ghi nhận'), ": <strong>").concat(activeHours.length, " ").concat(QIT._t('giờ'), "</strong></div>\n        </div>\n        <div class=\"hourly-grid\">\n    ");
  hourlyStats.forEach(function (s) {
    if (s.total === 0) return;
    var yieldRate = s.pass / s.total * 100;
    var failRate = s.fail / s.total * 100;
    var bg = 'rgba(16, 185, 129, 0.1)';
    var border = 'rgba(16, 185, 129, 0.3)';
    var textCol = '#34d399';
    if (failRate > 30) {
      bg = 'rgba(239, 68, 68, 0.25)';
      border = 'rgba(239, 68, 68, 0.6)';
      textCol = '#f87171';
    } else if (failRate > 15) {
      bg = 'rgba(245, 158, 11, 0.2)';
      border = 'rgba(245, 158, 11, 0.5)';
      textCol = '#fbbf24';
    } else if (failRate > 5) {
      bg = 'rgba(0, 98, 172, 0.15)';
      border = 'rgba(0, 98, 172, 0.4)';
      textCol = 'var(--accent-ink)';
    }
    var hStr = "".concat(String(s.hour).padStart(2, '0'), ":00");
    html += "\n            <div class=\"hourly-card\" style=\"background:".concat(bg, "; border-color:").concat(border, "; cursor:pointer;\" data-qit-click=\"a115\" data-qit-arg-0=\"").concat(s.hour, "\" title=\"").concat(QIT._t('Nhấp để xem danh sách bản ghi khung giờ {0}', hStr), "\">\n                <div class=\"hourly-time\">").concat(hStr, "</div>\n                <div class=\"hourly-yield\" style=\"color:").concat(textCol, ";\">").concat(yieldRate.toFixed(1), "%</div>\n                <div class=\"hourly-counts\">").concat(s.pass, "P / ").concat(s.fail, "F (").concat(s.total, ")</div>\n            </div>\n        ");
  });
  html += "</div>";
  container.innerHTML = html;
};
})(window.QIT);
