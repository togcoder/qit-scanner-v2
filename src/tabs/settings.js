(function (QIT) {
"use strict";
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* ════════════ MODAL CÀI ĐẶT HỆ THỐNG TOÀN DIỆN (SETTINGS MODAL V2 PRO) ════════════ */
QIT.currentSettingsSubTab = 'display';
// 'display' | 'shifts' | 'matcher' | 'audio' | 'cpk' | 'aliases' | 'backup'
QIT.aliasFilterKeyword = '';
QIT.openSettingsModal = function () {
  var modal = document.getElementById('settings-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  QIT.renderSettingsModalContent();
};
QIT.closeSettingsModal = function () {
  var modal = document.getElementById('settings-modal');
  if (modal) modal.classList.add('hidden');
  if (QIT.currentTab === 'scan' || QIT.currentTab === 'audit') {
    QIT.focusActiveScanInput();
  }
};
QIT.switchSettingsSubTab = function (subTabId) {
  QIT.currentSettingsSubTab = subTabId;
  QIT.renderSettingsModalContent();
};
QIT.renderSettingsModalContent = function () {
  var bodyContainer = document.getElementById('settings-modal-body');
  if (!bodyContainer) return;
  document.querySelectorAll('.settings-nav-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-subtab') === QIT.currentSettingsSubTab);
  });
  var html = '';
  if (QIT.currentSettingsSubTab === 'display') {
    html = "\n            <div class=\"settings-pane-content\">\n                <h4 class=\"settings-sec-title\">".concat(QIT._t(' TÙY CHỈNH GIAO DIỆN & THU PHÓNG (ZOOM)'), "</h4>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Chủ Đề Giao Diện (Theme)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Chuyển đổi giữa chế độ Tối (Dark Lab) và chế độ Sáng (Light Office).'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:8px;\">\n                        <button class=\"btn btn-sm ").concat(!document.body.classList.contains('light-theme') ? 'btn-primary' : 'btn-secondary', "\" data-qit-click=\"a130\">\n                             Dark Lab\n                        </button>\n                        <button class=\"btn btn-sm ").concat(document.body.classList.contains('light-theme') ? 'btn-primary' : 'btn-secondary', "\" data-qit-click=\"a131\">\n                             Light Office\n                        </button>\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Tỷ Lệ Thu Phóng Giao Diện (UI Zoom Scale)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Điều chỉnh kích thước phông chữ và toàn bộ khung giao diện (80% – 150%).'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"min-width:220px;\">\n                        <div style=\"display:flex; justify-content:space-between; font-weight:700; font-size:12px; margin-bottom:4px;\">\n                            <span>").concat(QIT._t('Thu Phóng:'), "</span>\n                            <span id=\"zoom-val-label\" style=\"color:var(--accent-blue);\">").concat(QIT.CFG.UI_ZOOM || 100, "%</span>\n                        </div>\n                        <input type=\"range\" min=\"80\" max=\"150\" step=\"5\" value=\"").concat(QIT.CFG.UI_ZOOM || 100, "\" style=\"width:100%; cursor:pointer;\" data-qit-input=\"a132\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Mật Độ Bảng Dữ Liệu (Table Density)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Khoảng cách giữa các dòng trong bảng số liệu đo, Đối soát và Pareto.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <select class=\"settings-select\" data-qit-change=\"a133\">\n                            <option value=\"compact\" ").concat(QIT.CFG.TABLE_DENSITY === 'compact' ? 'selected' : '', ">").concat(QIT._t('Thu gọn (Compact)'), "</option>\n                            <option value=\"comfortable\" ").concat(QIT.CFG.TABLE_DENSITY === 'comfortable' ? 'selected' : '', ">").concat(QIT._t('Vừa phải (Comfortable)'), "</option>\n                            <option value=\"spacious\" ").concat(QIT.CFG.TABLE_DENSITY === 'spacious' ? 'selected' : '', ">").concat(QIT._t('Rộng rãi (Spacious)'), "</option>\n                        </select>\n                    </div>\n                </div>\n            </div>\n        ");
  } else if (QIT.currentSettingsSubTab === 'shifts') {
    var _QIT$CFG$SHIFT_1_STAR, _QIT$CFG$SHIFT_1_END, _QIT$CFG$SHIFT_2_STAR, _QIT$CFG$SHIFT_2_END, _QIT$CFG$SHIFT_3_STAR, _QIT$CFG$SHIFT_3_END;
    html = "\n            <div class=\"settings-pane-content\">\n                <h4 class=\"settings-sec-title\">".concat(QIT._t(' CẤU HÌNH CA SẢN XUẤT (PRODUCTION SHIFTS)'), "</h4>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Chế Độ Phân Chia Ca'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Chọn chế độ 3 ca (8 tiếng/ca), 2 ca (12 tiếng/ca) hoặc tùy chỉnh khung giờ.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <select class=\"settings-select\" data-qit-change=\"a134\">\n                            <option value=\"3_SHIFTS\" ").concat(QIT.CFG.SHIFT_MODE === '3_SHIFTS' ? 'selected' : '', ">").concat(QIT._t('3 Ca Sản Xuất (8h/ca)'), "</option>\n                            <option value=\"2_SHIFTS\" ").concat(QIT.CFG.SHIFT_MODE === '2_SHIFTS' ? 'selected' : '', ">").concat(QIT._t('2 Ca Ngày / Đêm (12h/ca)'), "</option>\n                            <option value=\"CUSTOM\" ").concat(QIT.CFG.SHIFT_MODE === 'CUSTOM' ? 'selected' : '', ">").concat(QIT._t('Tùy Chỉnh Giờ Từng Ca'), "</option>\n                        </select>\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Ca 1 / Ca Ngày: Tên & Khung Giờ'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Giờ bắt đầu và kết thúc của ca 1.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:8px; align-items:center;\">\n                        <input type=\"text\" class=\"settings-input\" style=\"width:140px;\" value=\"").concat(QIT.escapeHtml(QIT.CFG.SHIFT_1_NAME || 'Ca 1 (06:00 - 14:00)'), "\" data-qit-change=\"a135\">\n                        <input type=\"number\" min=\"0\" max=\"23\" class=\"settings-input\" style=\"width:55px;\" value=\"").concat((_QIT$CFG$SHIFT_1_STAR = QIT.CFG.SHIFT_1_START) !== null && _QIT$CFG$SHIFT_1_STAR !== void 0 ? _QIT$CFG$SHIFT_1_STAR : 6, "\" data-qit-change=\"a136\">h\n                        <span>-</span>\n                        <input type=\"number\" min=\"0\" max=\"23\" class=\"settings-input\" style=\"width:55px;\" value=\"").concat((_QIT$CFG$SHIFT_1_END = QIT.CFG.SHIFT_1_END) !== null && _QIT$CFG$SHIFT_1_END !== void 0 ? _QIT$CFG$SHIFT_1_END : 14, "\" data-qit-change=\"a137\">h\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Ca 2 / Ca Chiều / Ca Đêm: Tên & Khung Giờ'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Giờ bắt đầu và kết thúc của ca 2.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:8px; align-items:center;\">\n                        <input type=\"text\" class=\"settings-input\" style=\"width:140px;\" value=\"").concat(QIT.escapeHtml(QIT.CFG.SHIFT_2_NAME || 'Ca 2 (14:00 - 22:00)'), "\" data-qit-change=\"a138\">\n                        <input type=\"number\" min=\"0\" max=\"23\" class=\"settings-input\" style=\"width:55px;\" value=\"").concat((_QIT$CFG$SHIFT_2_STAR = QIT.CFG.SHIFT_2_START) !== null && _QIT$CFG$SHIFT_2_STAR !== void 0 ? _QIT$CFG$SHIFT_2_STAR : 14, "\" data-qit-change=\"a139\">h\n                        <span>-</span>\n                        <input type=\"number\" min=\"0\" max=\"23\" class=\"settings-input\" style=\"width:55px;\" value=\"").concat((_QIT$CFG$SHIFT_2_END = QIT.CFG.SHIFT_2_END) !== null && _QIT$CFG$SHIFT_2_END !== void 0 ? _QIT$CFG$SHIFT_2_END : 22, "\" data-qit-change=\"a140\">h\n                    </div>\n                </div>\n\n                ").concat(QIT.CFG.SHIFT_MODE !== '2_SHIFTS' ? "\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">".concat(QIT._t('Ca 3 / Ca Đêm: Tên & Khung Giờ'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Giờ bắt đầu và kết thúc của ca 3 (vắt qua nửa đêm).'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:8px; align-items:center;\">\n                        <input type=\"text\" class=\"settings-input\" style=\"width:140px;\" value=\"").concat(QIT.escapeHtml(QIT.CFG.SHIFT_3_NAME || 'Ca 3 (22:00 - 06:00)'), "\" data-qit-change=\"a141\">\n                        <input type=\"number\" min=\"0\" max=\"23\" class=\"settings-input\" style=\"width:55px;\" value=\"").concat((_QIT$CFG$SHIFT_3_STAR = QIT.CFG.SHIFT_3_START) !== null && _QIT$CFG$SHIFT_3_STAR !== void 0 ? _QIT$CFG$SHIFT_3_STAR : 22, "\" data-qit-change=\"a142\">h\n                        <span>-</span>\n                        <input type=\"number\" min=\"0\" max=\"23\" class=\"settings-input\" style=\"width:55px;\" value=\"").concat((_QIT$CFG$SHIFT_3_END = QIT.CFG.SHIFT_3_END) !== null && _QIT$CFG$SHIFT_3_END !== void 0 ? _QIT$CFG$SHIFT_3_END : 6, "\" data-qit-change=\"a143\">h\n                    </div>\n                </div>\n                ") : '', "\n            </div>\n        ");
  } else if (QIT.currentSettingsSubTab === 'matcher') {
    html = "\n            <div class=\"settings-pane-content\">\n                <h4 class=\"settings-sec-title\">".concat(QIT._t(' CẤU HÌNH QUÉT MÃ VẠCH & KIỂM SOÁT GROUP (MATCHER & AUDIT)'), "</h4>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Độ Dài Mã Quét Tối Thiểu (Min Scan Length)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Từ chối các chuỗi quét ngẫu nhiên ngắn hơn ngưỡng này để tránh lỗi quét nhầm.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"number\" min=\"1\" max=\"20\" value=\"").concat(QIT.CFG.MIN_SCAN_LEN, "\" class=\"settings-input\" style=\"width:80px;\" data-qit-change=\"a144\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Phạm Vi Quét Đối Soát Danh Sách (Audit Scan Scope)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Chọn Khóa Theo Group khi đóng từng kiện để hệ thống cảnh báo nếu công nhân quét nhầm hàng của kiện khác.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <select class=\"settings-select\" data-qit-change=\"a145\">\n                            <option value=\"GLOBAL\" ").concat(QIT.auditState.scanScope === 'GLOBAL' ? 'selected' : '', ">").concat(QIT._t(' Tự động định tuyến mọi Group'), "</option>\n                            <option value=\"ACTIVE\" ").concat(QIT.auditState.scanScope === 'ACTIVE' ? 'selected' : '', ">").concat(QIT._t(' Khóa riêng trong Group đang chọn'), "</option>\n                        </select>\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Chốt Chặn Chất Lượng Xuất Kho (Outgoing Quality Gate)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Cảnh báo còi đỏ nếu mã quét có trong danh sách xuất kho nhưng bị FAIL trong tệp Klippel QC Log.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"checkbox\" ").concat(QIT.auditState.warnOnKlippelFail ? 'checked' : '', " data-qit-change=\"a146\" class=\"settings-checkbox\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Tự Động Cắt Khoảng Trắng (Auto Trim)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Loại bỏ khoảng trắng thừa đầu/cuối chuỗi do máy quét mã vạch gửi kèm.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"checkbox\" ").concat(QIT.CFG.TRIM_SCAN_WHITESPACE ? 'checked' : '', " data-qit-change=\"a147\" class=\"settings-checkbox\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Cho Phép Khớp Ngược (Reverse Match)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Cho phép mã quét ngắn hơn ID trong danh sách đối soát (chỉ dùng khi mã quét là tiền tố rút gọn).'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"checkbox\" ").concat(QIT.CFG.ALLOW_REVERSE_MATCH ? 'checked' : '', " data-qit-change=\"a148\" class=\"settings-checkbox\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Tự Động Lọc Tiền Tố / Hậu Tố Cố Định'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t("Ví dụ bỏ tiền tố 'DUT_' hoặc hậu tố '.kdbx' nếu mã quét có kèm ký tự thừa."), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:8px;\">\n                        <input type=\"text\" placeholder=\"").concat(QIT._t('Tiền tố...'), "\" value=\"").concat(QIT.escapeHtml(QIT.CFG.AUTO_TRIM_PREFIX || ''), "\" class=\"settings-input\" style=\"width:90px;\" data-qit-change=\"a149\">\n                        <input type=\"text\" placeholder=\"").concat(QIT._t('Hậu tố...'), "\" value=\"").concat(QIT.escapeHtml(QIT.CFG.AUTO_TRIM_SUFFIX || ''), "\" class=\"settings-input\" style=\"width:90px;\" data-qit-change=\"a150\">\n                    </div>\n                </div>\n            </div>\n        ");
  } else if (QIT.currentSettingsSubTab === 'audio') {
    html = "\n            <div class=\"settings-pane-content\">\n                <h4 class=\"settings-sec-title\">".concat(QIT._t(' ÂM THANH CẢNH BÁO & GIỌNG NÓI (AUDIO & SPEECH TTS)'), "</h4>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Âm Lượng Thông Báo:'), " <span id=\"modal-volume-val\" style=\"color:var(--accent-blue);\">").concat(Math.round(QIT.audioVolume * 100), "%</span></div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Điều chỉnh âm lượng còi báo hiệu khi quét mã trong xưởng ồn.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"min-width:200px;\">\n                        <input type=\"range\" min=\"0\" max=\"200\" value=\"").concat(Math.round(QIT.audioVolume * 100), "\" style=\"width:100%; cursor:pointer;\" data-qit-input=\"a151\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Đọc Giọng Nói Tiếng Việt (Voice TTS Alerts)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Tự động phát âm thanh giọng nói: Đạt, Lỗi, Không tìm thấy khi quét xong.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"checkbox\" ").concat(QIT.CFG.VOICE_ALERTS_ENABLED ? 'checked' : '', " data-qit-change=\"a152\" class=\"settings-checkbox\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Nghe Thử Các Âm Thanh Hệ Thống'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Kiểm tra bộ tổng hợp âm thanh Web Audio API.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:6px; flex-wrap:wrap;\">\n                        <button class=\"btn btn-sm btn-success\" data-qit-click=\"a153\">\u2713 PASS</button>\n                        <button class=\"btn btn-sm btn-danger\" data-qit-click=\"a154\">\u2715 FAIL</button>\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a155\">? NOT FOUND</button>\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a156\"> DUPLICATE</button>\n                    </div>\n                </div>\n            </div>\n        ");
  } else if (QIT.currentSettingsSubTab === 'cpk') {
    html = "\n            <div class=\"settings-pane-content\">\n                <h4 class=\"settings-sec-title\">".concat(QIT._t(' NĂNG LỰC QUY TRÌNH (CPK) & CHUẨN SPC'), "</h4>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Nguồn Dữ Liệu Tính Cpk (SPC Standard Data Filter)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Khuyến nghị chọn Chỉ SP Đạt để loại bỏ các lỗi ngoại lai (hở mạch, rời loa) làm sai lệch độ biến thiên chuẩn tự nhiên của quy trình.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <select class=\"settings-select\" data-qit-change=\"a157\">\n                            <option value=\"PASS_ONLY\" ").concat(QIT.CFG.CPK_DATA_FILTER === 'PASS_ONLY' ? 'selected' : '', ">").concat(QIT._t('Chỉ SP ĐẠT (Chuẩn SPC Klippel)'), "</option>\n                            <option value=\"ALL\" ").concat(QIT.CFG.CPK_DATA_FILTER === 'ALL' ? 'selected' : '', ">").concat(QIT._t('Toàn Bộ Sản Phẩm (Tất cả)'), "</option>\n                            <option value=\"TRIMMED_3SIGMA\" ").concat(QIT.CFG.CPK_DATA_FILTER === 'TRIMMED_3SIGMA' ? 'selected' : '', ">").concat(QIT._t('Lọc Dị Biệt 3-Sigma Trimming'), "</option>\n                        </select>\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Ngưỡng Tách Chu Kỳ Sản Xuất (Time Gap Threshold)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Khoảng cách thời gian giữa 2 lần đo của cùng 1 serial để phân tách thành sự kiện mới (phút).'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"number\" min=\"0\" value=\"").concat(QIT.currentGapThreshold, "\" class=\"settings-input\" style=\"width:110px;\" data-qit-change=\"a158\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Tiêu Chuẩn Đánh Giá Cpk (Cpk Benchmarks)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Ngưỡng quy chuẩn Cpk Đạt năng lực và Cpk Xuất sắc (6-Sigma).'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\" style=\"display:flex; gap:8px; align-items:center;\">\n                        <span style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT._t('Đạt:'), "</span>\n                        <input type=\"number\" step=\"0.01\" value=\"").concat(QIT.CFG.CPK_CAPABLE, "\" class=\"settings-input\" style=\"width:70px;\" data-qit-change=\"a159\">\n                        <span style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT._t('Xuất sắc:'), "</span>\n                        <input type=\"number\" step=\"0.01\" value=\"").concat(QIT.CFG.CPK_EXCELLENT, "\" class=\"settings-input\" style=\"width:70px;\" data-qit-change=\"a160\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Biên Độ Cảnh Báo Cận Biên (Near-Fail Margin %)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('% khoảng dung sai tính từ mép LSL/USL để đưa ra cảnh báo sớm cho kỹ sư.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"number\" min=\"1\" max=\"30\" value=\"").concat(QIT.CFG.NEAR_FAIL_MARGIN_PCT, "\" class=\"settings-input\" style=\"width:80px;\" data-qit-change=\"a161\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Chế Độ Gộp Combo Lỗi Pareto (A + B)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Gộp các sản phẩm dính đồng thời nhiều lỗi thành một danh mục lỗi tổng hợp riêng biệt.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"checkbox\" ").concat(QIT.comboErrorMode ? 'checked' : '', " data-qit-change=\"a162\" class=\"settings-checkbox\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Tự Động Tìm File Summary Khi Nạp Thư Mục'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Tự động quét các thư mục con và chỉ nạp các file nhật ký chứa chữ Summary.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <input type=\"checkbox\" ").concat(QIT.CFG.AUTO_FILTER_SUMMARY_ONLY !== false ? 'checked' : '', " data-qit-change=\"a163\" class=\"settings-checkbox\">\n                    </div>\n                </div>\n            </div>\n        ");
  } else if (QIT.currentSettingsSubTab === 'aliases') {
    html = "\n            <div class=\"settings-pane-content\">\n                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;\">\n                    <div>\n                        <h4 class=\"settings-sec-title\" style=\"margin:0;\">".concat(QIT._t(' QUẢN LÝ TÊN GỌI LỖI (ERROR ALIASES & HIDING)'), "</h4>\n                        <div style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT._t('Đổi mã kỹ thuật của máy thành tên tiếng Việt dễ hiểu. Hỗ trợ ký tự đặc biệt (/ & () Ω °C).'), "</div>\n                    </div>\n                    <div style=\"display:flex; gap:6px;\">\n                        <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a164\">").concat(QIT._t(' Xuất Alias JSON'), "</button>\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a165\">").concat(QIT._t(' Nạp Alias JSON'), "</button>\n                        <input type=\"file\" id=\"import-alias-file\" accept=\".json\" style=\"display:none;\" data-qit-change=\"a166\">\n                        <button class=\"btn btn-sm btn-outline-danger\" data-qit-click=\"a167\">").concat(QIT._t(' Mặc Định'), "</button>\n                    </div>\n                </div>\n\n                <div style=\"margin-bottom:10px;\">\n                    <input type=\"text\" placeholder=\"").concat(QIT._t(' Tìm kiếm thông số lỗi...'), "\" value=\"").concat(QIT.escapeHtml(QIT.aliasFilterKeyword), "\" class=\"settings-input\" style=\"width:100%;\" data-qit-input=\"a168\">\n                </div>\n\n                <div class=\"table-wrapper\" style=\"max-height:300px; overflow-y:auto;\">\n                    <table class=\"data-table\">\n                        <thead>\n                            <tr>\n                                <th>").concat(QIT._t('Mã Lỗi Kỹ Thuật (Log Header)'), "</th>\n                                <th>").concat(QIT._t('Tên Hiển Thị Tùy Chỉnh (Alias)'), "</th>\n                                <th style=\"width:80px; text-align:center;\">").concat(QIT._t('Ẩn Lỗi'), "</th>\n                            </tr>\n                        </thead>\n                        <tbody>\n                            ").concat(QIT.renderFilteredAliasRows(), "\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n        ");
  } else if (QIT.currentSettingsSubTab === 'backup') {
    html = "\n            <div class=\"settings-pane-content\">\n                <h4 class=\"settings-sec-title\">".concat(QIT._t(' SAO LƯU, KHÔI PHỤC & QUẢN TRỊ DỮ LIỆU'), "</h4>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Xuất Cấu Hình Toàn Bộ (Backup Configuration)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Lưu toàn bộ tên Alias lỗi, ngưỡng Cpk, âm thanh và cài đặt ra tệp .json để mang sang máy tính khác.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <button class=\"btn btn-sm btn-primary\" data-qit-click=\"a169\">").concat(QIT._t(' Tải Tệp Cấu Hình .JSON'), "</button>\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Khôi Phục Cấu Hình (Restore Configuration)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Nạp lại tệp cấu hình .json đã sao lưu trước đó.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <button class=\"btn btn-sm btn-secondary\" data-qit-click=\"a170\">").concat(QIT._t(' Chọn Tệp .JSON'), "</button>\n                        <input type=\"file\" id=\"import-config-file\" accept=\".json\" style=\"display:none;\" data-qit-change=\"a171\">\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Xóa Lịch Sử Quét Phiên (Clear Scan History)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Làm trống danh sách các lần quét gần nhất ở màn hình chính.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <button class=\"btn btn-sm btn-outline-danger\" data-qit-click=\"a32\">").concat(QIT._t(' Xóa Lịch Sử Quét'), "</button>\n                    </div>\n                </div>\n\n                <div class=\"setting-row\">\n                    <div class=\"setting-info\">\n                        <div class=\"setting-name\">").concat(QIT._t('Khôi Phục Cài Đặt Gốc (Factory Reset)'), "</div>\n                        <div class=\"setting-desc\">").concat(QIT._t('Xóa toàn bộ cấu hình đã tùy chỉnh và đưa hệ thống về trạng thái ban đầu của nhà sản xuất.'), "</div>\n                    </div>\n                    <div class=\"setting-ctrl\">\n                        <button class=\"btn btn-sm btn-danger\" data-qit-click=\"a172\">").concat(QIT._t(' Khôi Phục Gốc'), "</button>\n                    </div>\n                </div>\n            </div>\n        ");
  }
  bodyContainer.innerHTML = html;
};
QIT.onZoomSliderChange = function (val) {
  var num = parseInt(val, 10);
  var label = document.getElementById('zoom-val-label');
  if (label) label.textContent = num + '%';
  QIT.applyUiZoom(num);
};
QIT.updateCfgNum = function (key, val) {
  var n = parseFloat(val);
  if (!isNaN(n)) {
    QIT.CFG[key] = n;
    QIT.saveCustomConfig();
    QIT.applyFileFiltersAndRecalculate();
    QIT.showToast(QIT._t('✓ Đã cập nhật {0}: {1}', key, n), 'success');
  }
};
QIT.updateCfgBool = function (key, val) {
  QIT.CFG[key] = !!val;
  QIT.saveCustomConfig();
  QIT.applyFileFiltersAndRecalculate();
  QIT.showToast(QIT._t('✓ Đã {0} {1}', val ? QIT._t('bật') : QIT._t('tắt'), key), 'info');
};
QIT.updateCfgStr = function (key, val) {
  QIT.CFG[key] = String(val || '').trim();
  QIT.saveCustomConfig();
  QIT.showToast(QIT._t('✓ Đã lưu {0}', key), 'info');
};
QIT.onAliasSearchInput = function (val) {
  QIT.aliasFilterKeyword = String(val || '').toLowerCase().trim();
  var tbody = document.querySelector('.settings-pane-content table tbody');
  if (tbody) tbody.innerHTML = QIT.renderFilteredAliasRows();
};
QIT.renderFilteredAliasRows = function () {
  if (QIT.allKnownErrors.size === 0) {
    return "<tr><td colspan=\"3\" style=\"text-align:center; color:var(--text-muted); padding:16px;\">".concat(QIT._t('Chưa phát hiện danh mục lỗi nào trong các tệp đã nạp'), "</td></tr>");
  }
  var html = '';
  QIT.allKnownErrors.forEach(function (errName) {
    if (QIT.aliasFilterKeyword && !errName.toLowerCase().includes(QIT.aliasFilterKeyword) && !(QIT.errorAliases[errName] || '').toLowerCase().includes(QIT.aliasFilterKeyword)) {
      return;
    }
    var alias = QIT.errorAliases[errName] || '';
    var isHidden = !!QIT.hiddenErrors[errName];
    html += "\n            <tr>\n                <td style=\"font-weight:700; font-family:var(--font-mono); font-size:12px;\">".concat(QIT.escapeHtml(errName), "</td>\n                <td>\n                    <input type=\"text\" value=\"").concat(QIT.escapeHtml(alias), "\" placeholder=\"").concat(QIT.escapeHtml(errName), "\" data-qit-change=\"a173\" data-qit-arg-0=\"").concat(QIT.escapeHtml(errName), "\" class=\"settings-input\" style=\"width:100%;\">\n                </td>\n                <td style=\"text-align:center;\">\n                    <input type=\"checkbox\" ").concat(isHidden ? 'checked' : '', " data-qit-change=\"a174\" data-qit-arg-0=\"").concat(QIT.escapeHtml(errName), "\" class=\"settings-checkbox\" title=\"").concat(QIT._t('Ẩn lỗi này khỏi đánh giá FPY'), "\">\n                </td>\n            </tr>\n        ");
  });
  return html || "<tr><td colspan=\"3\" style=\"text-align:center; color:var(--text-muted); padding:16px;\">".concat(QIT._t('Không tìm thấy lỗi khớp với từ khóa tìm kiếm'), "</td></tr>");
};
QIT.saveErrorAlias = function (rawErr, aliasVal) {
  if (!rawErr) return;
  var cleanAlias = String(aliasVal || '').trim();
  if (cleanAlias) {
    QIT.errorAliases[rawErr] = cleanAlias;
  } else {
    delete QIT.errorAliases[rawErr];
  }
  try {
    localStorage.setItem(QIT.LS.ALIASES, JSON.stringify(QIT.errorAliases));
  } catch (e) {}
  QIT.applyFileFiltersAndRecalculate();
  QIT.showToast(QIT._t('✓ Đã lưu tên gọi: {0}', QIT.getMappedName(rawErr)), 'success');
};
QIT.toggleHideError = function (rawErr, isHidden) {
  if (!rawErr) return;
  if (isHidden) {
    QIT.hiddenErrors[rawErr] = true;
  } else {
    delete QIT.hiddenErrors[rawErr];
  }
  try {
    localStorage.setItem(QIT.LS.HIDDEN, JSON.stringify(QIT.hiddenErrors));
  } catch (e) {}
  QIT.applyFileFiltersAndRecalculate();
  QIT.showToast(QIT._t('✓ Đã {0} lỗi: {1}', isHidden ? QIT._t('ẩn') : QIT._t('hiện'), rawErr), 'info');
};
QIT.resetAllAliases = function () {
  QIT.openAppDialog({
    title: QIT._t(' Khôi Phục Alias Mặc Định'),
    message: QIT._t('Bạn có chắc muốn xóa toàn bộ tên gọi tùy chỉnh (Aliases) và danh sách ẩn lỗi về mặc định?'),
    confirmText: QIT._t('Khôi Phục Mặc Định'),
    danger: true,
    onConfirm: function onConfirm() {
      QIT.errorAliases = {};
      QIT.hiddenErrors = {};
      try {
        localStorage.removeItem(QIT.LS.ALIASES);
        localStorage.removeItem(QIT.LS.HIDDEN);
      } catch (e) {}
      QIT.applyFileFiltersAndRecalculate();
      QIT.renderSettingsModalContent();
      QIT.showToast(QIT._t('✓ Đã khôi phục Alias mặc định'), 'info');
    }
  });
};
QIT.updateGapThreshold = function (val) {
  var num = parseInt(val, 10);
  if (!isNaN(num) && num >= 0) {
    QIT.currentGapThreshold = num;
    QIT.CFG.GAP_THRESHOLD_MIN = num;
    QIT.saveCustomConfig();
    QIT.applyFileFiltersAndRecalculate();
    QIT.showToast(QIT._t('✓ Đã cập nhật chu kỳ: {0} phút', num), 'success');
  }
};
QIT.toggleComboMode = function (enabled) {
  QIT.comboErrorMode = !!enabled;
  try {
    localStorage.setItem(QIT.LS.COMBO, JSON.stringify(QIT.comboErrorMode));
  } catch (e) {}
  QIT.applyFileFiltersAndRecalculate();
  QIT.showToast(QIT._t('✓ Đã {0} chế độ gộp Combo lỗi', enabled ? QIT._t('bật') : QIT._t('tắt')), 'info');
};
QIT.exportAliasesJSON = function () {
  var dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(QIT.errorAliases, null, 2));
  var a = document.createElement('a');
  a.href = dataStr;
  a.download = "QIT_Error_Aliases_".concat(QIT.toLocalDateStr(new Date()), ".json");
  a.click();
  QIT.showToast(QIT._t('✓ Đã xuất tệp Alias JSON'), 'success');
};
QIT.importAliasesJSON = function (e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (evt) {
    try {
      var imported = JSON.parse(evt.target.result);
      if (_typeof(imported) === 'object') {
        Object.assign(QIT.errorAliases, imported);
        localStorage.setItem(QIT.LS.ALIASES, JSON.stringify(QIT.errorAliases));
        QIT.applyFileFiltersAndRecalculate();
        QIT.renderSettingsModalContent();
        QIT.showToast(QIT._t(' Đã nạp danh sách Alias thành công!'), 'success');
      }
    } catch (err) {
      QIT.showToast(QIT._t(' Tệp JSON không hợp lệ'), 'error');
    }
  };
  reader.readAsText(file);
};
QIT.exportFullConfigJSON = function () {
  var fullConfig = {
    config: QIT.CFG,
    aliases: QIT.errorAliases,
    hiddenErrors: QIT.hiddenErrors,
    volume: QIT.audioVolume,
    theme: localStorage.getItem(QIT.LS.THEME) || 'dark',
    lang: localStorage.getItem(QIT.LS.LANG) || 'vi'
  };
  var dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(fullConfig, null, 2));
  var a = document.createElement('a');
  a.href = dataStr;
  a.download = "QIT_Full_Settings_Backup_".concat(QIT.toLocalDateStr(new Date()), ".json");
  a.click();
  QIT.showToast(QIT._t('✓ Đã tải tệp sao lưu cấu hình toàn diện'), 'success');
};
QIT.importFullConfigJSON = function (e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (evt) {
    try {
      var obj = JSON.parse(evt.target.result);
      if (obj.config) Object.assign(QIT.CFG, obj.config);
      if (obj.aliases) Object.assign(QIT.errorAliases, obj.aliases);
      if (obj.hiddenErrors) Object.assign(QIT.hiddenErrors, obj.hiddenErrors);
      if (typeof obj.volume === 'number') QIT.audioVolume = obj.volume;
      QIT.saveCustomConfig();
      localStorage.setItem(QIT.LS.ALIASES, JSON.stringify(QIT.errorAliases));
      localStorage.setItem(QIT.LS.HIDDEN, JSON.stringify(QIT.hiddenErrors));
      localStorage.setItem(QIT.LS.VOLUME, QIT.audioVolume);
      QIT.applyUiZoom(QIT.CFG.UI_ZOOM);
      QIT.applyTableDensity(QIT.CFG.TABLE_DENSITY);
      QIT.applyFileFiltersAndRecalculate();
      QIT.renderSettingsModalContent();
      QIT.showToast(QIT._t(' Đã khôi phục toàn bộ cấu hình thành công!'), 'success');
    } catch (err) {
      QIT.showToast(QIT._t(' Tệp sao lưu không hợp lệ'), 'error');
    }
  };
  reader.readAsText(file);
};
QIT.clearScanHistoryData = function () {
  QIT.openAppDialog({
    title: QIT._t(' Xóa Lịch Sử Quét Phiên'),
    message: QIT._t('Bạn có chắc muốn làm trống danh sách lịch sử các lượt quét trực tiếp trong phiên hiện tại?'),
    confirmText: QIT._t('Xóa Lịch Sử'),
    danger: true,
    onConfirm: function onConfirm() {
      QIT.scanHistory = [];
      QIT.resetLiveScanSessionStats();
      try {
        localStorage.removeItem(QIT.LS.HISTORY);
      } catch (e) {}
      QIT.renderScanHistoryTable();
      QIT.showToast(QIT._t('✓ Đã làm trống lịch sử quét'), 'info');
    }
  });
};
QIT.factoryResetApp = function () {
  QIT.openAppDialog({
    title: QIT._t(' Khôi Phục Cài Đặt Gốc (Factory Reset)'),
    message: QIT._t('Tất cả cấu hình tùy chỉnh, tên gọi lỗi (Aliases) và lịch sử lưu trữ sẽ được đưa về mặc định ban đầu. Tiếp tục?'),
    confirmText: QIT._t('Khôi Phục Gốc'),
    danger: true,
    onConfirm: function onConfirm() {
      try {
        localStorage.clear();
      } catch (e) {}
      location.reload();
    }
  });
};
QIT.updateShiftHours = function (key, val) {
  var num = parseInt(val, 10);
  if (!isNaN(num) && num >= 0 && num <= 23) {
    QIT.CFG[key] = num;
    QIT.saveCustomConfig();
    QIT.calculateShiftData();
    if (QIT.currentTab === 'analysis' && QIT.currentAnalysisWorkspace === 'timeline') {
      QIT.renderAnalysisDashboard();
    }
  }
};
QIT.onShiftModeChange = function (mode) {
  QIT.CFG.SHIFT_MODE = mode;
  if (mode === '2_SHIFTS') {
    QIT.CFG.SHIFT_1_NAME = QIT._t('Ca Ngày (08:00 - 20:00)');
    QIT.CFG.SHIFT_1_START = 8;
    QIT.CFG.SHIFT_1_END = 20;
    QIT.CFG.SHIFT_2_NAME = QIT._t('Ca Đêm (20:00 - 08:00)');
    QIT.CFG.SHIFT_2_START = 20;
    QIT.CFG.SHIFT_2_END = 8;
  } else {
    QIT.CFG.SHIFT_1_NAME = 'Ca 1 (06:00 - 14:00)';
    QIT.CFG.SHIFT_1_START = 6;
    QIT.CFG.SHIFT_1_END = 14;
    QIT.CFG.SHIFT_2_NAME = 'Ca 2 (14:00 - 22:00)';
    QIT.CFG.SHIFT_2_START = 14;
    QIT.CFG.SHIFT_2_END = 22;
    QIT.CFG.SHIFT_3_NAME = 'Ca 3 (22:00 - 06:00)';
    QIT.CFG.SHIFT_3_START = 22;
    QIT.CFG.SHIFT_3_END = 6;
  }
  QIT.saveCustomConfig();
  QIT.calculateShiftData();
  QIT.renderSettingsModalContent();
  if (QIT.currentTab === 'analysis' && QIT.currentAnalysisWorkspace === 'timeline') {
    QIT.renderAnalysisDashboard();
  }
};
})(window.QIT);
