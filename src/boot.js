(function (QIT) {
"use strict";
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _asyncIterator(r) { var t, n, o, e = 2; for ("undefined" != typeof Symbol && (n = Symbol.asyncIterator, o = Symbol.iterator); e--;) { if (n && null != (t = r[n])) return t.call(r); if (o && null != (t = r[o])) return new AsyncFromSyncIterator(t.call(r)); n = "@@asyncIterator", o = "@@iterator"; } throw new TypeError("Object is not async iterable"); }
function AsyncFromSyncIterator(r) { function AsyncFromSyncIteratorContinuation(r, t) { if (Object(r) !== r) return Promise.reject(new TypeError(r + " is not an object.")); var n, o = r.done, e = r.value; try { n = Promise.resolve(e); } catch (r) { if (t && !o) try { closeSyncIterator(t); } catch (r) {} return Promise.reject(r); } return n.then(function (r) { return { value: r, done: o }; }, t && !o ? function (r) { try { closeSyncIterator(t); } catch (r) {} throw r; } : void 0); } function closeSyncIterator(r) { var t = r.return; null != t && t.call(r); } return AsyncFromSyncIterator = function AsyncFromSyncIterator(r) { this.s = r, this.n = r.next; }, AsyncFromSyncIterator.prototype = { s: null, n: null, next: function next() { return AsyncFromSyncIteratorContinuation(this.n.apply(this.s, arguments), this.s); }, return: function _return(r) { var t = this.s.return; return void 0 === t ? Promise.resolve({ value: r, done: !0 }) : AsyncFromSyncIteratorContinuation(t.apply(this.s, arguments)); }, throw: function _throw() { var r = this.s, t = r.throw; return void 0 === t ? new Promise(function (t, n) { closeSyncIterator(r), n(new TypeError("The iterator does not provide a 'throw' method")); }) : AsyncFromSyncIteratorContinuation(t.apply(r, arguments), r); } }, new AsyncFromSyncIterator(r); }
/* ════════════ KHỞI ĐỘNG HỆ THỐNG & ĐĂNG KÝ SỰ KIỆN (BOOTSTRAP) V2 ════════════ */
QIT.isFastScanRunning = false;
QIT.isFastScanAborted = false;
QIT.currentFastScanFoundFiles = [];
/**
 * Bộ bảo vệ vùng nhập liệu (Focus Guard)
 * Ngăn chặn việc cướp con trỏ khi người dùng đang thao tác trên các form/bảng/tìm kiếm
 */
QIT.isUserInteractingWithUI = function () {
  var el = document.activeElement;
  if (el) {
    if (el.id === 'scanner-input' || el.id === 'audit-scanner-input') return false;
    var tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) {
      return true; // Đang gõ ở ô Tên Group, Ghi chú, Tìm kiếm, Batch Size... -> CẤM cướp focus!
    }
  }
  // Nếu người dùng đang bôi đen văn bản trong bảng để copy -> CẤM cướp focus!
  var sel = typeof window !== 'undefined' && window.getSelection ? window.getSelection().toString() : '';
  if (sel && sel.length > 0) return true;
  // Nếu đang mở Modal cấu hình hoặc Dialog -> CẤM cướp focus!
  if (typeof document !== 'undefined') {
    var openModal = document.querySelector('.modal:not(.hidden), .modal-backdrop:not(.hidden)');
    if (openModal) return true;
  }
  return false;
};
/**
 * Bộ đo vận tốc phím & Phân loại: Súng Quét (Scanner Burst / Paste) vs Gõ Tay (Manual Typing)
 */
QIT.scanInputState = {
  lastKeyTime: 0,
  fastStreakCount: 0,
  autoSubmitTimer: null
};
QIT.onScanInputEvent = function (e, inputEl, submitCallback) {
  var now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
  var delta = now - QIT.scanInputState.lastKeyTime;
  QIT.scanInputState.lastKeyTime = now;
  if (delta < 45) {
    QIT.scanInputState.fastStreakCount++;
  } else if (delta > 150) {
    // Khoảng nghỉ dài -> reset chuỗi gõ nhanh
    QIT.scanInputState.fastStreakCount = 0;
  }
  clearTimeout(QIT.scanInputState.autoSubmitTimer);
  var val = inputEl.value.trim();
  var minLen = QIT.CFG && QIT.CFG.MIN_SCAN_LEN ? QIT.CFG.MIN_SCAN_LEN : 4;

  // CHỈ TỰ ĐỘNG SUBMIT KHÔNG CẦN ENTER KHI PHÁT HIỆN LUỒNG QUÉT TỐC ĐỘ CAO
  // (Súng barcode không cấu hình Enter, hoặc dán Paste, hoặc chuỗi >= 4 ký tự bắn vào < 45ms/ký tự)
  var isPasteOrScannerBurst = e && e.inputType === 'insertFromPaste' || QIT.scanInputState.fastStreakCount >= 3;
  if (isPasteOrScannerBurst && val.length >= minLen) {
    QIT.scanInputState.autoSubmitTimer = setTimeout(function () {
      var finalVal = inputEl.value.trim();
      if (finalVal.length >= minLen) {
        if (typeof submitCallback === 'function') {
          submitCallback(finalVal);
        }
        inputEl.value = '';
        QIT.scanInputState.fastStreakCount = 0;
      }
    }, 110); // Chốt mã ngay sau 110ms kể từ ký tự cuối cùng của súng quét
  }
};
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

/**
 * Tiện ích nhường CPU cho giao diện trình duyệt (Tránh đơ khi duyệt triệu file)
 */
QIT.yieldToUI = function () {
  return new Promise(function (resolve) {
    return setTimeout(resolve, 0);
  });
};
/**
 * Kiểm tra siêu tốc phần mở rộng tệp:
 * Loại bỏ ngay lập tức 99.99% tệp nhị phân Klippel (.kdbx, .wav, .mdat, .bin) hàng trăm GB
 */
QIT.isNonLogBinaryFile = function (name) {
  var dotIdx = name.lastIndexOf('.');
  if (dotIdx === -1) return true;
  var ext = name.substring(dotIdx).toLowerCase();
  if (ext === '.kdbx' || ext === '.kdb' || ext === '.wav' || ext === '.mdat' || ext === '.bin' || ext === '.raw' || ext === '.bak' || ext === '.tmp' || ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.zip' || ext === '.7z' || ext === '.rar' || ext === '.pdf' || ext === '.exe' || ext === '.dll' || ext === '.dat' || ext === '.mat') {
    return true;
  }
  return ext !== '.log' && ext !== '.txt' && ext !== '.csv';
};
/**
 * Kiểm tra các thư mục rác / dung lượng lớn cần bỏ qua đệ quy
 */
QIT.isIgnoredDirectory = function (dirName) {
  var lower = dirName.toLowerCase();
  return lower === 'waveforms' || lower === 'rawdata' || lower === 'audio' || lower === 'snapshots' || lower === 'attachments' || lower === 'kdbx_backup' || lower === 'temp' || lower === 'tmp' || lower === 'node_modules' || lower === '.git' || lower === '$recycle.bin' || lower === 'system volume information' || lower === 'backup' || lower === 'backups';
};
/**
 * Trích xuất toàn bộ tệp đệ quy từ DataTransfer với cơ chế lọc sớm và nhường CPU
 */
QIT.extractFilesFromDataTransfer = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(dataTransfer) {
    var files, items, queue, i, item, entry, f, processedCount, _loop, arr;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          files = [];
          items = dataTransfer.items;
          if (!(items && items.length > 0)) {
            _context4.n = 5;
            break;
          }
          queue = [];
          for (i = 0; i < items.length; i++) {
            item = items[i];
            if (item.webkitGetAsEntry) {
              entry = item.webkitGetAsEntry();
              if (entry) queue.push({
                entry: entry,
                depth: 0
              });
            } else if (item.kind === 'file') {
              f = item.getAsFile();
              if (f && !QIT.isNonLogBinaryFile(f.name)) files.push(f);
            }
          }
          processedCount = 0;
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var _queue$shift, entry, depth, _f, reader, entries, readBatch, batch, _i, _entries, child;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  _queue$shift = queue.shift(), entry = _queue$shift.entry, depth = _queue$shift.depth;
                  processedCount++;
                  if (!(processedCount % 100 === 0)) {
                    _context3.n = 1;
                    break;
                  }
                  _context3.n = 1;
                  return QIT.yieldToUI();
                case 1:
                  if (!entry.isFile) {
                    _context3.n = 4;
                    break;
                  }
                  if (QIT.isNonLogBinaryFile(entry.name)) {
                    _context3.n = 3;
                    break;
                  }
                  if (!(!QIT.CFG.AUTO_FILTER_SUMMARY_ONLY || entry.name.toLowerCase().includes('summary'))) {
                    _context3.n = 3;
                    break;
                  }
                  _context3.n = 2;
                  return new Promise(function (resolve) {
                    return entry.file(resolve, function () {
                      return resolve(null);
                    });
                  });
                case 2:
                  _f = _context3.v;
                  if (_f) files.push(_f);
                case 3:
                  _context3.n = 10;
                  break;
                case 4:
                  if (!(entry.isDirectory && depth < (QIT.CFG.SCAN_MAX_DEPTH || 6))) {
                    _context3.n = 10;
                    break;
                  }
                  if (!QIT.isIgnoredDirectory(entry.name)) {
                    _context3.n = 5;
                    break;
                  }
                  return _context3.a(2, 1);
                case 5:
                  reader = entry.createReader();
                  entries = [];
                  readBatch = /*#__PURE__*/function () {
                    var _readBatch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                      return _regenerator().w(function (_context2) {
                        while (1) switch (_context2.n) {
                          case 0:
                            return _context2.a(2, new Promise(function (resolve) {
                              return reader.readEntries(resolve, function () {
                                return resolve([]);
                              });
                            }));
                        }
                      }, _callee2);
                    }));
                    function readBatch() {
                      return _readBatch.apply(this, arguments);
                    }
                    return readBatch;
                  }();
                  _context3.n = 6;
                  return readBatch();
                case 6:
                  batch = _context3.v;
                case 7:
                  if (!(batch && batch.length > 0)) {
                    _context3.n = 9;
                    break;
                  }
                  entries.push.apply(entries, _toConsumableArray(batch));
                  _context3.n = 8;
                  return readBatch();
                case 8:
                  batch = _context3.v;
                  _context3.n = 7;
                  break;
                case 9:
                  for (_i = 0, _entries = entries; _i < _entries.length; _i++) {
                    child = _entries[_i];
                    queue.push({
                      entry: child,
                      depth: depth + 1
                    });
                  }
                case 10:
                  return _context3.a(2);
              }
            }, _loop);
          });
        case 1:
          if (!(queue.length > 0)) {
            _context4.n = 4;
            break;
          }
          return _context4.d(_regeneratorValues(_loop()), 2);
        case 2:
          if (!_context4.v) {
            _context4.n = 3;
            break;
          }
          return _context4.a(3, 1);
        case 3:
          _context4.n = 1;
          break;
        case 4:
          _context4.n = 6;
          break;
        case 5:
          if (dataTransfer.files && dataTransfer.files.length > 0) {
            arr = Array.from(dataTransfer.files).filter(function (f) {
              return !QIT.isNonLogBinaryFile(f.name);
            });
            files.push.apply(files, _toConsumableArray(arr));
          }
        case 6:
          return _context4.a(2, files);
      }
    }, _callee3);
  }));
  return function (_x2) {
    return _ref2.apply(this, arguments);
  };
}();
/**
 *  BỘ TÌM KIẾM NHANH FILE SUMMARY DÙNG FILE SYSTEM ACCESS API (CHROME / EDGE)
 * Quét luồng trực tiếp (Streaming Traversal), loại bỏ file .kdbx ngay lập tức.
 */
QIT.startFastDirectoryScan = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
  var folderInput, dirHandle, stats, _files, _t;
  return _regenerator().w(function (_context5) {
    while (1) switch (_context5.p = _context5.n) {
      case 0:
        if (window.showDirectoryPicker) {
          _context5.n = 1;
          break;
        }
        folderInput = document.getElementById('folder-input');
        if (folderInput) folderInput.click();
        return _context5.a(2);
      case 1:
        _context5.p = 1;
        _context5.n = 2;
        return window.showDirectoryPicker({
          mode: 'read'
        });
      case 2:
        dirHandle = _context5.v;
        if (dirHandle) {
          _context5.n = 3;
          break;
        }
        return _context5.a(2);
      case 3:
        QIT.openFastScanModal(dirHandle.name);
        QIT.isFastScanRunning = true;
        QIT.isFastScanAborted = false;
        QIT.currentFastScanFoundFiles = [];
        stats = {
          dirsScanned: 0,
          filesInspected: 0,
          summaryFound: 0
        };
        _context5.n = 4;
        return QIT.traverseDirectoryHandle(dirHandle, 0, stats);
      case 4:
        QIT.isFastScanRunning = false;
        QIT.updateFastScanUI(stats, true);
        QIT.closeFastScanModal();
        if (QIT.currentFastScanFoundFiles.length > 0) {
          _files = Array.from(QIT.currentFastScanFoundFiles);
          QIT.currentFastScanFoundFiles = [];
          QIT.handleSelectedFiles(_files, true, true);
        } else {
          QIT.showToast(QIT._t(' Đã quét xong nhưng không tìm thấy tệp chứa chữ "Summary".'), 'info');
        }
        _context5.n = 6;
        break;
      case 5:
        _context5.p = 5;
        _t = _context5.v;
        if (_t.name !== 'AbortError') {
          console.error('Fast directory scan error:', _t);
          QIT.showToast(QIT._t(' Không thể truy cập thư mục: {0}', _t.message), 'warning');
        }
        QIT.closeFastScanModal();
      case 6:
        return _context5.a(2);
    }
  }, _callee4, null, [[1, 5]]);
}));
/**
 * Hàm duyệt đệ quy DirectoryHandle hiệu năng cao
 */
QIT.traverseDirectoryHandle = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(dirHandle, depth, stats) {
    var _iteratorAbruptCompletion, _didIteratorError, _iteratorError, _iterator, _step, _step$value, name, handle, fileObj, _t2, _t3, _t4;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          if (!QIT.isFastScanAborted) {
            _context6.n = 1;
            break;
          }
          return _context6.a(2);
        case 1:
          if (!(depth > (QIT.CFG.SCAN_MAX_DEPTH || 6))) {
            _context6.n = 2;
            break;
          }
          return _context6.a(2);
        case 2:
          stats.dirsScanned++;
          _context6.p = 3;
          _iteratorAbruptCompletion = false;
          _didIteratorError = false;
          _context6.p = 4;
          _iterator = _asyncIterator(dirHandle.entries());
        case 5:
          _context6.n = 6;
          return _iterator.next();
        case 6:
          if (!(_iteratorAbruptCompletion = !(_step = _context6.v).done)) {
            _context6.n = 18;
            break;
          }
          _step$value = _slicedToArray(_step.value, 2), name = _step$value[0], handle = _step$value[1];
          if (!QIT.isFastScanAborted) {
            _context6.n = 7;
            break;
          }
          return _context6.a(3, 18);
        case 7:
          if (!(handle.kind === 'file')) {
            _context6.n = 15;
            break;
          }
          stats.filesInspected++;

          // 1. LOẠI BỎ SIÊU TỐC TỆP .KDBX / NHỊ PHÂN TRĂM GB
          if (!QIT.isNonLogBinaryFile(name)) {
            _context6.n = 9;
            break;
          }
          if (!(stats.filesInspected % 300 === 0)) {
            _context6.n = 8;
            break;
          }
          QIT.updateFastScanUI(stats, false);
          _context6.n = 8;
          return QIT.yieldToUI();
        case 8:
          return _context6.a(3, 17);
        case 9:
          if (!(QIT.CFG.AUTO_FILTER_SUMMARY_ONLY && !name.toLowerCase().includes('summary'))) {
            _context6.n = 10;
            break;
          }
          return _context6.a(3, 17);
        case 10:
          _context6.p = 10;
          _context6.n = 11;
          return handle.getFile();
        case 11:
          fileObj = _context6.v;
          if (fileObj) {
            QIT.currentFastScanFoundFiles.push(fileObj);
            stats.summaryFound++;
            QIT.addFastScanFoundItem(fileObj);
          }
          _context6.n = 13;
          break;
        case 12:
          _context6.p = 12;
          _t2 = _context6.v;
        case 13:
          if (!(stats.filesInspected % 100 === 0)) {
            _context6.n = 14;
            break;
          }
          QIT.updateFastScanUI(stats, false);
          _context6.n = 14;
          return QIT.yieldToUI();
        case 14:
          _context6.n = 17;
          break;
        case 15:
          if (!(handle.kind === 'directory')) {
            _context6.n = 17;
            break;
          }
          if (!QIT.isIgnoredDirectory(name)) {
            _context6.n = 16;
            break;
          }
          return _context6.a(3, 17);
        case 16:
          _context6.n = 17;
          return QIT.traverseDirectoryHandle(handle, depth + 1, stats);
        case 17:
          _iteratorAbruptCompletion = false;
          _context6.n = 5;
          break;
        case 18:
          _context6.n = 20;
          break;
        case 19:
          _context6.p = 19;
          _t3 = _context6.v;
          _didIteratorError = true;
          _iteratorError = _t3;
        case 20:
          _context6.p = 20;
          _context6.p = 21;
          if (!(_iteratorAbruptCompletion && _iterator.return != null)) {
            _context6.n = 22;
            break;
          }
          _context6.n = 22;
          return _iterator.return();
        case 22:
          _context6.p = 22;
          if (!_didIteratorError) {
            _context6.n = 23;
            break;
          }
          throw _iteratorError;
        case 23:
          return _context6.f(22);
        case 24:
          return _context6.f(20);
        case 25:
          _context6.n = 27;
          break;
        case 26:
          _context6.p = 26;
          _t4 = _context6.v;
          console.warn('Lỗi đọc thư mục con:', _t4);
        case 27:
          return _context6.a(2);
      }
    }, _callee5, null, [[21,, 22, 24], [10, 12], [4, 19, 20, 25], [3, 26]]);
  }));
  return function (_x3, _x4, _x5) {
    return _ref4.apply(this, arguments);
  };
}();
/* ════════════ MODAL & GIAO DIỆN TÌM KIẾM NHANH (FAST SCAN HUD VỚI LOGO QIT) ════════════ */
QIT.openFastScanModal = function (folderName) {
  var modal = document.getElementById('fast-scan-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'fast-scan-modal';
    modal.className = 'modal';
    document.body.appendChild(modal);
  }
  modal.innerHTML = "\n        <div class=\"modal-card\" style=\"max-width:640px; border-color:var(--accent-blue); box-shadow:0 20px 60px rgba(0,242,254,0.25);\">\n            <div class=\"modal-header\" style=\"border-bottom:1px solid var(--border-color); padding-bottom:12px;\">\n                <div style=\"display:flex; align-items:center; gap:14px;\">\n                    <!-- Logo QIT Ho\u1EA1t H\u1ECDa \u0110ang Qu\xE9t / Ph\xE2n T\xEDch -->\n                    <div style=\"width:42px; height:42px; flex-shrink:0;\">\n                        <svg class=\"qit-logo-analyzing\" viewBox=\"50 50 200 200\" style=\"width:100%; height:100%;\">\n                            <defs>\n                                <linearGradient id=\"qScanG\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n                                    <stop offset=\"0%\" stop-color=\"#4089C1\"/>\n                                    <stop offset=\"100%\" stop-color=\"#0062AC\"/>\n                                </linearGradient>\n                            </defs>\n                            <line x1=\"175\" y1=\"175\" x2=\"230\" y2=\"230\" stroke=\"url(#qScanG)\" stroke-width=\"26\" stroke-linecap=\"round\"/>\n                            <circle cx=\"140\" cy=\"140\" r=\"65\" fill=\"none\" stroke=\"url(#qScanG)\" stroke-width=\"18\"/>\n                            <g>\n                                <rect x=\"90\" y=\"145\" width=\"14\" height=\"40\" fill=\"#0ea5e9\" class=\"qit-bar-bounce-1\"/>\n                                <rect x=\"118\" y=\"160\" width=\"14\" height=\"25\" fill=\"#8b5cf6\" class=\"qit-bar-bounce-2\"/>\n                                <rect x=\"146\" y=\"125\" width=\"14\" height=\"60\" fill=\"#06b6d4\" class=\"qit-bar-bounce-3\"/>\n                                <rect x=\"174\" y=\"135\" width=\"14\" height=\"50\" fill=\"#a855f7\" class=\"qit-bar-bounce-4\"/>\n                            </g>\n                            <polyline points=\"97,125 125,140 153,105 181,115\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n                            <circle cx=\"97\" cy=\"125\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\" class=\"qit-node-pulse\"/>\n                            <circle cx=\"125\" cy=\"140\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\" class=\"qit-node-pulse\"/>\n                            <circle cx=\"153\" cy=\"105\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\" class=\"qit-node-pulse\"/>\n                            <circle cx=\"181\" cy=\"115\" r=\"5\" fill=\"#0b0f19\" stroke=\"#4089C1\" stroke-width=\"3\" class=\"qit-node-pulse\"/>\n                        </svg>\n                    </div>\n                    <div>\n                        <h3 style=\"font-size:16px; font-weight:800; margin:0; color:var(--text-main);\">".concat(QIT._t('ĐANG QUÉT TÌM TỆP SUMMARY...'), "</h3>\n                        <div style=\"font-size:11px; color:var(--text-muted); font-family:var(--font-mono); margin-top:2px;\">\n                            ").concat(QIT._t('Thư mục:'), " <strong style=\"color:var(--accent-blue);\">").concat(QIT.escapeHtml(folderName), "</strong>\n                        </div>\n                    </div>\n                </div>\n                <button class=\"btn-icon\" data-qit-click=\"a175\" title=\"").concat(QIT._t('Đóng'), "\">\u2715</button>\n            </div>\n\n            <div class=\"modal-body\" style=\"padding:16px; display:flex; flex-direction:column; gap:14px;\">\n                <!-- 3 Th\u1EBB \u0110\u1EBFm Th\u1EDDi Gian Th\u1EF1c -->\n                <div style=\"display:grid; grid-template-columns: repeat(3, 1fr); gap:10px;\">\n                    <div style=\"background:var(--bg-surface-elevated); border:1px solid var(--border-color); border-radius:8px; padding:10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted); text-transform:uppercase;\">").concat(QIT._t('Thư Mục Đã Quét'), "</div>\n                        <div id=\"fs-dirs-count\" style=\"font-size:18px; font-weight:800; font-family:var(--font-mono); color:var(--accent-blue); margin-top:4px;\">0</div>\n                    </div>\n                    <div style=\"background:var(--bg-surface-elevated); border:1px solid var(--border-color); border-radius:8px; padding:10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:var(--text-muted); text-transform:uppercase;\">").concat(QIT._t('Tệp Đã Lọc Bỏ'), "</div>\n                        <div id=\"fs-files-count\" style=\"font-size:18px; font-weight:800; font-family:var(--font-mono); color:var(--text-main); margin-top:4px;\">0</div>\n                    </div>\n                    <div style=\"background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); border-radius:8px; padding:10px; text-align:center;\">\n                        <div style=\"font-size:10px; font-weight:800; color:#34d399; text-transform:uppercase;\">").concat(QIT._t('File Summary Tìm Thấy'), "</div>\n                        <div id=\"fs-summary-count\" style=\"font-size:18px; font-weight:900; font-family:var(--font-mono); color:#10b981; margin-top:4px;\">0</div>\n                    </div>\n                </div>\n\n                <!-- Danh s\xE1ch file t\xECm th\u1EA5y tr\u1EF1c ti\u1EBFp -->\n                <div>\n                    <div style=\"font-size:11px; font-weight:800; color:var(--text-muted); margin-bottom:6px; display:flex; justify-content:space-between;\">\n                        <span>").concat(QIT._t(' TỆP SUMMARY TÌM THẤY TRỰC TIẾP:'), "</span>\n                        <span id=\"fs-status-text\" style=\"color:var(--accent-blue); font-weight:700;\">").concat(QIT._t('Đang duyệt luồng...'), "</span>\n                    </div>\n                    <div id=\"fs-found-list\" style=\"background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px; max-height:160px; overflow-y:auto; padding:6px 10px; font-family:var(--font-mono); font-size:11.5px; display:flex; flex-direction:column; gap:4px;\">\n                        <div style=\"color:var(--text-muted); text-align:center; padding:20px;\">").concat(QIT._t('Đang quét qua các thư mục con...'), "</div>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"modal-footer\" style=\"display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-top:1px solid var(--border-color);\">\n                <button class=\"btn btn-secondary btn-sm\" data-qit-click=\"a175\">").concat(QIT._t('✕ Hủy Bỏ'), "</button>\n                <button id=\"fs-btn-done\" class=\"btn btn-primary btn-sm\" data-qit-click=\"a176\">\n                     ").concat(QIT._t('Dừng & Nạp Ngay'), " (<span id=\"fs-done-count\">0</span> ").concat(QIT._t('Tệp'), ")\n                </button>\n            </div>\n        </div>\n    ");
  modal.classList.remove('hidden');
};
QIT.updateFastScanUI = function (stats, isComplete) {
  var dEl = document.getElementById('fs-dirs-count');
  var fEl = document.getElementById('fs-files-count');
  var sEl = document.getElementById('fs-summary-count');
  var doneCountEl = document.getElementById('fs-done-count');
  var statusEl = document.getElementById('fs-status-text');
  if (dEl) dEl.innerText = stats.dirsScanned.toLocaleString();
  if (fEl) fEl.innerText = stats.filesInspected.toLocaleString();
  if (sEl) sEl.innerText = stats.summaryFound.toLocaleString();
  if (doneCountEl) doneCountEl.innerText = stats.summaryFound;
  if (statusEl && isComplete) {
    statusEl.innerHTML = '<span style="color:#10b981;">✓ ' + QIT._t('Hoàn tất') + '</span>';
  }
};
QIT.addFastScanFoundItem = function (fileObj) {
  var list = document.getElementById('fs-found-list');
  if (!list) return;
  if (QIT.currentFastScanFoundFiles.length === 1) {
    list.innerHTML = '';
  }
  var item = document.createElement('div');
  item.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding:3px 0; border-bottom:1px solid rgba(255,255,255,0.04);';
  item.innerHTML = "\n        <span style=\"color:var(--accent-blue); font-weight:700;\"> ".concat(QIT.escapeHtml(fileObj.name), "</span>\n        <span style=\"color:var(--text-muted); font-size:10.5px;\">").concat(QIT.formatBytes(fileObj.size), "</span>\n    ");
  list.appendChild(item);
  list.scrollTop = list.scrollHeight;
};
QIT.abortFastScan = function () {
  var cancelAll = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  QIT.isFastScanAborted = true;
  QIT.isFastScanRunning = false;
  QIT.closeFastScanModal();
  if (cancelAll) {
    QIT.showToast(QIT._t('Đã hủy quá trình quét thư mục.'), 'info');
  }
};
QIT.finishFastScanImmediately = function () {
  QIT.isFastScanAborted = true;
  QIT.isFastScanRunning = false;
  QIT.closeFastScanModal();
  if (QIT.currentFastScanFoundFiles.length > 0) {
    var _files2 = Array.from(QIT.currentFastScanFoundFiles);
    QIT.currentFastScanFoundFiles = [];
    QIT.handleSelectedFiles(_files2, true, true);
  } else {
    QIT.showToast(QIT._t(' Chưa tìm thấy tệp Summary nào để nạp.'), 'warning');
  }
};
QIT.closeFastScanModal = function () {
  var modal = document.getElementById('fast-scan-modal');
  if (modal) modal.classList.add('hidden');
};
/* ════════════ HƯỚNG DẪN QUÉT SIÊU TỐC TRÊN Ổ MẠNG DOANH NGHIỆP ════════════ */
QIT.openNetworkShareGuideModal = function () {
  var modal = document.getElementById('network-guide-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'network-guide-modal';
    modal.className = 'modal';
    document.body.appendChild(modal);
  }
  modal.innerHTML = "\n        <div class=\"modal-card\" style=\"max-width:680px;\">\n            <div class=\"modal-header\">\n                <div style=\"display:flex; align-items:center; gap:12px;\">\n                    <div style=\"width:34px; height:34px; border-radius:9px; background:linear-gradient(135deg,var(--foster-blue-75),var(--foster-blue)); display:grid; place-items:center; font-size:16px;\"></div>\n                    <div>\n                        <h3 style=\"font-size:16px; font-weight:800; margin:0;\">".concat(QIT._t('MẸO TÌM FILE SUMMARY SIÊU TỐC TRÊN Ổ MẠNG (MILLION FILES)'), "</h3>\n                        <div style=\"font-size:10.5px; color:var(--text-muted); font-family:var(--font-mono);\">HIGH-SCALE NETWORK SHARED DRIVE SCANNING</div>\n                    </div>\n                </div>\n                <button class=\"btn-icon\" data-qit-click=\"a177\" title=\"").concat(QIT._t('Đóng'), "\">\u2715</button>\n            </div>\n\n            <div class=\"modal-body\" style=\"padding:18px; display:flex; flex-direction:column; gap:16px; font-size:13px; line-height:1.6;\">\n                <div style=\"background:rgba(0,98,172,0.1); border:1px solid rgba(0,98,172,0.28); border-radius:10px; padding:12px 14px;\">\n                    <strong style=\"color:var(--accent-blue);\"> ").concat(QIT._t('Tại sao quét ổ mạng qua trình duyệt có thể chậm?'), "</strong>\n                    <div style=\"color:var(--text-sub); font-size:12px; margin-top:4px;\">\n                        ").concat(QIT._t('Khi thư mục mạng chứa hàng trăm ngàn đến hàng triệu file con (đặc biệt là file sóng .wav, file dữ liệu thô), giao thức SMB qua mạng LAN tạo độ trễ kết nối cho từng file. Dưới đây là 3 cách tối ưu nhất:'), "\n                    </div>\n                </div>\n\n                <!-- C\xE1ch 1: N\xFAt Qu\xE9t Nhanh Tr\u1EF1c Ti\u1EBFp -->\n                <div>\n                    <h4 style=\"font-size:13px; font-weight:800; color:var(--text-main); margin-bottom:4px;\">\n                         ").concat(QIT._t('Cách 1: Sử dụng nút " Quét Nhanh File System" trực tiếp trên Web'), "\n                    </h4>\n                    <p style=\"color:var(--text-sub); font-size:12px; margin:0;\">\n                        ").concat(QIT._t('Bấm nút " Quét Nhanh Thư Mục / Ổ Mạng" tại màn hình nạp tệp. Trình duyệt sẽ dùng API Streaming bỏ qua 100% file không phải Summary, không tốn RAM và cho phép bấm [ Dừng & Nạp Ngay] bất kỳ lúc nào.'), "\n                    </p>\n                </div>\n\n                <!-- C\xE1ch 2: T\xECm b\u1EB1ng Windows Explorer -->\n                <div>\n                    <h4 style=\"font-size:13px; font-weight:800; color:#34d399; margin-bottom:4px;\">\n                         ").concat(QIT._t('Cách 2: Tìm bằng Windows Explorer rồi kéo thả (Khuyên Dùng - 3 giây)'), "\n                    </h4>\n                    <ol style=\"color:var(--text-sub); font-size:12px; padding-left:20px; margin:4px 0 0 0;\">\n                        <li>").concat(QIT._t('Mở thư mục ổ mạng trên máy tính (ví dụ: ổ Z:\\Klippel_Logs).'), "</li>\n                        <li>").concat(QIT._t('Gõ *summary*.log hoặc *summary* vào ô tìm kiếm góc trên bên phải Windows Explorer và bấm Enter.'), "</li>\n                        <li>").concat(QIT._t('Bấm {0} chọn toàn bộ các file kết quả {1} Kéo thả thẳng vào giao diện QIT Scanner.', '<code>Ctrl + A</code>', '→'), "</li>\n                    </ol>\n                </div>\n\n                <!-- C\xE1ch 3: L\u1EC7nh PowerShell 1 D\xF2ng -->\n                <div>\n                    <h4 style=\"font-size:13px; font-weight:800; color:#a855f7; margin-bottom:6px;\">\n                         ").concat(QIT._t('Cách 3: Lệnh PowerShell tự động lọc gom file ra thư mục riêng'), "\n                    </h4>\n                    <div style=\"position:relative; background:#0b0f19; border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:10px 12px; font-family:var(--font-mono); font-size:11.5px; color:var(--accent-ink);\">\n                        <code>Get-ChildItem -Path \"Z:\\Log\" -Filter \"*summary*.log\" -Recurse | Copy-Item -Destination \"C:\\QIT_Logs\\\"</code>\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a178\" style=\"position:absolute; right:8px; top:8px; font-size:11px;\"> Copy</button>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"modal-footer\" style=\"display:flex; justify-content:flex-end; padding:12px 16px; border-top:1px solid var(--border-color);\">\n                <button class=\"btn btn-primary btn-sm\" data-qit-click=\"a177\">").concat(QIT._t('Đã Hiểu'), "</button>\n            </div>\n        </div>\n    ");
  modal.classList.remove('hidden');
};
QIT.closeNetworkShareGuideModal = function () {
  var modal = document.getElementById('network-guide-modal');
  if (modal) modal.classList.add('hidden');
};
QIT.copyPowerShellCommand = function () {
  var cmd = 'Get-ChildItem -Path "Z:\\Log" -Filter "*summary*.log" -Recurse | Copy-Item -Destination "C:\\QIT_Logs\\"';
  QIT.copyTextSafe(cmd, QIT._t(' Đã sao chép lệnh PowerShell vào Clipboard!'));
};
})(window.QIT);
