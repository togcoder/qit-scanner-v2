/* Accessible native table with bounded DOM and measured row groups (accordions). */
(function (QIT) {
    'use strict';
    function mount(tbody, options) {
        if (!tbody || !tbody.closest) return null;
        if (tbody.qitVirtual) tbody.qitVirtual.destroy();
        var viewport = tbody.closest('.table-wrapper') || tbody.parentNode.parentNode;
        var rows = options.rows || [], heights = {}, offsets = [], total = 0;
        var start = -1, end = -1, frame = 0, destroyed = false;
        var estimate = options.rowHeight || 48, overscan = options.overscan || 6;
        viewport.style.overflow = 'auto';
        if (!viewport.style.maxHeight) viewport.style.maxHeight = '420px';
        tbody.classList.add('virtual-tbody');
        function rebuild() {
            total = 0; offsets = [0];
            rows.forEach(function (_, i) { total += heights[i] || estimate; offsets.push(total); });
        }
        function locate(y) {
            var lo = 0, hi = rows.length;
            while (lo < hi) { var mid = (lo + hi) >>> 1; if (offsets[mid + 1] < y) lo = mid + 1; else hi = mid; }
            return lo;
        }
        function spacer(height, name) {
            return '<tr aria-hidden="true" data-v-spacer="' + name + '"><td colspan="' + options.columns + '" style="height:' + Math.max(0, height) + 'px;padding:0;border:0;line-height:0"></td></tr>';
        }
        function measure() {
            if (destroyed) return;
            var group = null, size = 0, changed = false;
            function finish() { if (group !== null && size > 0 && Math.abs((heights[group] || estimate) - size) > .5) { heights[group] = size; changed = true; } }
            Array.from(tbody.children).forEach(function (tr) {
                if (tr.hasAttribute('data-v-spacer')) return;
                if (tr.hasAttribute('data-vrow')) { finish(); group = Number(tr.getAttribute('data-vrow')); size = 0; }
                size += tr.getBoundingClientRect().height;
            });
            finish();
            if (changed) {
                rebuild();
                var top = tbody.querySelector('[data-v-spacer="top"] td');
                var bottom = tbody.querySelector('[data-v-spacer="bottom"] td');
                if (top) top.style.height = offsets[Math.max(0, start)] + 'px';
                if (bottom) bottom.style.height = Math.max(0, total - offsets[end]) + 'px';
            }
        }
        function render(force) {
            frame = 0;
            if (destroyed) return;
            if (!tbody.isConnected) { if (tbody.qitVirtual) tbody.qitVirtual.destroy(); return; }
            var head = tbody.parentNode.tHead;
            var y = Math.max(0, viewport.scrollTop - (head ? head.offsetHeight : 0));
            var first = Math.max(0, locate(y) - overscan);
            var last = Math.min(rows.length, locate(y + (viewport.clientHeight || 360)) + overscan + 1);
            if (!force && first === start && last === end) { measure(); return; }
            start = first; end = last;
            var html = spacer(offsets[first], 'top');
            for (var i = first; i < last; i++) {
                html += options.renderRow(rows[i], i).replace(/<tr\b/, '<tr data-vrow="' + i + '" aria-rowindex="' + (i + 2) + '"');
            }
            html += spacer(total - offsets[last], 'bottom');
            tbody.innerHTML = html;
            tbody.parentNode.setAttribute('aria-rowcount', rows.length + 1);
            measure();
        }
        function schedule() { if (!frame) frame = requestAnimationFrame(function () { render(false); }); }
        viewport.addEventListener('scroll', schedule, { passive: true });
        var resize = new ResizeObserver(schedule); resize.observe(viewport); resize.observe(tbody);
        rebuild(); render(true);
        var api = {
            setRows: function (next) { rows = next; heights = {}; start = end = -1; rebuild(); render(true); },
            sort: function (compare) { rows = rows.slice().sort(compare); api.setRows(rows); },
            filter: function (predicate) { api.setRows(options.rows.filter(predicate)); },
            copy: function (format) { return QIT.copyTextSafe(rows.map(format).join('\n')); },
            scrollTo: function (index) { viewport.scrollTop = offsets[index] || 0; render(true); },
            refresh: function () { render(true); },
            destroy: function () { destroyed = true; viewport.removeEventListener('scroll', schedule); resize.disconnect(); if (frame) cancelAnimationFrame(frame); tbody.qitVirtual = null; }
        };
        tbody.qitVirtual = api;
        return api;
    }
    QIT.VirtualTable = { mount: mount, clear: function (tbody) { if (tbody && tbody.qitVirtual) tbody.qitVirtual.destroy(); } };
})(window.QIT);
