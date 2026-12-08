/* report/export-excel.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
QIT.exportFullExcelReport = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  var workbook, wsSummary, wsPareto, wsMatrix, matrixHeader, wsCpk, wsRaw, rawHeaders, metricKeys, buffer, blob, url, a;
  return _regenerator().w(function (_context) {
    while (1) switch (_context.n) {
      case 0:
        if (!(typeof ExcelJS === 'undefined')) {
          _context.n = 1;
          break;
        }
        QIT.showToast(QIT._t(' Thư viện ExcelJS chưa tải xong. Vui lòng thử lại sau giây lát.'), 'warning');
        return _context.a(2);
      case 1:
        if (!(QIT.filteredTimelineData.length === 0)) {
          _context.n = 2;
          break;
        }
        QIT.showToast(QIT._t(' Không có dữ liệu log để xuất báo cáo. Bạn có thể bấm "Nạp Dữ Liệu Mẫu" hoặc nạp file log.'), 'warning');
        return _context.a(2);
      case 2:
        QIT.showToast(QIT._t(' Đang tạo báo cáo Excel 5-Sheet chi tiết...'), 'info');
        workbook = new ExcelJS.Workbook();
        workbook.creator = 'QIT Scanner v2 Pro';
        workbook.created = new Date();

        // SHEET 1: TỔNG QUAN CHẤT LƯỢNG & KPI
        wsSummary = workbook.addWorksheet('Quality Summary');
        wsSummary.addRow([QIT._t('QIT SCANNER V2 PRO — BÁO CÁO PHÂN TÍCH CHẤT LƯỢNG KLIPPEL QC')]);
        wsSummary.addRow([QIT._t('Thời gian xuất báo cáo:'), new Date().toLocaleString()]);
        wsSummary.addRow([QIT._t('Số tệp đã nạp:'), QIT.loadedFilesMap.size]);
        wsSummary.addRow([QIT._t('Bộ lọc hiện tại:'), QIT.currentActiveFileFilter]);
        wsSummary.addRow([]);
        wsSummary.addRow([QIT._t('CHỈ SỐ KPI CHẤT LƯỢNG'), QIT._t('GIÁ TRỊ')]);
        wsSummary.addRow([QIT._t('Tổng số sản phẩm thực tế (Unique DUT)'), QIT.analysisData.uniqueUnitsCount]);
        wsSummary.addRow([QIT._t('Tổng số bản ghi đo thô (Records)'), QIT.analysisData.rawRecordsCount]);
        wsSummary.addRow([QIT._t('Sản phẩm Đạt chuẩn (PASS)'), QIT.analysisData.passCount]);
        wsSummary.addRow([QIT._t('Sản phẩm Lỗi (FAIL/NG)'), QIT.analysisData.failCount]);
        wsSummary.addRow(['First Pass Yield (FPY %)', (QIT.analysisData.fpy || 0).toFixed(2) + '%']);
        wsSummary.addRow([QIT._t('Tỷ lệ Đạt thực tế (Final Yield %)'), (QIT.analysisData.finalPassRate || 0).toFixed(2) + '%']);
        wsSummary.addRow([QIT._t('Số sản phẩm phải đo lại (Retest)'), QIT.analysisData.retestCount]);

        // SHEET 2: BẢNG PARETO LỖI 80/20
        wsPareto = workbook.addWorksheet('Pareto Defects');
        wsPareto.addRow([QIT._t('Hạng'), QIT._t('Mã Lỗi Kỹ Thuật (Raw Error)'), QIT._t('Tên Hiển Thị (Alias)'), QIT._t('Số Lượt Lỗi'), QIT._t('% Đóng Góp Lỗi'), QIT._t('% SP Bị Ảnh Hưởng'), QIT._t('% Tích Lũy Pareto')]);
        QIT.analysisData.errorPareto.forEach(function (item, idx) {
          wsPareto.addRow([idx + 1, item.rawName, QIT.getMappedName(item.rawName), item.count, (item.pctOfDefects || 0).toFixed(2) + '%', (item.pctOfUnits || 0).toFixed(2) + '%', (item.cumPercent || 0).toFixed(2) + '%']);
        });

        // SHEET 3: MA TRẬN ĐA LƯỢT ĐO (MULTI-RUN MATRIX)
        wsMatrix = workbook.addWorksheet('Multi-Run Matrix');
        matrixHeader = ['STT', 'Serial Number / ID'];
        QIT.matrixData.runs.forEach(function (r) {
          return matrixHeader.push("".concat(r.stationName, " (").concat(r.fileName, ")"));
        });
        matrixHeader.push(QIT._t('Phán Định Cuối'), QIT._t('Tổng Lần Đo'));
        wsMatrix.addRow(matrixHeader);
        QIT.matrixData.rows.forEach(function (row, idx) {
          var rowData = [idx + 1, row.rawSN || row.sn];
          QIT.matrixData.runs.forEach(function (r) {
            var res = row.runResults[r.id];
            if (!res) rowData.push('—');else if (res.pass) rowData.push(res.count > 1 ? "PASS (".concat(res.count, "x)") : 'PASS');else rowData.push("FAIL: ".concat(res.errors.join(', ')));
          });
          rowData.push(row.finalVerdict ? 'PASS' : 'FAIL', row.totalScans);
          wsMatrix.addRow(rowData);
        });

        // SHEET 4: NĂNG LỰC QUY TRÌNH CPK (PARAMETRIC STATS)
        wsCpk = workbook.addWorksheet('Parametric & Cpk');
        wsCpk.addRow([QIT._t('Thông Số Đo'), QIT._t('Điều Kiện Kích Thích'), QIT._t('Đơn Vị'), QIT._t('LSL (Min Limit)'), QIT._t('USL (Max Limit)'), QIT._t('Số Mẫu (N)'), QIT._t('Trung Bình (Mean)'), QIT._t('Độ Lệch Chuẩn (StdDev)'), 'Min', 'Max', 'Cp', 'Cpk', 'Ppk', QIT._t('Đánh Giá Năng Lực')]);
        QIT.parametricAnalysisMap.forEach(function (m) {
          var rating = 'N/A';
          if (m.cpk !== null) {
            if (m.cpk >= QIT.CFG.CPK_EXCELLENT) rating = QIT._t('Xuất sắc (>=1.67)');else if (m.cpk >= QIT.CFG.CPK_CAPABLE) rating = QIT._t('Đạt năng lực (>=1.33)');else if (m.cpk >= QIT.CFG.CPK_MARGINAL) rating = QIT._t('Cận biên (1.00 - 1.33)');else rating = QIT._t('Không đạt (<1.00)');
          }
          wsCpk.addRow([m.name, m.condition || 'Standard', m.unit, m.lsl !== null ? m.lsl : '—', m.usl !== null ? m.usl : '—', m.count, m.mean.toFixed(4), m.stdDev.toFixed(4), m.min.toFixed(4), m.max.toFixed(4), m.cp !== null ? m.cp.toFixed(3) : '—', m.cpk !== null ? m.cpk.toFixed(3) : '—', m.ppk !== null ? m.ppk.toFixed(3) : '—', rating]);
        });

        // SHEET 5: TOÀN BỘ DỮ LIỆU ĐO CHI TIẾT (RAW RECORDS)
        wsRaw = workbook.addWorksheet('Raw Measurements');
        rawHeaders = ['ID', QIT._t('Tệp Nguồn'), QIT._t('Trạm Đo'), QIT._t('Mã Model'), 'Serial Number', QIT._t('Định Danh Gốc'), QIT._t('Ngày Giờ'), QIT._t('Kết Luận Tổng Thể'), QIT._t('Lỗi Phát Hiện')];
        metricKeys = Array.from(QIT.allKnownMetrics.keys());
        metricKeys.forEach(function (k) {
          return rawHeaders.push(k);
        });
        wsRaw.addRow(rawHeaders);
        QIT.filteredTimelineData.forEach(function (r) {
          var row = [r.id, r.fileName, r.stationName, r.modelName, r.serialNo, r.displayID, r.timestamp ? r.timestamp.toLocaleString() : '', r.verdictOverall === 1 ? 'PASS' : 'FAIL', r.errors.join('; ')];
          metricKeys.forEach(function (k) {
            if (r.metrics && r.metrics[k] && r.metrics[k].value !== undefined) {
              row.push(r.metrics[k].value);
            } else {
              row.push('');
            }
          });
          wsRaw.addRow(row);
        });
        _context.n = 3;
        return workbook.xlsx.writeBuffer();
      case 3:
        buffer = _context.v;
        blob = new Blob([buffer], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        url = window.URL.createObjectURL(blob);
        a = document.createElement('a');
        a.href = url;
        a.download = "QIT_Scanner_v2_Pro_Report_".concat(QIT.toLocalDateStr(new Date()), ".xlsx");
        a.click();
        window.URL.revokeObjectURL(url);
        QIT.showToast(QIT._t(' Đã xuất báo cáo Excel 5-Sheet tổng thể thành công!'), 'success');
      case 4:
        return _context.a(2);
    }
  }, _callee);
}));
})(window.QIT);

(function (QIT) {
"use strict";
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

(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
QIT.exportAuditReport = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  var targetGroupId,
    workbook,
    groupsToExport,
    wsSummary,
    itemsPool,
    buffer,
    blob,
    url,
    a,
    _args = arguments;
  return _regenerator().w(function (_context) {
    while (1) switch (_context.n) {
      case 0:
        targetGroupId = _args.length > 0 && _args[0] !== undefined ? _args[0] : null;
        if (!(typeof ExcelJS === 'undefined')) {
          _context.n = 1;
          break;
        }
        QIT.showToast(QIT._t(' Thư viện ExcelJS chưa sẵn sàng'), 'warning');
        return _context.a(2);
      case 1:
        if (!(!QIT.auditState.targetList || QIT.auditState.targetList.length === 0)) {
          _context.n = 2;
          break;
        }
        QIT.showToast(QIT._t(' Không có dữ liệu đối soát để xuất'), 'warning');
        return _context.a(2);
      case 2:
        workbook = new ExcelJS.Workbook();
        workbook.creator = 'QIT Scanner v2 Pro';
        groupsToExport = targetGroupId ? QIT.auditState.groups.filter(function (g) {
          return g.id === targetGroupId;
        }) : QIT.auditState.groups; // Sheet 1: Tổng hợp tất cả Group
        wsSummary = workbook.addWorksheet('Audit Summary');
        wsSummary.addRow([QIT._t('QIT SCANNER V2 PRO — BÁO CÁO ĐỐI SOÁT DANH SÁCH MÃ VẠCH THEO GROUP')]);
        wsSummary.addRow([QIT._t('Thời gian xuất:'), new Date().toLocaleString()]);
        wsSummary.addRow([QIT._t('Tổng số Group:'), groupsToExport.length]);
        wsSummary.addRow([QIT._t('Tổng số mã mục tiêu:'), QIT.auditState.targetList.length]);
        wsSummary.addRow([QIT._t('Đã quét khớp:'), QIT.auditState.scannedCount]);
        wsSummary.addRow([QIT._t('Còn thiếu:'), Math.max(0, QIT.auditState.targetList.length - QIT.auditState.scannedCount)]);
        wsSummary.addRow([QIT._t('Mã lạ ngoài danh sách:'), QIT.auditState.strangerList ? QIT.auditState.strangerList.length : 0]);
        wsSummary.addRow([]);
        wsSummary.addRow([QIT._t('STT Group'), QIT._t('Tên Group / Kiện Hàng'), QIT._t('Ghi Chú'), QIT._t('Tổng Số Mã'), QIT._t('Đã Quét'), QIT._t('Còn Thiếu'), QIT._t('Tiến Độ (%)'), QIT._t('Trạng Thái Khóa')]);
        groupsToExport.forEach(function (g, idx) {
          var gTot = g.targetList.length;
          var gSc = g.scannedCount || 0;
          var gPct = gTot > 0 ? (gSc / gTot * 100).toFixed(1) + '%' : '0%';
          wsSummary.addRow([idx + 1, g.name, g.note || '', gTot, gSc, Math.max(0, gTot - gSc), gPct, g.locked ? QIT._t('ĐÃ KHÓA') : QIT._t('ĐANG MỞ')]);
        });
        wsSummary.addRow([]);
        wsSummary.addRow([QIT._t('STT'), QIT._t('Group / Kiện Hàng'), QIT._t('Mã Mục Tiêu (Target ID)'), 'Model', QIT._t('Serial Tách'), QIT._t('Trạng Thái Đối Soát'), QIT._t('Số Lần Quét'), QIT._t('Lần Quét Đầu'), QIT._t('Lần Quét Cuối'), 'Klippel QC', QIT._t('Trạm Đo'), QIT._t('Lỗi Klippel')]);
        itemsPool = targetGroupId && groupsToExport[0] ? groupsToExport[0].targetList : QIT.auditState.targetList;
        itemsPool.forEach(function (item, idx) {
          var klStatus = '—',
            stName = '—',
            klErrs = '';
          if (QIT.loadedFilesMap.size > 0) {
            var m = QIT.findRecordByBarcode(item.rawId);
            if (m && m.record) {
              klStatus = QIT.isRecordPass(m.record) ? 'PASS' : 'FAIL';
              stName = m.record.stationName || '—';
              klErrs = QIT.activeErrors(m.record.errors).map(QIT.getMappedName).join('; ');
            } else {
              klStatus = QIT._t('Chưa đo');
            }
          }
          wsSummary.addRow([idx + 1, item.groupName || 'Group #1', item.rawId, item.modelHint || '', item.serialOnly || item.cleanId, item.scanCount > 0 ? QIT._t('ĐÃ QUÉT') : QIT._t('CHƯA QUÉT'), item.scanCount || 0, item.firstScanTime || '', item.lastScanTime || '', klStatus, stName, klErrs]);
        });
        _context.n = 3;
        return workbook.xlsx.writeBuffer();
      case 3:
        buffer = _context.v;
        blob = new Blob([buffer], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        url = window.URL.createObjectURL(blob);
        a = document.createElement('a');
        a.href = url;
        a.download = "QIT_MultiGroup_Audit_Report_".concat(QIT.toLocalDateStr(new Date()), ".xlsx");
        a.click();
        window.URL.revokeObjectURL(url);
        QIT.showToast(QIT._t(' Đã xuất báo cáo Excel Đối Soát Đa Group thành công!'), 'success');
      case 4:
        return _context.a(2);
    }
  }, _callee);
}));
})(window.QIT);

(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
})(window.QIT);

(function (QIT) {
"use strict";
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
})(window.QIT);

(function (QIT) {
"use strict";
QIT.exportCpkExcel = function () {
  if (QIT.parametricAnalysisMap.size === 0) {
    QIT.showToast(QIT._t(' Không có thông số đo liên tục để xuất Cpk.'), 'warning');
    return;
  }
  var csv = "\uFEFF" + QIT._t('Thông Số Đo') + ',' + QIT._t('Điều Kiện Đo') + ',' + QIT._t('Đơn Vị') + ',' + QIT._t('LSL (Dưới)') + ',' + QIT._t('USL (Trên)') + ',' + QIT._t('Số Mẫu (N)') + ',' + QIT._t('Trung Bình (Mean)') + ',' + QIT._t('Độ Lệch Chuẩn (StdDev)') + ',Min,Max,Cp,Cpk,Cpl,Cpu,Ppk,' + QIT._t('Số Con Sát Giới Hạn (Near-Fail)') + ',' + QIT._t('Đánh Giá Năng Lực') + '\n';
  QIT.parametricAnalysisMap.forEach(function (m) {
    var rating = 'N/A';
    if (m.cpk !== null) {
      if (m.cpk >= QIT.CFG.CPK_EXCELLENT) rating = QIT._t('Xuất sắc (>=1.67)');else if (m.cpk >= QIT.CFG.CPK_CAPABLE) rating = QIT._t('Đạt năng lực (>=1.33)');else if (m.cpk >= QIT.CFG.CPK_MARGINAL) rating = QIT._t('Cận biên (1.00 - 1.33)');else rating = QIT._t('Không đạt (<1.00)');
    }
    csv += "\"".concat(m.name, "\",\"").concat(m.condition || 'Standard', "\",\"").concat(m.unit || '', "\",").concat(m.lsl !== null ? m.lsl : '—', ",").concat(m.usl !== null ? m.usl : '—', ",").concat(m.count, ",").concat(m.mean.toFixed(4), ",").concat(m.stdDev.toFixed(4), ",").concat(m.min.toFixed(4), ",").concat(m.max.toFixed(4), ",").concat(m.cp !== null ? m.cp.toFixed(3) : '—', ",").concat(m.cpk !== null ? m.cpk.toFixed(3) : '—', ",").concat(m.cpl !== null ? m.cpl.toFixed(3) : '—', ",").concat(m.cpu !== null ? m.cpu.toFixed(3) : '—', ",").concat(m.ppk !== null ? m.ppk.toFixed(3) : '—', ",").concat(m.nearFailList ? m.nearFailList.length : 0, ",\"").concat(rating, "\"\n");
  });
  QIT.downloadBlobFile(csv, "QIT_Cpk_Statistical_Report_".concat(QIT.toLocalDateStr(new Date()), ".csv"), 'text/csv;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất dữ liệu Cpk Excel (CSV) thành công!'), 'success');
};
})(window.QIT);
