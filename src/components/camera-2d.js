/* components/camera-2d.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
QIT.cameraStream = null;
QIT.cameraAnimationId = null;
QIT.cameraTrack = null;
QIT.cameraZoomLevel = 2.0;
QIT.cameraTorchActive = false;
QIT.cameraInvertActive = false;
QIT.cameraFpsCounter = 0;
QIT.cameraFpsLastTime = Date.now();
QIT.lastCameraScannedCode = '';
QIT.lastCameraScannedTime = 0;
QIT.cameraBarcodeDetector = null;
QIT.toggleAuditCameraDock = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  var dock;
  return _regenerator().w(function (_context) {
    while (1) switch (_context.n) {
      case 0:
        dock = document.getElementById('audit-camera-dock');
        if (dock) {
          _context.n = 1;
          break;
        }
        return _context.a(2);
      case 1:
        if (!dock.classList.contains('hidden')) {
          _context.n = 3;
          break;
        }
        _context.n = 2;
        return QIT.initAuditCamera();
      case 2:
        _context.n = 4;
        break;
      case 3:
        QIT.stopAuditCamera();
      case 4:
        return _context.a(2);
    }
  }, _callee);
}));
QIT.initAuditCamera = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
  var dock, video, constraints, tracks, _t, _t2;
  return _regenerator().w(function (_context2) {
    while (1) switch (_context2.p = _context2.n) {
      case 0:
        dock = document.getElementById('audit-camera-dock');
        video = document.getElementById('audit-camera-video');
        if (!(!dock || !video)) {
          _context2.n = 1;
          break;
        }
        return _context2.a(2);
      case 1:
        if (!(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)) {
          _context2.n = 2;
          break;
        }
        QIT.showToast(QIT._t(' Trình duyệt hoặc thiết bị của bạn không hỗ trợ camera.'), 'error');
        return _context2.a(2);
      case 2:
        _context2.p = 2;
        dock.classList.remove('hidden');
        constraints = {
          video: {
            facingMode: {
              ideal: 'environment'
            },
            width: {
              ideal: 1280
            },
            height: {
              ideal: 720
            }
          },
          audio: false
        };
        _t = QIT;
        _context2.n = 3;
        return navigator.mediaDevices.getUserMedia(constraints);
      case 3:
        _t.cameraStream = _context2.v;
        video.srcObject = QIT.cameraStream;
        _context2.n = 4;
        return video.play();
      case 4:
        tracks = QIT.cameraStream.getVideoTracks();
        if (!(tracks.length > 0)) {
          _context2.n = 5;
          break;
        }
        QIT.cameraTrack = tracks[0];
        _context2.n = 5;
        return QIT.setCameraZoom(QIT.cameraZoomLevel);
      case 5:
        // Initialize BarcodeDetector if available
        if ('BarcodeDetector' in window) {
          try {
            QIT.cameraBarcodeDetector = new window.BarcodeDetector({
              formats: ['data_matrix', 'qr_code', 'code_128', 'code_39', 'code_93', 'ean_13', 'itf']
            });
          } catch (e) {
            try {
              QIT.cameraBarcodeDetector = new window.BarcodeDetector();
            } catch (e2) {
              QIT.cameraBarcodeDetector = null;
            }
          }
        }
        QIT.startCameraScanLoop();
        QIT.showToast(QIT._t(' Camera 2D đã sẵn sàng. Hướng khung ngắm vào mã DataMatrix / QR / Barcode.'), 'info');
        _context2.n = 7;
        break;
      case 6:
        _context2.p = 6;
        _t2 = _context2.v;
        console.error('Lỗi khởi động camera:', _t2);
        dock.classList.add('hidden');
        QIT.showToast(QIT._t(' Không thể mở camera: {0}', _t2.message || _t2.name), 'error');
      case 7:
        return _context2.a(2);
    }
  }, _callee2, null, [[2, 6]]);
}));
QIT.stopAuditCamera = function () {
  if (QIT.cameraAnimationId) {
    cancelAnimationFrame(QIT.cameraAnimationId);
    QIT.cameraAnimationId = null;
  }
  if (QIT.cameraStream) {
    QIT.cameraStream.getTracks().forEach(function (t) {
      return t.stop();
    });
    QIT.cameraStream = null;
    QIT.cameraTrack = null;
  }
  var video = document.getElementById('audit-camera-video');
  if (video) video.srcObject = null;
  var dock = document.getElementById('audit-camera-dock');
  if (dock) dock.classList.add('hidden');
  QIT.focusActiveScanInput();
};
QIT.setCameraZoom = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(val) {
    var caps, targetZoom, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          QIT.cameraZoomLevel = Number(val) || 1.0;
          ['1x', '2x', '3x'].forEach(function (z) {
            var btn = document.getElementById("camera-zoom-".concat(z));
            if (btn) {
              var btnVal = parseFloat(z);
              if (Math.abs(btnVal - QIT.cameraZoomLevel) < 0.1) {
                btn.classList.add('btn-primary');
                btn.classList.remove('btn-outline');
              } else {
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline');
              }
            }
          });
          if (!(QIT.cameraTrack && typeof QIT.cameraTrack.getCapabilities === 'function')) {
            _context3.n = 4;
            break;
          }
          caps = QIT.cameraTrack.getCapabilities();
          if (!caps.zoom) {
            _context3.n = 4;
            break;
          }
          targetZoom = Math.max(caps.zoom.min || 1, Math.min(caps.zoom.max || 1, QIT.cameraZoomLevel));
          _context3.p = 1;
          _context3.n = 2;
          return QIT.cameraTrack.applyConstraints({
            advanced: [{
              zoom: targetZoom
            }]
          });
        case 2:
          _context3.n = 4;
          break;
        case 3:
          _context3.p = 3;
          _t3 = _context3.v;
          console.warn('Hardware zoom not accepted:', _t3);
        case 4:
          return _context3.a(2);
      }
    }, _callee3, null, [[1, 3]]);
  }));
  return function (_x) {
    return _ref3.apply(this, arguments);
  };
}();
QIT.toggleCameraTorch = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
  var btn, caps, _t4;
  return _regenerator().w(function (_context4) {
    while (1) switch (_context4.p = _context4.n) {
      case 0:
        if (QIT.cameraTrack) {
          _context4.n = 1;
          break;
        }
        return _context4.a(2);
      case 1:
        QIT.cameraTorchActive = !QIT.cameraTorchActive;
        btn = document.getElementById('camera-torch-btn');
        if (!QIT.cameraTrack.getCapabilities) {
          _context4.n = 5;
          break;
        }
        caps = QIT.cameraTrack.getCapabilities();
        if (!caps.torch) {
          _context4.n = 5;
          break;
        }
        _context4.p = 2;
        _context4.n = 3;
        return QIT.cameraTrack.applyConstraints({
          advanced: [{
            torch: QIT.cameraTorchActive
          }]
        });
      case 3:
        if (btn) btn.classList.toggle('btn-primary', QIT.cameraTorchActive);
        return _context4.a(2);
      case 4:
        _context4.p = 4;
        _t4 = _context4.v;
        console.warn('Torch constraint failed:', _t4);
      case 5:
        QIT.showToast(QIT._t(' Thiết bị không hỗ trợ đèn trợ sáng Flash.'), 'warning');
      case 6:
        return _context4.a(2);
    }
  }, _callee4, null, [[2, 4]]);
}));
QIT.toggleCameraInvert = function () {
  QIT.cameraInvertActive = !QIT.cameraInvertActive;
  var btn = document.getElementById('camera-invert-btn');
  var video = document.getElementById('audit-camera-video');
  if (btn) btn.classList.toggle('btn-primary', QIT.cameraInvertActive);
  if (video) {
    video.style.filter = QIT.cameraInvertActive ? 'invert(1) contrast(1.4)' : 'none';
  }
  QIT.showToast(QIT.cameraInvertActive ? QIT._t('◐ Đã bật chế độ đảo màu (Đọc tem laser đen)') : QIT._t('◑ Đã tắt chế độ đảo màu'), 'info');
};
QIT.startCameraScanLoop = function () {
  var video = document.getElementById('audit-camera-video');
  var canvas = document.getElementById('audit-camera-canvas');
  var fpsBadge = document.getElementById('camera-fps-badge');
  if (!video || !canvas) return;
  var ctx = canvas.getContext('2d', {
    willReadFrequently: true
  });
  function scanFrame() {
    return _scanFrame.apply(this, arguments);
  }
  function _scanFrame() {
    _scanFrame = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var now, detected, cropSize, sx, sy, imgData, d, i, rawValue, _t5;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            if (!(!QIT.cameraStream || video.readyState < 2)) {
              _context5.n = 1;
              break;
            }
            QIT.cameraAnimationId = requestAnimationFrame(scanFrame);
            return _context5.a(2);
          case 1:
            // FPS counter calculation
            QIT.cameraFpsCounter++;
            now = Date.now();
            if (now - QIT.cameraFpsLastTime >= 1000) {
              if (fpsBadge) fpsBadge.textContent = "".concat(QIT.cameraFpsCounter, " FPS");
              QIT.cameraFpsCounter = 0;
              QIT.cameraFpsLastTime = now;
            }

            // Detect barcodes
            _context5.p = 2;
            if (!QIT.cameraBarcodeDetector) {
              _context5.n = 7;
              break;
            }
            detected = [];
            if (!QIT.cameraInvertActive) {
              _context5.n = 4;
              break;
            }
            canvas.width = 320;
            canvas.height = 320;
            cropSize = Math.min(video.videoWidth, video.videoHeight) * 0.7;
            sx = (video.videoWidth - cropSize) / 2;
            sy = (video.videoHeight - cropSize) / 2;
            ctx.drawImage(video, sx, sy, cropSize, cropSize, 0, 0, 320, 320);

            // Software pixel invert (iOS safe without ctx.filter)
            imgData = ctx.getImageData(0, 0, 320, 320);
            d = imgData.data;
            for (i = 0; i < d.length; i += 4) {
              d[i] = 255 - d[i];
              d[i + 1] = 255 - d[i + 1];
              d[i + 2] = 255 - d[i + 2];
            }
            ctx.putImageData(imgData, 0, 0);
            _context5.n = 3;
            return QIT.cameraBarcodeDetector.detect(canvas);
          case 3:
            detected = _context5.v;
            _context5.n = 6;
            break;
          case 4:
            _context5.n = 5;
            return QIT.cameraBarcodeDetector.detect(video);
          case 5:
            detected = _context5.v;
          case 6:
            if (detected && detected.length > 0) {
              rawValue = detected[0].rawValue;
              if (rawValue) {
                QIT.onCameraBarcodeDetected(rawValue);
              }
            }
          case 7:
            _context5.n = 9;
            break;
          case 8:
            _context5.p = 8;
            _t5 = _context5.v;
          case 9:
            QIT.cameraAnimationId = requestAnimationFrame(scanFrame);
          case 10:
            return _context5.a(2);
        }
      }, _callee5, null, [[2, 8]]);
    }));
    return _scanFrame.apply(this, arguments);
  }
  QIT.cameraAnimationId = requestAnimationFrame(scanFrame);
};
QIT.onCameraBarcodeDetected = function (rawCode) {
  if (!rawCode) return;
  var cleanCode = String(rawCode).trim();
  if (!cleanCode) return;
  var now = Date.now();
  // 1800ms cooldown for identical codes, 0ms for new codes
  if (cleanCode === QIT.lastCameraScannedCode && now - QIT.lastCameraScannedTime < 1800) {
    return;
  }
  QIT.lastCameraScannedCode = cleanCode;
  QIT.lastCameraScannedTime = now;

  // Haptic feedback
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      navigator.vibrate([40]);
    } catch (e) {}
  }
  QIT.handleAuditScan(cleanCode);
};
})(window.QIT);
