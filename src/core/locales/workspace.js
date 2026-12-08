(function (QIT) {
    'use strict';
    var words = {
        vi: ['Lưu phiên', 'Mở phiên', 'Đã mở phiên làm việc', 'Bảng lệnh', 'Chế độ xưởng', 'Tìm lệnh?'],
        en: ['Save workspace', 'Open workspace', 'Workspace opened', 'Command palette', 'Shop floor mode', 'Search commands?'],
        ja: ['作業を保存', '作業を開く', '作業を開きました', 'コマンドパレット', '現場モード', 'コマンドを検索?'],
        zh: ['保存工作区', '打开工作区', '已打开工作区', '命令面板', '车间模式', '搜索命令?']
    };
    Object.keys(words).forEach(function (language) {
        ['workspace.save', 'workspace.open', 'workspace.opened', 'shortcut.palette', 'shortcut.shopfloor', 'shortcut.search'].forEach(function (key, i) {
            QIT.I18N_DICT[language][key] = words[language][i];
        });
    });
    var controls = {
        vi: ['Đóng', 'hoặc chọn phương thức nạp dữ liệu bên dưới:', 'Quét Sản Xuất', 'Gửi mã đối soát (Enter)', 'ĐỐI SOÁT', 'Mẫu thử nhanh:', '✓ PASS', '✕ FAIL', 'Serial Trần (T2)'],
        en: ['Close', 'or choose an import method below:', 'Live Production Scan', 'Submit barcode (Enter)', 'SCAN', 'Quick samples:', '✓ PASS', '✕ FAIL', 'Pure Serial (T2)'],
        ja: ['閉じる', 'または次の読み込み方法を選択:', '製造現場スキャン', 'コードを送信 (Enter)', '照合', 'テストサンプル:', '✓ PASS', '✕ FAIL', 'シリアルのみ (T2)'],
        zh: ['关闭', '或选择以下导入方式:', '产线实时扫描', '提交条码 (Enter)', '核对', '快速测试:', '✓ PASS', '✕ FAIL', '纯序列号 (T2)']
    };
    var keys = ['shortcut.close', 'hoặc chọn chế độ khởi động nhanh bên dưới:', ' Vào thẳng Quét Sản Xuất', 'Gửi mã đối soát (Enter)', 'ĐỐI SOÁT', 'Mẫu thử nhanh:', '✓ PASS', '✕ FAIL', ' Serial Trần (T2)'];
    Object.keys(controls).forEach(function (lang) { keys.forEach(function (key, i) { QIT.I18N_DICT[lang][key] = controls[lang][i]; }); });
})(window.QIT);
