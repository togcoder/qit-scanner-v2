(function (QIT) {
    'use strict';
    var previousFocus = null, selected = 0;
    var commands = [
        ['QUÉT SẢN XUẤT', function () { QIT.switchTab('scan'); }],
        ['KIỂM TRA DANH SÁCH', function () { QIT.switchTab('audit'); }],
        ['PHÂN TÍCH CHẤT LƯỢNG', function () { QIT.switchTab('analysis'); }],
        ['THÔNG SỐ ĐO & Cpk', function () { QIT.switchTab('parametric'); }],
        ['QUẢN LÝ TỆP & TRẠM ĐO', function () { QIT.switchTab('files'); }],
        ['Cài đặt hệ thống (ESC)', function () { QIT.openSettingsModal(); }],
        ['shortcut.shopfloor', function () { toggleShopFloor(); }],
        ['Chuyển đổi giao diện Sáng/Tối', function () { QIT.toggleTheme(); }],
        ['workspace.save', function () { QIT.workspace.saveFile(); }],
        ['workspace.open', function () { document.getElementById('workspace-file-input').click(); }],
        [' DỮ LIỆU MẪU', function () { QIT.loadBuiltInDemoKlippelLogs(); }]
    ];
    function modal() { return document.getElementById('command-palette'); }
    function close() {
        modal().classList.add('hidden');
        if (previousFocus && previousFocus.isConnected) previousFocus.focus();
    }
    function highlight(index) {
        var buttons = modal().querySelectorAll('[data-qit-click="paletteCommand"]');
        if (!buttons.length) return;
        selected = (index + buttons.length) % buttons.length;
        Array.from(buttons).forEach(function (button, i) { button.classList.toggle('active', i === selected); button.setAttribute('aria-selected', i === selected ? 'true' : 'false'); });
        buttons[selected].scrollIntoView({ block: 'nearest' });
    }
    function render() {
        var input = document.getElementById('command-search'), list = document.getElementById('command-results');
        var query = input.value.toLowerCase();
        list.textContent = '';
        commands.forEach(function (command, index) {
            var label = QIT._t(command[0]);
            if (label.toLowerCase().indexOf(query) < 0) return;
            var button = document.createElement('button');
            button.className = 'command-result';
            button.textContent = label;
            button.setAttribute('data-qit-click', 'paletteCommand');
            button.setAttribute('data-qit-arg-0', index);
            button.setAttribute('role', 'option');
            list.appendChild(button);
        });
        highlight(0);
    }
    function open() {
        previousFocus = document.activeElement;
        modal().classList.remove('hidden');
        document.getElementById('command-search').value = '';
        render(); document.getElementById('command-search').focus();
    }
    function toggleShopFloor() {
        var enabled = !document.body.classList.contains('shop-floor');
        document.body.classList.toggle('shop-floor', enabled);
        var button = document.getElementById('shop-floor-toggle');
        if (button) button.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        if (enabled) QIT.switchTab('scan');
        window.dispatchEvent(new Event('resize'));
        QIT.bus.emit('display:shopfloor', enabled);
    }
    QIT.actions.paletteOpen = open;
    QIT.actions.paletteClose = close;
    QIT.actions.shopFloor = toggleShopFloor;
    QIT.actions.paletteCommand = function (el, event, arg) {
        var command = commands[Number(arg(0))];
        if (command) { close(); command[1](); }
    };
    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('command-search').addEventListener('input', render);
    });
    document.addEventListener('keydown', function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault(); open(); return;
        }
        if (!modal().classList.contains('hidden')) {
            if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close(); }
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); highlight(selected + (event.key === 'ArrowDown' ? 1 : -1)); }
            if (event.key === 'Enter' && event.target.id === 'command-search') {
                event.preventDefault(); var active = modal().querySelector('.command-result.active'); if (active) active.click();
            }
            if (event.key === 'Tab') {
                var focusable = Array.from(modal().querySelectorAll('button,input'));
                var i = focusable.indexOf(document.activeElement), last = focusable.length - 1;
                if (event.shiftKey && i <= 0) { event.preventDefault(); focusable[last].focus(); }
                else if (!event.shiftKey && i === last) { event.preventDefault(); focusable[0].focus(); }
            }
            return;
        }
        if (event.altKey && event.key.toLowerCase() === 's') { event.preventDefault(); toggleShopFloor(); }
        if (event.ctrlKey && /^[1-5]$/.test(event.key)) { event.preventDefault(); commands[Number(event.key)-1][1](); }
    });
    QIT.shortcuts = { open: open, close: close, toggleShopFloor: toggleShopFloor };
})(window.QIT);
