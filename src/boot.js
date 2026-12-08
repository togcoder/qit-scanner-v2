/* boot.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
document.addEventListener('DOMContentLoaded', function () {
  QIT.initTheme();
  QIT.i18n.applyTranslations();
  QIT.initTactileAcousticRipple();

  // 1. Đăng ký sự kiện Kéo & Thả tệp và Thư mục tại Drop Zone
  var dropZone = document.getElementById('drop-zone');
  var fileInput = document.getElementById('file-input');
  var folderInput = document.getElementById('folder-input');
  if (dropZone && fileInput) {
    dropZone.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropZone.classList.add('drop-zone-active');
    });
    dropZone.addEventListener('dragleave', function () {
      dropZone.classList.remove('drop-zone-active');
    });
    dropZone.addEventListener('drop', /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
        var extractedFiles;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              e.preventDefault();
              dropZone.classList.remove('drop-zone-active');
              QIT.showToast(QIT._t(' Đang kiểm tra và trích xuất tệp...'), 'info');
              _context.n = 1;
              return QIT.extractFilesFromDataTransfer(e.dataTransfer);
            case 1:
              extractedFiles = _context.v;
              if (extractedFiles.length > 0) {
                QIT.handleSelectedFiles(extractedFiles, true);
              } else {
                QIT.showToast(QIT._t(' Không tìm thấy tệp nhật ký hợp lệ (.log, .txt, .csv)'), 'warning');
              }
            case 2:
              return _context.a(2);
          }
        }, _callee);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    fileInput.addEventListener('change', function (e) {
      if (e.target.files && e.target.files.length > 0) {
        var files = Array.from(e.target.files);
        e.target.value = '';
        var setupScr = document.getElementById('setup-screen');
        var isSetupVisible = setupScr && !setupScr.classList.contains('hidden');
        QIT.handleSelectedFiles(files, false, !isSetupVisible);
      }
    });
  }
  if (folderInput) {
    folderInput.addEventListener('change', function (e) {
      if (e.target.files && e.target.files.length > 0) {
        var files = Array.from(e.target.files);
        e.target.value = '';
        QIT.handleSelectedFiles(files, true, true);
      }
    });
  }

  // 2. Đăng ký sự kiện Quét mã vạch tại ô Scanner Input (Hỗ trợ phân loại Súng quét vs Gõ tay)
  var scanInput = document.getElementById('scanner-input');
  if (scanInput) {
    scanInput.addEventListener('keydown', QIT.onScanInputKeydown);
    scanInput.addEventListener('input', function (e) {
      return QIT.onScanInputEvent(e, scanInput, function (val) {
        QIT.handleScanBarcode(val);
      });
    });
  }
  var auditScanInput = document.getElementById('audit-scanner-input');
  if (auditScanInput) {
    auditScanInput.addEventListener('keydown', QIT.onAuditScanKeydown);
    auditScanInput.addEventListener('input', function (e) {
      return QIT.onScanInputEvent(e, auditScanInput, function (val) {
        QIT.handleAuditScan(val);
      });
    });
  }

  // 3. Global Keystroke Router & Focus Guard (Chống cướp focus và bắt phím thông minh)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      QIT.closeSettingsModal();
      QIT.closeDrilldownModal();
      QIT.closeRobotLifetimeModal();
      QIT.closeFastScanModal();
      QIT.closeNetworkShareGuideModal();
      return;
    }

    // Phím tắt Alt + E: Bật/tắt Ngăn Kéo Kỹ Sư (Engineering Drawer) trên Tab Đối Soát
    if (e.altKey && (e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
      if (typeof QIT.toggleAuditEngineeringDrawer === 'function') {
        QIT.toggleAuditEngineeringDrawer();
      }
      return;
    }
    if (QIT.isUserInteractingWithUI()) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    // Tự động chuyển ký tự in được (length === 1) vào ô quét của Tab đang kích hoạt
    if (e.key.length === 1) {
      var activeInput = QIT.currentTab === 'audit' ? document.getElementById('audit-scanner-input') : document.getElementById('scanner-input');
      if (activeInput && document.activeElement !== activeInput) {
        activeInput.focus();
      }
    }
  });

  // 5. Logo trigger mở bảng thống kê robot
  var logoMini = document.getElementById('mini-logo-trigger');
  if (logoMini) {
    logoMini.addEventListener('click', QIT.showRobotLifetimeStats);
  }
  if (typeof QIT.loadAuditStateFromStorage === 'function') QIT.loadAuditStateFromStorage();
  if (typeof QIT.updateStatusBar === 'function') QIT.updateStatusBar();
  console.log(' QIT Scanner v2 Pro System initialized successfully!');
});
})(window.QIT);
