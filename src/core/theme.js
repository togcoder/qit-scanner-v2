/* core/theme.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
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
})(window.QIT);
