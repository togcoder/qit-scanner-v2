/* tabs/audit-import.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
QIT.loadAuditTargetList = function () {
  var appendAsNewGroup = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var textarea = document.getElementById('audit-target-input');
  var nameInput = document.getElementById('audit-group-name-input');
  var noteInput = document.getElementById('audit-group-note-input');
  if (!textarea) return;
  var rawText = textarea.value.trim();
  if (!rawText) {
    QIT.showToast(QIT._t(' Vui lòng dán danh sách mã cần kiểm tra vào ô nhập liệu.'), 'warning');
    return;
  }
  var customGroupName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Group #".concat(String((appendAsNewGroup ? QIT.auditState.groups.length : 0) + 1).padStart(2, '0'));
  var customNote = noteInput && noteInput.value.trim() ? noteInput.value.trim() : '';
  var specs = QIT.parseRawTextIntoGroupSpecs(rawText, customGroupName);
  if (specs.length === 0) return;
  if (!appendAsNewGroup) {
    QIT.auditState.groups = [];
    QIT.auditState.scanLog = [];
    QIT.auditState.strangerList = [];
  }
  var addedItemsCount = 0;
  var lastCreatedGroupId = null;
  specs.forEach(function (sp) {
    var grp = QIT.createAuditGroupObject(sp.name, sp.items, customNote);
    QIT.auditState.groups.push(grp);
    addedItemsCount += grp.targetList.length;
    lastCreatedGroupId = grp.id;
  });
  if (QIT.auditState.groups.length === 1) {
    QIT.auditState.activeGroupId = QIT.auditState.groups[0].id;
  } else if (appendAsNewGroup && lastCreatedGroupId) {
    QIT.auditState.activeGroupId = lastCreatedGroupId;
  } else {
    QIT.auditState.activeGroupId = 'ALL';
  }
  if (nameInput) nameInput.value = '';
  if (noteInput) noteInput.value = '';
  QIT.syncAuditFlatState();
  QIT.renderAuditDashboard();
  QIT.showToast(QIT._t(' Đã nạp {0} mã mục tiêu vào {1} Group kiểm soát!', addedItemsCount, specs.length), 'success');
};
QIT.handleAuditFileUpload = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(fileInput) {
    var file, fileName, baseName, ext, structuredLines, arrayBuffer, workbook, text, textarea, nameInput, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          if (!(!fileInput || !fileInput.files || fileInput.files.length === 0)) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          file = fileInput.files[0];
          fileName = file.name;
          baseName = fileName.replace(/\.[^/.]+$/, '');
          ext = fileName.slice(fileName.lastIndexOf('.')).toLowerCase();
          _context.p = 2;
          QIT.showToast(QIT._t(' Đang nạp tệp danh sách: {0}...', fileName), 'info');
          structuredLines = [];
          if (!(ext === '.xlsx' || ext === '.xls')) {
            _context.n = 6;
            break;
          }
          if (!(typeof ExcelJS === 'undefined')) {
            _context.n = 3;
            break;
          }
          QIT.showToast(QIT._t(' Thư viện ExcelJS chưa tải xong. Vui lòng thử lại sau giây lát.'), 'warning');
          return _context.a(2);
        case 3:
          _context.n = 4;
          return file.arrayBuffer();
        case 4:
          arrayBuffer = _context.v;
          workbook = new ExcelJS.Workbook();
          _context.n = 5;
          return workbook.xlsx.load(arrayBuffer);
        case 5:
          workbook.worksheets.forEach(function (worksheet) {
            var sheetGroup = workbook.worksheets.length > 1 ? "".concat(baseName, " - ").concat(worksheet.name) : baseName;
            var sheetItems = [];
            worksheet.eachRow(function (row, rowNumber) {
              var vals = [];
              row.eachCell(function (cell) {
                if (cell.value != null) vals.push(String(cell.value).trim());
              });
              if (vals.length === 0) return;
              var firstLower = vals[0].toLowerCase();
              if (firstLower.includes('serial') || firstLower === 'stt' || firstLower === 'mã' || firstLower === 'group') return;
              if (vals.length >= 2 && !/^\d+$/.test(vals[0])) {
                // Cột 1 là Group, Cột 2 là Serial
                structuredLines.push("".concat(vals[0], "\t").concat(vals[1]));
              } else if (vals.length >= 2 && /^\d+$/.test(vals[0])) {
                // Cột 1 là STT, Cột 2 là Serial, Cột 3 (nếu có) là Group
                var grp = vals[2] || sheetGroup;
                structuredLines.push("".concat(grp, "\t").concat(vals[1]));
              } else if (vals[0].length >= 2) {
                sheetItems.push(vals[0]);
              }
            });
            if (sheetItems.length > 0) {
              structuredLines.push("# ".concat(sheetGroup));
              sheetItems.forEach(function (s) {
                return structuredLines.push(s);
              });
            }
          });
          _context.n = 8;
          break;
        case 6:
          _context.n = 7;
          return file.text();
        case 7:
          text = _context.v;
          structuredLines = text.split(/\r?\n/).map(function (l) {
            return l.trim();
          }).filter(Boolean);
        case 8:
          if (!(structuredLines.length === 0)) {
            _context.n = 9;
            break;
          }
          QIT.showToast(QIT._t(' Không tìm thấy mã hợp lệ trong tệp đã chọn.'), 'warning');
          return _context.a(2);
        case 9:
          textarea = document.getElementById('audit-target-input');
          if (textarea) {
            textarea.value = structuredLines.join('\n');
          }
          nameInput = document.getElementById('audit-group-name-input');
          if (nameInput && !nameInput.value.trim()) {
            nameInput.value = baseName;
          }
          QIT.loadAuditTargetList(QIT.auditState.groups.length > 0);
          _context.n = 11;
          break;
        case 10:
          _context.p = 10;
          _t = _context.v;
          console.error('Lỗi khi nạp tệp danh sách:', _t);
          QIT.showToast(QIT._t(' Lỗi khi đọc tệp: {0}', _t.message), 'error');
        case 11:
          _context.p = 11;
          fileInput.value = '';
          return _context.f(11);
        case 12:
          return _context.a(2);
      }
    }, _callee, null, [[2, 10, 11, 12]]);
  }));
  return function (_x) {
    return _ref.apply(this, arguments);
  };
}();
QIT.loadDemoMultiGroupAudit = function () {
  var silent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var demoText = [QIT._t('# Kiện #01 · Pallet A (Chuyền SAS208-01)'), 'P2001315-10-B_SIEV261531B1001', 'P2001315-10-B_SIEV261531B1002', 'P2001315-10-B_SIEV261531B1003', 'P2001315-10-B_SIEV261531B1004', 'P2001315-10-B_SIEV261531B1005', 'P2001315-10-B_SIEV261531B1006', QIT._t('# Kiện #02 · Pallet B (Chuyền SAS208-02)'), 'P2001315-10-B_SIEV261531B1007', 'P2001315-10-B_SIEV261531B1008', 'P2001315-10-B_SIEV261531B1009', 'P2001315-10-B_SIEV261531B1010', 'P2001315-10-B_SIEV261531B1011', 'P2001315-10-B_SIEV261531B1012', QIT._t('# Kiện #03 · Lô Loa Woofer (Chuyền SFS203-01)'), '655983-WOOFER_WFR261016C2001', '655983-WOOFER_WFR261016C2002', '655983-WOOFER_WFR261016C2003', '655983-WOOFER_WFR261016C2004', '655983-WOOFER_WFR261016C2005'].join('\n');
  var textarea = document.getElementById('audit-target-input');
  if (textarea) textarea.value = demoText;
  var specs = QIT.parseRawTextIntoGroupSpecs(demoText, 'Kiện #01');
  QIT.auditState.groups = specs.map(function (sp, i) {
    return QIT.createAuditGroupObject(sp.name, sp.items, QIT._t('Lô xuất kho #0{0}', i + 1));
  });
  QIT.auditState.activeGroupId = 'ALL';
  QIT.auditState.scanLog = [];
  QIT.auditState.strangerList = [];

  // Đánh dấu mẫu một vài mã đã quét ở Kiện #01 để người dùng thấy trực quan ngay
  if (QIT.auditState.groups[0] && QIT.auditState.groups[0].targetList.length >= 3) {
    var nowStr = new Date().toLocaleTimeString('vi-VN', {
      hour12: false
    });
    QIT.auditState.groups[0].targetList[0].scanCount = 1;
    QIT.auditState.groups[0].targetList[0].firstScanTime = nowStr;
    QIT.auditState.groups[0].targetList[0].lastScanTime = nowStr;
    QIT.auditState.groups[0].targetList[1].scanCount = 1;
    QIT.auditState.groups[0].targetList[1].firstScanTime = nowStr;
    QIT.auditState.groups[0].targetList[1].lastScanTime = nowStr;
  }
  QIT.syncAuditFlatState();
  QIT.renderAuditDashboard();
  if (!silent) {
    QIT.showToast(QIT._t(' Đã khởi tạo 3 Group Kiểm Soát Kiện Hàng Mẫu!'), 'success');
  }
};
})(window.QIT);
