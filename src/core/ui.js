(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ════════════ QUẢN LÝ GIAO DIỆN CHUNG, THEME, ÂM THANH & XUẤT BÁO CÁO V2 PRO ════════════ */
QIT.currentTab = 'scan';
// 'scan' | 'audit' | 'analysis' | 'parametric' | 'files'
QIT.switchTab = function (tabId) {
  if (tabId === 'settings') {
    QIT.openSettingsModal();
    return;
  }

  // Tự động giải phóng màn hình nạp ban đầu khi người dùng chủ động chọn bất kỳ tab nào
  var setupScr = document.getElementById('setup-screen');
  var mainScr = document.getElementById('main-app-screen');
  if (setupScr && !setupScr.classList.contains('hidden')) {
    setupScr.classList.add('hidden');
  }
  if (mainScr && mainScr.classList.contains('hidden')) {
    mainScr.classList.remove('hidden');
  }
  QIT.currentTab = tabId;

  // Cập nhật trạng thái các nút tab
  document.querySelectorAll('.header-nav .nav-tab').forEach(function (btn) {
    btn.classList.remove('active');
  });
  var activeBtn = document.getElementById('tab-btn-' + tabId);
  if (activeBtn) activeBtn.classList.add('active');

  // Cập nhật hiển thị các pane
  document.querySelectorAll('.tab-pane').forEach(function (pane) {
    pane.classList.remove('active');
    pane.classList.add('hidden');
  });
  var activePane = document.getElementById('pane-' + tabId);
  if (activePane) {
    activePane.classList.remove('hidden');
    activePane.classList.add('active');
  }

  // Render nội dung tương ứng theo tab
  if (tabId === 'scan') {
    QIT.renderScanStatsOverview();
    QIT.renderScanHistoryTable();
    QIT.focusActiveScanInput();
  } else if (tabId === 'audit') {
    QIT.renderAuditDashboard();
    QIT.focusActiveScanInput();
  } else if (tabId === 'analysis') {
    QIT.renderAnalysisDashboard();
  } else if (tabId === 'parametric') {
    QIT.renderParametricDashboard();
  } else if (tabId === 'files') {
    QIT.renderFilesManager();
  }
  QIT.updateStatusBar();
};
QIT.renderAllViews = function () {
  QIT.renderScanStatsOverview();
  QIT.renderScanHistoryTable();
  if (typeof QIT.renderAuditDashboard === 'function') QIT.renderAuditDashboard();
  QIT.renderAnalysisDashboard();
  QIT.renderParametricDashboard();
  QIT.renderFilesManager();
  QIT.updateStatusBar();
};
QIT.focusActiveScanInput = function () {
  var id = QIT.currentTab === 'audit' ? 'audit-scanner-input' : 'scanner-input';
  var el = document.getElementById(id);
  if (el && el.offsetParent !== null) {
    setTimeout(function () {
      if (!QIT.isUserInteractingWithUI || !QIT.isUserInteractingWithUI()) el.focus();
    }, 100);
  }
};
/* ════════════ CẬP NHẬT STATUS BAR & ĐỒNG HỒ THỜI GIAN THỰC ════════════ */
QIT.updateStatusBar = function () {
  var stEl = document.getElementById('sb-stations');
  var cyEl = document.getElementById('sb-cycle');
  var recEl = document.getElementById('sb-records');
  var limEl = document.getElementById('sb-limits');
  var fpyEl = document.getElementById('sb-fpy');
  var audEl = document.getElementById('sb-audit');
  var navFilesBadge = document.getElementById('nav-badge-files');
  var navAuditBadge = document.getElementById('nav-badge-audit');
  var activeFiles = Array.from(QIT.loadedFilesMap.values()).filter(function (f) {
    return f.active;
  });
  var activeStations = Array.from(new Set(activeFiles.map(function (f) {
    return f.stationName;
  })));
  if (stEl) {
    stEl.textContent = activeStations.length > 0 ? "".concat(activeStations.join(' · '), " (").concat(QIT._t('{0}/{1} tệp', activeFiles.length, QIT.loadedFilesMap.size), ")") : QIT._t('Chưa nạp tệp');
  }
  if (cyEl) {
    cyEl.textContent = "".concat(QIT.currentGapThreshold, " ").concat(QIT._t('phút'));
  }
  if (recEl) {
    recEl.textContent = QIT._t('{0} mẫu ({1} DUT)', QIT.filteredTimelineData.length.toLocaleString(), QIT.analysisData.uniqueUnitsCount.toLocaleString());
  }
  if (fpyEl) {
    fpyEl.textContent = QIT.filteredTimelineData.length > 0 ? "".concat((QIT.analysisData.fpy || 0).toFixed(1), "% / ").concat((QIT.analysisData.finalPassRate || 0).toFixed(1), "%") : '—';
  }
  if (limEl) {
    limEl.textContent = QIT.allKnownMetrics.size > 0 ? QIT._t('{0} thông số SPC', QIT.allKnownMetrics.size) : QIT._t('Sẵn sàng');
  }
  if (audEl) {
    var gCount = QIT.auditState && QIT.auditState.groups ? QIT.auditState.groups.length : 0;
    var tot = QIT.auditState && QIT.auditState.targetList ? QIT.auditState.targetList.length : 0;
    var sc = QIT.auditState && QIT.auditState.scannedCount ? QIT.auditState.scannedCount : 0;
    audEl.textContent = tot > 0 ? QIT._t('{0}/{1} mã ({2} Group)', sc, tot, gCount) : QIT._t('0 mã');
  }
  if (navFilesBadge) {
    navFilesBadge.textContent = QIT.loadedFilesMap.size;
    navFilesBadge.style.display = QIT.loadedFilesMap.size > 0 ? 'inline-flex' : 'none';
  }
  if (navAuditBadge) {
    var _gCount = QIT.auditState && QIT.auditState.groups ? QIT.auditState.groups.length : 0;
    navAuditBadge.textContent = _gCount > 0 ? "".concat(_gCount, "G") : '';
    navAuditBadge.style.display = _gCount > 0 ? 'inline-flex' : 'none';
  }
};
QIT.initRealtimeClock = function () {
  function tick() {
    var clockEl = document.getElementById('sb-clock');
    if (clockEl) {
      clockEl.textContent = new Date().toLocaleTimeString('vi-VN', {
        hour12: false
      });
    }
  }
  tick();
  setInterval(tick, 1000);
};
/* ════════════ ĐIỀU KHIỂN SPLASH SCREEN (LOGO SYSTEM V3) ════════════ */
QIT.showSplash = function (title, sub) {
  var splash = document.getElementById('qit-splash');
  if (!splash) return;
  if (title) {
    var titleEl = splash.querySelector('.qit-splash-title');
    if (titleEl) titleEl.textContent = title;
  }
  if (sub) {
    var subEl = splash.querySelector('.qit-splash-sub');
    if (subEl) subEl.textContent = sub;
  }
  splash.setAttribute('data-qit-open', 'true');
};
QIT.hideSplash = function () {
  var splash = document.getElementById('qit-splash');
  if (!splash) return;
  splash.removeAttribute('data-qit-open');
};
/* ════════════ QUẢN LÝ THEME & THU PHÓNG (ZOOM) ════════════ */
QIT.initTheme = function () {
  var savedTheme = localStorage.getItem(QIT.LS.THEME) || 'light';
  QIT.setTheme(savedTheme);
  QIT.applyUiZoom(QIT.CFG.UI_ZOOM);
  QIT.applyTableDensity(QIT.CFG.TABLE_DENSITY);
  QIT.initRealtimeClock();
};
QIT.setTheme = function (theme) {
  if (document.documentElement) document.documentElement.setAttribute('data-theme', theme);
  if (QIT.bus) QIT.bus.emit('theme:change', theme);
  if (theme === 'light') {
    document.body.classList.add('light-theme');
    var sun = document.getElementById('sun-icon');
    var moon = document.getElementById('moon-icon');
    if (sun) sun.classList.remove('hidden');
    if (moon) moon.classList.add('hidden');
  } else {
    document.body.classList.remove('light-theme');
    var _sun = document.getElementById('sun-icon');
    var _moon = document.getElementById('moon-icon');
    if (_sun) _sun.classList.add('hidden');
    if (_moon) _moon.classList.remove('hidden');
  }
  try {
    localStorage.setItem(QIT.LS.THEME, theme);
  } catch (e) {}
  if (QIT.currentTab === 'analysis') QIT.renderAnalysisDashboard();
  if (QIT.currentTab === 'parametric') QIT.renderParametricDashboard();
};
QIT.toggleTheme = function () {
  var isLight = document.body.classList.contains('light-theme');
  QIT.setTheme(isLight ? 'dark' : 'light');
};
QIT.applyUiZoom = function (zoomPct) {
  var cleanZoom = Math.min(150, Math.max(80, parseInt(zoomPct, 10) || 100));
  var scale = cleanZoom / 100;
  if (document.documentElement && document.documentElement.style) {
    if (typeof document.documentElement.style.setProperty === 'function') {
      document.documentElement.style.setProperty('--ui-zoom', scale);
    } else {
      document.documentElement.style['--ui-zoom'] = scale;
    }
    document.documentElement.style.fontSize = "".concat(16 * scale, "px");
  }
  var appContainer = document.getElementById('app-container');
  if (appContainer && appContainer.style) {
    appContainer.style.zoom = scale;
  }
  QIT.CFG.UI_ZOOM = cleanZoom;
  QIT.saveCustomConfig();
};
QIT.applyTableDensity = function (density) {
  if (document.documentElement) document.documentElement.setAttribute('data-density', density);
  document.body.classList.remove('density-compact', 'density-comfortable', 'density-spacious');
  document.body.classList.add("density-".concat(density));
  QIT.CFG.TABLE_DENSITY = density;
  QIT.saveCustomConfig();
};
QIT.saveCustomConfig = function () {
  try {
    localStorage.setItem(QIT.LS.CFG_CUSTOM, JSON.stringify(QIT.CFG));
  } catch (e) {}
};
/* ════════════ HỘP THOẠI XÁC NHẬN & NHẬP LIỆU TRONG TRANG (SANDBOX-SAFE MODAL) ════════════ */
QIT.activeDialogCallback = null;
QIT.openAppDialog = function (_ref) {
  var title = _ref.title,
    message = _ref.message,
    _ref$showInput = _ref.showInput,
    showInput = _ref$showInput === void 0 ? false : _ref$showInput,
    _ref$inputPlaceholder = _ref.inputPlaceholder,
    inputPlaceholder = _ref$inputPlaceholder === void 0 ? '' : _ref$inputPlaceholder,
    _ref$inputDefault = _ref.inputDefault,
    inputDefault = _ref$inputDefault === void 0 ? '' : _ref$inputDefault,
    _ref$confirmText = _ref.confirmText,
    confirmText = _ref$confirmText === void 0 ? QIT._t('Xác Nhận') : _ref$confirmText,
    _ref$cancelText = _ref.cancelText,
    cancelText = _ref$cancelText === void 0 ? QIT._t('Hủy Bỏ') : _ref$cancelText,
    _ref$danger = _ref.danger,
    danger = _ref$danger === void 0 ? false : _ref$danger,
    onConfirm = _ref.onConfirm;
  // Fallback cho môi trường kiểm thử tự động Node.js không có DOM thật
  var modal = document.getElementById('qit-custom-dialog-modal');
  if (!modal && typeof document !== 'undefined' && document.body && typeof document.body.appendChild === 'function') {
    modal = document.createElement('div');
    modal.id = 'qit-custom-dialog-modal';
    modal.className = 'modal hidden';
    document.body.appendChild(modal);
  }
  if (!modal || !modal.classList || typeof window === 'undefined' || !window.requestAnimationFrame) {
    if (typeof onConfirm === 'function') onConfirm(inputDefault || QIT._t('Sự kiện kỹ thuật'));
    return;
  }
  QIT.activeDialogCallback = onConfirm;
  modal.innerHTML = "\n        <div class=\"modal-card\" style=\"max-width:460px;\">\n            <div class=\"modal-header\">\n                <h3 style=\"font-size:15px; font-weight:800; margin:0; color:".concat(danger ? 'var(--status-fail)' : 'var(--accent-cyan)', ";\">").concat(QIT.escapeHtml(title || QIT._t('Xác Nhận Hệ Thống')), "</h3>\n                <button class=\"btn-icon\" data-qit-click=\"a72\">\u2715</button>\n            </div>\n            <div class=\"modal-body\" style=\"display:flex; flex-direction:column; gap:12px;\">\n                <div style=\"font-size:13px; color:var(--text-main); line-height:1.55;\">").concat(message, "</div>\n                ").concat(showInput ? "\n                    <input type=\"text\" id=\"qit-dialog-input\" class=\"settings-input\" style=\"width:100%; font-size:13px; padding:10px 12px;\" placeholder=\"".concat(QIT.escapeHtml(inputPlaceholder), "\" value=\"").concat(QIT.escapeHtml(inputDefault), "\">\n                ") : '', "\n            </div>\n            <div class=\"modal-footer\" style=\"display:flex; justify-content:flex-end; gap:8px;\">\n                <button class=\"btn btn-secondary btn-sm\" data-qit-click=\"a72\">").concat(QIT.escapeHtml(cancelText), "</button>\n                <button class=\"btn ").concat(danger ? 'btn-danger' : 'btn-primary', " btn-sm\" data-qit-click=\"a73\">").concat(QIT.escapeHtml(confirmText), "</button>\n            </div>\n        </div>\n    ");
  modal.classList.remove('hidden');
  var inp = document.getElementById('qit-dialog-input');
  if (inp && typeof inp.focus === 'function') {
    setTimeout(function () {
      return inp.focus();
    }, 60);
  }
};
QIT.closeAppDialog = function () {
  var modal = document.getElementById('qit-custom-dialog-modal');
  if (modal) modal.classList.add('hidden');
  QIT.activeDialogCallback = null;
};
QIT.confirmAppDialog = function () {
  var inp = document.getElementById('qit-dialog-input');
  var val = inp ? inp.value : true;
  var cb = QIT.activeDialogCallback;
  QIT.closeAppDialog();
  if (typeof cb === 'function') cb(val);
};
/* ════════════ HỆ THỐNG ÂM THANH & GIỌNG NÓI (WEB AUDIO & SPEECH) ════════════ */
QIT.audioCtx = null;
QIT.getAudioContext = function () {
  if (!QIT.audioCtx) {
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    QIT.audioCtx = new AudioContextClass();
  }
  if (QIT.audioCtx.state === 'suspended') {
    QIT.audioCtx.resume();
  }
  return QIT.audioCtx;
};
QIT.toggleAudioMute = function () {
  QIT.audioMuted = !QIT.audioMuted;
  try {
    localStorage.setItem(QIT.LS.MUTED, QIT.audioMuted);
  } catch (e) {}
  var btn = document.getElementById('audio-toggle-btn');
  if (btn) btn.innerText = QIT.audioMuted ? '' : '';
  QIT.showToast(QIT.audioMuted ? QIT._t(' Đã tắt âm thanh') : QIT._t(' Đã bật âm thanh'), 'info');
};
QIT.onVolumeSliderInput = function (val) {
  var pct = parseInt(val, 10);
  QIT.audioVolume = pct / 100;
  try {
    localStorage.setItem(QIT.LS.VOLUME, QIT.audioVolume);
  } catch (e) {}
  var modalLabel = document.getElementById('modal-volume-val');
  if (modalLabel) modalLabel.textContent = pct + '%';
};
QIT.playScanSound = function () {
  var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'PASS';
  if (QIT.audioMuted) return;
  try {
    var ctx = QIT.getAudioContext();
    var now = ctx.currentTime;
    var vol = typeof QIT.audioVolume === 'number' && QIT.audioVolume >= 0 ? QIT.audioVolume : 1.3;
    if (type === 'PASS') {
      // Chuông kép điều hòa thanh thoát (Harmonic Dual Chime - Foster Acoustic Style)
      // Note 1: D5 (587.33 Hz)
      var osc1 = ctx.createOscillator();
      var gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now);
      gain1.gain.setValueAtTime(0.35 * vol, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.36);

      // Note 2: A5 (880.00 Hz) sau 45ms (Quãng 5 chuẩn xác, âm vang trong trẻo)
      var osc2 = ctx.createOscillator();
      var gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880.00, now + 0.045);
      gain2.gain.setValueAtTime(0.38 * vol, now + 0.045);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.045);
      osc2.stop(now + 0.43);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Đạt'));
    } else if (type === 'FAIL') {
      // Cảnh báo âm học công nghiệp Foster (Damped Acoustic Minor Dyad) dứt khoát, không rè chát
      var _osc = ctx.createOscillator();
      var _gain = ctx.createGain();
      _osc.type = 'triangle';
      _osc.frequency.setValueAtTime(329.63, now); // E4
      _gain.gain.setValueAtTime(0.48 * vol, now);
      _gain.gain.exponentialRampToValueAtTime(0.005, now + 0.22);
      _osc.connect(_gain);
      _gain.connect(ctx.destination);
      _osc.start(now);
      _osc.stop(now + 0.23);
      var _osc2 = ctx.createOscillator();
      var _gain2 = ctx.createGain();
      _osc2.type = 'sine';
      _osc2.frequency.setValueAtTime(261.63, now + 0.035); // C4
      _gain2.gain.setValueAtTime(0.42 * vol, now + 0.035);
      _gain2.gain.exponentialRampToValueAtTime(0.005, now + 0.28);
      _osc2.connect(_gain2);
      _gain2.connect(ctx.destination);
      _osc2.start(now + 0.035);
      _osc2.stop(now + 0.29);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Lỗi'));
    } else if (type === 'CLICK') {
      // Âm xúc giác cơ học siêu nhẹ (Tactile Mechanical Soft-Click)
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.012);
      gain.gain.setValueAtTime(0.06 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.015);
    } else if (type === 'NOT_FOUND') {
      var _osc3 = ctx.createOscillator();
      var _gain3 = ctx.createGain();
      _osc3.type = 'triangle';
      _osc3.frequency.setValueAtTime(350, now);
      _osc3.frequency.setValueAtTime(450, now + 0.1);
      _gain3.gain.setValueAtTime(0.5 * vol, now);
      _gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      _osc3.connect(_gain3);
      _gain3.connect(ctx.destination);
      _osc3.start(now);
      _osc3.stop(now + 0.23);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Không tìm thấy'));
    } else if (type === 'DUPLICATE') {
      var _osc4 = ctx.createOscillator();
      var _gain4 = ctx.createGain();
      _osc4.type = 'sine';
      _osc4.frequency.setValueAtTime(700, now);
      _gain4.gain.setValueAtTime(0.3 * vol, now);
      _gain4.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      _osc4.connect(_gain4);
      _gain4.connect(ctx.destination);
      _osc4.start(now);
      _osc4.stop(now + 0.09);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Trùng'));
    }
  } catch (e) {
    console.warn('Audio play error:', e);
  }
};
QIT.speakVoice = function (text) {
  if ('speechSynthesis' in window && text) {
    try {
      window.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = QIT.CFG.VOICE_LANG || 'vi-VN';
      utterance.rate = 1.2;
      utterance.volume = Math.min(1.0, QIT.audioVolume);
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  }
};
/* ════════════ THÔNG BÁO TOAST TỰ ĐỘNG ════════════ */
QIT.showToast = function (msg) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
  var container = document.getElementById('toast-container');
  if (!container) return;
  var toast = document.createElement('div');
  toast.className = "toast toast-".concat(type);
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(function () {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(function () {
      if (typeof toast.remove === 'function') {
        toast.remove();
      } else if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, QIT.CFG.TOAST_MS);
};
QIT.setProcessingButtonState = function (isProcessing, text) {
  var btn = document.getElementById('btn-process');
  if (btn) {
    btn.disabled = isProcessing;
    btn.innerText = text;
  }
};
QIT.resetApp = function () {
  QIT.openAppDialog({
    title: QIT._t(' Nạp Mới & Quản Lý Nguồn Dữ Liệu'),
    message: QIT._t('Bạn muốn quay về màn hình nạp tệp nhật ký Klippel mới (và làm mới dữ liệu log hiện tại)? Dữ liệu các Group kiểm tra danh sách (Audit) vẫn được giữ an toàn.'),
    confirmText: QIT._t(' Về Màn Hình Nạp Tệp'),
    cancelText: QIT._t('Ở Lại'),
    onConfirm: function onConfirm() {
      QIT.resetAllData();
      QIT.filesToLoad = [];
      var prev = document.getElementById('file-list-preview');
      if (prev) prev.innerHTML = '';
      var finput = document.getElementById('file-input');
      if (finput) finput.value = '';
      QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU'));
      document.getElementById('main-app-screen').classList.add('hidden');
      document.getElementById('setup-screen').classList.remove('hidden');
      QIT.updateStatusBar();
    }
  });
};
/**
 * Tiện ích sao chép văn bản an toàn trong mọi môi trường (kể cả Sandbox iframe)
 */
QIT.copyTextSafe = function (text, successMsg) {
  if (!text) return;
  var done = function done() {
    return QIT.showToast(successMsg || QIT._t(' Đã sao chép vào Clipboard!'), 'success');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(function () {
      return QIT.fallbackCopy(text, done);
    });
  } else {
    QIT.fallbackCopy(text, done);
  }
};
QIT.fallbackCopy = function (text, cb) {
  try {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    if (cb) cb();
  } catch (e) {
    QIT.showToast(QIT._t(' Không thể truy cập Clipboard tự động.'), 'warning');
  }
};
/* ════════════ XUẤT DỮ LIỆU EXCEL TỔNG HỢP V2 PRO ════════════ */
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
/**
 * Trợ giúp tải tệp Blob (HTML, CSV, JSON) về máy tính
 */
QIT.downloadBlobFile = function (content, fileName) {
  var mimeType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'text/plain;charset=utf-8';
  var blob = new Blob([content], {
    type: mimeType
  });
  var url = window.URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () {
    if (a.parentNode) a.parentNode.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 250);
};
/**
 * Khởi tạo hiệu ứng gợn sóng âm học (Acoustic Wave Ripple) & phản hồi xúc giác cho toàn bộ nút bấm
 */
QIT.initTactileAcousticRipple = function () {
  if (typeof document === 'undefined') return;
  document.addEventListener('pointerdown', function (e) {
    var target = e.target.closest('.btn, .nav-tab, .kpi-card[onclick], .hourly-card, .btn-scan, button, .agc-btn');
    if (!target || target.disabled || target.classList.contains('disabled')) return;

    // Âm phản hồi click siêu nhẹ chuẩn cơ học
    if (!QIT.audioMuted && typeof QIT.playScanSound === 'function') {
      QIT.playScanSound('CLICK');
    }
    var rect = target.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 2;
    var x = e.clientX - rect.left - size / 2;
    var y = e.clientY - rect.top - size / 2;
    var ripple = document.createElement('span');
    ripple.className = 'qit-acoustic-ripple';
    ripple.style.width = "".concat(size, "px");
    ripple.style.height = "".concat(size, "px");
    ripple.style.left = "".concat(x, "px");
    ripple.style.top = "".concat(y, "px");
    target.appendChild(ripple);
    setTimeout(function () {
      if (ripple && ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
    }, 550);
  }, {
    passive: true
  });
};
})(window.QIT);
