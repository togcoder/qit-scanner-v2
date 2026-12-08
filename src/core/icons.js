(function (QIT) {
    'use strict';
    var pending = false;
    function decorate() {
        pending = false;
        document.querySelectorAll('[data-qit-click]').forEach(function (el) {
            if (!/^(BUTTON|INPUT|SELECT|A)$/.test(el.tagName) && !el.hasAttribute('tabindex')) {
                el.setAttribute('tabindex', '0');
                el.setAttribute('role', 'button');
            }
        });
        document.querySelectorAll('button').forEach(function (el) {
            var text = el.textContent.trim();
            if (!text && !el.querySelector('svg, [data-lucide]')) {
                var name = 'circle-ellipsis';
                var title = el.getAttribute('title') || '';
                if (/audio|thanh/i.test(el.id + title)) name = 'volume-2';
                if (/theme|sáng|tối/i.test(el.id + title)) name = 'sun-moon';
                if (/cài đặt|settings/i.test(title)) name = 'settings-2';
                var icon = document.createElement('i');
                icon.setAttribute('data-lucide', name);
                icon.setAttribute('aria-hidden', 'true');
                el.appendChild(icon);
            }
            if (!el.getAttribute('aria-label') && el.getAttribute('title')) {
                el.setAttribute('aria-label', el.getAttribute('title'));
            }
        });
        if (window.lucide && document.querySelector('[data-lucide]')) {
            window.lucide.createIcons({ attrs: { 'aria-hidden': 'true', 'focusable': 'false' } });
        }
    }
    document.addEventListener('DOMContentLoaded', function () {
        decorate();
        new MutationObserver(function (records) {
            if (pending || !records.some(function (r) { return r.addedNodes.length; })) return;
            pending = true;
            requestAnimationFrame(decorate);
        }).observe(document.body, { childList: true, subtree: true });
    });
    QIT.icons = { refresh: decorate };
})(window.QIT);
