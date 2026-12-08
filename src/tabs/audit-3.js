(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/**
 * Xuất Báo Cáo Đối Soát Đa Group ra tệp HTML độc lập tương tác
 */
QIT.exportAuditHTML = function () {
  if (!QIT.auditState.targetList || QIT.auditState.targetList.length === 0) {
    QIT.showToast(QIT._t(' Không có dữ liệu đối soát để xuất.'), 'warning');
    return;
  }
  var total = QIT.auditState.targetList.length;
  var scanned = QIT.auditState.scannedCount;
  var missing = Math.max(0, total - scanned);
  var pct = total > 0 ? (scanned / total * 100).toFixed(1) : '0.0';
  var groupsMeta = QIT.auditState.groups.map(function (g) {
    return {
      id: g.id,
      name: g.name,
      total: g.targetList.length,
      scanned: g.scannedCount || 0
    };
  });
  var itemsJson = QIT.jsonForScript(QIT.auditState.targetList.map(function (item) {
    var kl = '—',
      st = '—';
    if (QIT.loadedFilesMap.size > 0) {
      var m = QIT.findRecordByBarcode(item.rawId);
      if (m && m.record) {
        kl = QIT.isRecordPass(m.record) ? 'PASS' : 'FAIL';
        st = m.record.stationName || '—';
      } else {
        kl = QIT._t('Chưa đo');
      }
    }
    return {
      index: item.index,
      groupId: item.groupId,
      groupName: item.groupName || 'Group #1',
      rawId: item.rawId,
      scanned: (item.scanCount || 0) > 0,
      scanCount: item.scanCount || 0,
      firstScanTime: item.firstScanTime || '—',
      lastScanTime: item.lastScanTime || '—',
      klippelQC: kl,
      station: st
    };
  }));
  var groupOptsHtml = groupsMeta.map(function (g) {
    return "<option value=\"".concat(QIT.escapeHtml(g.id), "\"> ").concat(QIT.escapeHtml(g.name), " (").concat(g.scanned, "/").concat(g.total, ")</option>");
  }).join('');
  var htmlContent = "<!DOCTYPE html>\n<html lang=\"vi\" data-theme=\"dark\">\n<head>\n<meta charset=\"utf-8\">\n<title>".concat(QIT._t('QIT Scanner v2 Pro - Báo Cáo Đối Soát Danh Sách Đa Group'), "</title>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  :root {\n    --bg: #090d16; --bg-card: rgba(17, 24, 39, 0.9); --bg-elevated: #1e293b;\n    --border: rgba(148, 163, 184, 0.16); --txt: #f1f5f9; --txt-sub: #94a3b8;\n    --cyan: #80B0D6; --blue: #4089C1; --foster-blue: #0062AC; --pass: #10b981; --pass-bg: rgba(16, 185, 129, 0.16);\n    --fail: #ef4444; --fail-bg: rgba(239, 68, 68, 0.16); --warn: #f59e0b;\n  }\n  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif; }\n  body { background: var(--bg); color: var(--txt); padding: 24px; }\n  .container { max-width: 1320px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }\n  .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 16px; }\n  .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }\n  .kpi-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 14px; text-align: center; }\n  .kpi-label { font-size: 10.5px; font-weight: 800; color: var(--txt-sub); text-transform: uppercase; }\n  .kpi-val { font-size: 22px; font-weight: 900; margin-top: 4px; font-family: monospace; }\n  .controls { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; background: var(--bg-card); padding: 12px 16px; border-radius: 12px; border: 1px solid var(--border); }\n  select, input { background: var(--bg-elevated); border: 1px solid var(--border); color: var(--txt); padding: 8px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; outline: none; }\n  .card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }\n  table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: center; white-space: nowrap; }\n  th { background: var(--bg-elevated); color: var(--txt-sub); font-weight: 800; padding: 10px 14px; border-bottom: 1px solid var(--border); }\n  td { padding: 10px 14px; border-bottom: 1px solid var(--border); }\n  .badge { display: inline-block; padding: 3px 9px; border-radius: 6px; font-size: 11px; font-weight: 800; }\n  .badge-pass { background: var(--pass-bg); color: var(--pass); border: 1px solid var(--pass); }\n  .badge-fail { background: var(--fail-bg); color: var(--fail); border: 1px solid var(--fail); }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <div class=\"header\">\n    <div>\n      <h1 style=\"font-size:19px; font-weight:900; color:var(--cyan);\">").concat(QIT._t(' BÁO CÁO ĐỐI SOÁT DANH SÁCH MÃ VẠCH ĐA GROUP'), "</h1>\n      <p style=\"font-size:11px; color:var(--txt-sub); font-family:monospace; margin-top:3px;\">QIT SCANNER V2 PRO \xB7 MULTI-GROUP AUDIT RECONCILIATION</p>\n    </div>\n    <div style=\"font-size:11.5px; color:var(--txt-sub); font-family:monospace;\">").concat(QIT._t('Thời gian xuất:'), " <strong>").concat(new Date().toLocaleString(), "</strong></div>\n  </div>\n  <div class=\"kpi-grid\">\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('TỔNG SỐ GROUP'), "</div><div class=\"kpi-val\" style=\"color:var(--blue);\">").concat(groupsMeta.length, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('TỔNG MÃ MỤC TIÊU'), "</div><div class=\"kpi-val\">").concat(total, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('ĐÃ QUÉT ĐỐI SOÁT'), "</div><div class=\"kpi-val\" style=\"color:var(--pass);\">").concat(scanned, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('CÒN THIẾU'), "</div><div class=\"kpi-val\" style=\"color:var(--fail);\">").concat(missing, "</div></div>\n    <div class=\"kpi-card\"><div class=\"kpi-label\">").concat(QIT._t('TIẾN ĐỘ HOÀN THÀNH'), "</div><div class=\"kpi-val\" style=\"color:var(--cyan);\">").concat(pct, "%</div></div>\n  </div>\n  <div class=\"controls\">\n    <select id=\"groupSelect\" data-qit-change=\"a89\">\n      <option value=\"ALL\">").concat(QIT._t(' Tất cả các Group ({0})', groupsMeta.length), "</option>\n      ").concat(groupOptsHtml, "\n    </select>\n    <select id=\"auditRptFilterSelect\" data-qit-change=\"a89\">\n      <option value=\"ALL\">").concat(QIT._t('Tất cả trạng thái ({0})', total), "</option>\n      <option value=\"SCANNED\">").concat(QIT._t('Chỉ mã ĐÃ QUÉT ({0})', scanned), "</option>\n      <option value=\"MISSING\">").concat(QIT._t('Chỉ mã CÒN THIẾU ({0})', missing), "</option>\n    </select>\n    <input type=\"text\" id=\"auditRptSearchInput\" placeholder=\"").concat(QIT._t(' Tìm kiếm mã mục tiêu...'), "\" data-qit-input=\"a90\" style=\"min-width:240px;\">\n    <span id=\"auditRptMatchCount\" style=\"font-size:12px; color:var(--txt-sub); margin-left:auto; font-weight:700;\"></span>\n  </div>\n  <div class=\"card\">\n    <div style=\"overflow-x:auto; max-height:68vh;\">\n      <table>\n        <thead>\n          <tr>\n            <th>#</th>\n            <th style=\"text-align:left;\">").concat(QIT._t('Group / Kiện'), "</th>\n            <th style=\"text-align:left;\">").concat(QIT._t('Mã Mục Tiêu (Target ID)'), "</th>\n            <th>").concat(QIT._t('Trạng Thái'), "</th>\n            <th>").concat(QIT._t('Số Lần Quét'), "</th>\n            <th>").concat(QIT._t('Lần Quét Đầu'), "</th>\n            <th>").concat(QIT._t('Lần Quét Cuối'), "</th>\n            <th>Klippel QC</th>\n            <th>").concat(QIT._t('Trạm Đo'), "</th>\n          </tr>\n        </thead>\n        <tbody id=\"auditTbody\"></tbody>\n      </table>\n    </div>\n  </div>\n</div>\n<script>\ndocument.addEventListener('click', function(event) { var el=event.target.closest('[data-qit-click]'); if(el) { if(el.getAttribute('data-qit-click')==='a118') { toggleReportTheme(); } } });\ndocument.addEventListener('change',function(event) { var el=event.target; if(el.getAttribute('data-qit-change')==='a89') { applyFilters(); } });\ndocument.addEventListener('input',function(event) { var el=event.target; if(el.getAttribute('data-qit-input')==='a90') { applyFilters(); } });\n  const items = ").concat(itemsJson, ";\n  function applyFilters() {\n    const grp = document.getElementById('groupSelect').value;\n    const filter = document.getElementById('auditRptFilterSelect').value;\n    const q = document.getElementById('auditRptSearchInput').value.trim().toUpperCase();\n    let matches = 0, html = '';\n    items.forEach(item => {\n      if (grp !== 'ALL' && item.groupId !== grp) return;\n      if (filter === 'SCANNED' && !item.scanned) return;\n      if (filter === 'MISSING' && item.scanned) return;\n      if (q && !item.rawId.toUpperCase().includes(q) && !item.groupName.toUpperCase().includes(q)) return;\n      matches++;\n      const statusBadge = item.scanned ? ('<span class=\"badge badge-pass\">' + '").concat(QIT._t('✓ ĐÃ QUÉT'), "' + '</span>') : ('<span class=\"badge badge-fail\">' + '").concat(QIT._t('✕ CHƯA QUÉT'), "' + '</span>');\n      const klBadge = item.klippelQC === 'PASS' ? '<span class=\"badge badge-pass\">\u2713 PASS</span>' : (item.klippelQC === 'FAIL' ? '<span class=\"badge badge-fail\">\u2715 FAIL</span>' : item.klippelQC);\n      html += '<tr><td>' + item.index + '</td><td style=\"text-align:left;color:var(--cyan);font-weight:700;\">' + escapeHtml(item.groupName) + '</td><td style=\"text-align:left;font-family:monospace;font-weight:700;\">' + escapeHtml(item.rawId) + '</td><td>' + statusBadge + '</td><td>' + item.scanCount + '</td><td>' + escapeHtml(item.firstScanTime) + '</td><td>' + escapeHtml(item.lastScanTime) + '</td><td>' + klBadge + '</td><td>' + escapeHtml(item.station) + '</td></tr>';\n    });\n    document.getElementById('auditTbody').innerHTML = html || ('<tr><td colspan=\"9\" style=\"padding:24px;color:var(--txt-sub);\">' + '").concat(QIT._t('Không có mã phù hợp.'), "' + '</td></tr>');\n    document.getElementById('auditRptMatchCount').innerHTML = '").concat(QIT._t('Hiển thị'), ": <strong style=\"color:var(--cyan);\">' + matches + '</strong> ").concat(QIT._t('mã'), "';\n  }\n  applyFilters();\n</script>\n</body>\n</html>");
  htmlContent = htmlContent.replace("<script>\n", "<script>\nvar escapeHtml = " + QIT.escapeHtml.toString() + ";\n");
  QIT.downloadBlobFile(htmlContent, "QIT_MultiGroup_Audit_Report_".concat(QIT.toLocalDateStr(new Date()), ".html"), 'text/html;charset=utf-8');
  QIT.showToast(QIT._t(' Đã xuất Báo Cáo Đối Soát Đa Group HTML thành công!'), 'success');
};
/* ════════════ CAMERA 2D AUDIT SCANNER (DATAMATRIX / QR / BARCODE) ════════════ */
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
