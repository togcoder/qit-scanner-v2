/* One delegated router for static controls and controls created by any tab. */
(function (QIT) {
    'use strict';
    function dispatch(event) {
        var el = event.target;
        while (el && el !== document) {
            if (el.getAttribute) {
                var id = el.getAttribute('data-qit-' + event.type);
                if (id && QIT.actions && QIT.actions[id] && !el.disabled) {
                    (function (target) {
                        QIT.actions[id](target, event, function (index) {
                            return target.getAttribute('data-qit-arg-' + index);
                        });
                    })(el);
                    if (event.cancelBubble) return;
                }
            }
            el = el.parentNode;
        }
    }
    ['click', 'input', 'change'].forEach(function (type) {
        document.addEventListener(type, dispatch);
    });
    document.addEventListener('keydown', function (event) {
        var el = event.target;
        if ((event.key === 'Enter' || event.key === ' ') &&
            el.getAttribute && el.hasAttribute('data-qit-click') &&
            !/^(BUTTON|INPUT|SELECT|TEXTAREA|A|SUMMARY)$/.test(el.tagName)) {
            event.preventDefault();
            el.click();
        }
    });
    QIT.dom = { dispatch: dispatch };
})(window.QIT);
