/* ECharts lifecycle: hidden panes defer drawing, observers follow their viewport. */
(function (QIT) {
    'use strict';
    function tokens() {
        var css = getComputedStyle(document.documentElement);
        function get(name) { return css.getPropertyValue(name).trim(); }
        return { ink: get('--ink-2'), line: get('--line'), surface: get('--surface'),
            accent: get('--accent'), fail: get('--st-critical'), mean: get('--ink'),
            palette: Array.apply(null, Array(12)).map(function (_, i) { return get('--group-slot-' + (i + 1)); }) };
    }
    function create(element, option, onClick) {
        if (!element || !window.echarts || !element.clientWidth || !element.clientHeight) return null;
        var existing = window.echarts.getInstanceByDom(element);
        if (existing) existing.dispose();
        var chart = window.echarts.init(element, null, { renderer: 'canvas' });
        var t = tokens();
        var base = {
            animation: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            animationDuration: 180,
            backgroundColor: t.surface,
            color: t.palette,
            textStyle: { color: t.ink, fontFamily: 'Outfit, Segoe UI, sans-serif' },
            grid: { left: 58, right: 58, top: 52, bottom: 76, containLabel: true },
            legend: { top: 8, textStyle: { color: t.ink } },
            tooltip: { trigger: 'axis', renderMode: 'richText', confine: true },
            toolbox: { right: 8, feature: { saveAsImage: { type: 'png', pixelRatio: 2 }, dataZoom: { yAxisIndex: 'none' }, restore: {} } },
            dataZoom: [{ type: 'inside', filterMode: 'none' }, { type: 'slider', height: 18, bottom: 8, borderColor: t.line }]
        };
        Object.keys(option).forEach(function (key) { base[key] = option[key]; });
        chart.setOption(base);
        if (onClick) chart.on('click', onClick);
        var observer = new ResizeObserver(function () { if (!chart.isDisposed()) chart.resize(); });
        observer.observe(element);
        var off = QIT.bus.on('theme:change', function () {
            if (chart.isDisposed()) return;
            var next = tokens();
            chart.setOption({ backgroundColor: next.surface, color: next.palette,
                textStyle: { color: next.ink }, legend: { textStyle: { color: next.ink } },
                xAxis: { axisLabel: { color: next.ink }, axisLine: { lineStyle: { color: next.line } } },
                yAxis: [{ axisLabel: { color: next.ink }, splitLine: { lineStyle: { color: next.line } } }, { axisLabel: { color: next.ink } }] });
        });
        return { instance: chart, destroy: function () { off(); observer.disconnect(); chart.dispose(); },
            png: function () { return chart.getDataURL({ type: 'png', pixelRatio: 2 }); } };
    }
    function category(element, labels, datasets, onClick) {
        if (!element || !window.echarts || !element.clientWidth || !element.clientHeight) return null;
        var t = tokens();
        return create(element, {
            xAxis: { type: 'category', data: labels, axisLabel: { color: t.ink, hideOverlap: true }, axisLine: { lineStyle: { color: t.line } } },
            yAxis: [{ type: 'value', axisLabel: { color: t.ink }, splitLine: { lineStyle: { color: t.line } } },
                { type: 'value', min: 0, max: 100, axisLabel: { color: t.ink, formatter: '{value}%' }, splitLine: { show: false } }],
            series: datasets.map(function (ds, i) {
                return { name: ds.label, type: ds.type || 'bar', data: ds.data,
                    yAxisIndex: ds.yAxisID === 'y1' ? 1 : 0,
                    stack: ds.stack || undefined, barMaxWidth: 56,
                    itemStyle: { color: t.palette[i % t.palette.length] },
                    lineStyle: { width: 2 }, symbolSize: 5 };
            })
        }, onClick);
    }
    QIT.chart = { create: create, category: category, tokens: tokens };
})(window.QIT);
