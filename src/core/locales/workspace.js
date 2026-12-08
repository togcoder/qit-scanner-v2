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
})(window.QIT);
