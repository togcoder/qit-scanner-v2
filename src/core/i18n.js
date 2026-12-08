(function (QIT) {
"use strict";
/* ════════════ ĐỘNG CƠ DỊCH THUẬT GIAO DIỆN NÂNG CAO (PRO i18n ENGINE) ════════════ */

QIT.i18n = function () {
  var currentLang = 'vi';
  try {
    if (typeof QIT.LS !== 'undefined' && QIT.LS.LANG && typeof localStorage !== 'undefined') {
      currentLang = localStorage.getItem(QIT.LS.LANG) || 'vi';
    }
  } catch (e) {}
  function setLang(lang) {
    if (typeof QIT.I18N_DICT !== 'undefined' && !QIT.I18N_DICT[lang]) lang = 'vi';
    currentLang = lang;
    if (typeof QIT.LS !== 'undefined' && QIT.LS.LANG && typeof localStorage !== 'undefined') {
      localStorage.setItem(QIT.LS.LANG, lang);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', lang);
      var sel = document.getElementById('lang-select');
      if (sel) sel.value = lang;
      var settingsSel = document.getElementById('settings-lang');
      if (settingsSel) settingsSel.value = lang;
      applyTranslations();

      // Vẽ lại toàn bộ các view động
      if (typeof QIT.renderAllViews === 'function') {
        try {
          QIT.renderAllViews();
        } catch (e) {
          console.warn('renderAllViews error on setLang:', e);
        }
      }
      if (typeof QIT.renderAuditDashboard === 'function') {
        try {
          QIT.renderAuditDashboard();
        } catch (e) {}
      }

      // Nếu Modal cài đặt đang mở, render lại nội dung modal
      var settingsModal = document.getElementById('settings-modal');
      if (settingsModal && !settingsModal.classList.contains('hidden') && typeof QIT.renderSettingsModalContent === 'function') {
        try {
          QIT.renderSettingsModalContent();
        } catch (e) {}
      }

      // Cập nhật thanh trạng thái & thông tin phiên
      if (typeof QIT.updateStatusBar === 'function') {
        try {
          QIT.updateStatusBar();
        } catch (e) {}
      }
      QIT.bus.emit('i18n:changed', lang);
    }
  }
  function _t(key) {
    if (!key) return '';
    var dict = typeof QIT.I18N_DICT !== 'undefined' && QIT.I18N_DICT[currentLang] ? QIT.I18N_DICT[currentLang] : typeof QIT.I18N_DICT !== 'undefined' ? QIT.I18N_DICT.vi : null;
    var str = dict && dict[key] !== undefined ? dict[key] : typeof QIT.I18N_DICT !== 'undefined' && QIT.I18N_DICT.vi && QIT.I18N_DICT.vi[key] !== undefined ? QIT.I18N_DICT.vi[key] : key;
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      args[_key - 1] = arguments[_key];
    }
    if (args.length > 0 && typeof str === 'string') {
      args.forEach(function (arg, idx) {
        str = str.replace(new RegExp("\\{".concat(idx, "\\}"), 'g'), arg !== null && arg !== undefined ? arg : '');
      });
    }
    return str;
  }
  function applyTranslations() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = _t(key);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', _t(key));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', _t(key));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', _t(key));
    });
  }
  return {
    setLang: setLang,
    getLang: function getLang() {
      return currentLang;
    },
    _t: _t,
    applyTranslations: applyTranslations
  };
}();
QIT._t = function (key) {
  var _QIT$i18n;
  for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
    args[_key2 - 1] = arguments[_key2];
  }
  return (_QIT$i18n = QIT.i18n)._t.apply(_QIT$i18n, [key].concat(args));
};
})(window.QIT);
