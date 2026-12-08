/* Shared PNG serialization for chart reports and native/browser downloads. */
(function (QIT) {
    'use strict';
    QIT.exportChartPng = function (chart) {
        return chart.getDataURL({ type: 'png', pixelRatio: 2 });
    };
})(window.QIT);
