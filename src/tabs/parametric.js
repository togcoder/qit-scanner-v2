/* tabs/parametric.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.renderParametricDashboard = function () {
  QIT.renderMetricSelectorDropdown();
  var area = document.getElementById('parametric-content-area');
  if (QIT.loadedFilesMap.size === 0 || QIT.parametricAnalysisMap.size === 0) {
    if (area) {
      area.innerHTML = "\n                <div class=\"card\" style=\"padding:48px 24px; text-align:center; max-width:720px; margin:20px auto;\">\n                    <div style=\"font-size:48px; margin-bottom:14px;\"></div>\n                    <h3 style=\"font-size:17px; font-weight:900; margin:0 0 8px; color:var(--text-main);\">".concat(QIT._t('CHƯA CÓ DỮ LIỆU THÔNG SỐ ĐO VẬT LÝ & CPK'), "</h3>\n                    <p style=\"font-size:12.5px; color:var(--text-muted); line-height:1.6; margin:0 auto 24px;\">\n                        ").concat(QIT._t('Tính năng Phân Tích Thông Số & Cpk khai thác các giá trị đo vật lý liên tục ($R_e, f_s, Q_{ts}$, SPL, THD...) từ tệp nhật ký Klippel để tính toán độ lệch chuẩn Gauss, $C_p, C_{pk}, P_{pk}$ và phát hiện sản phẩm cận biên LSL/USL.'), "\n                    </p>\n                    <div style=\"display:flex; justify-content:center; gap:12px; flex-wrap:wrap;\">\n                        <button class=\"btn btn-primary\" data-qit-click=\"a9\" style=\"padding:10px 22px; font-weight:800; font-size:13px;\">\n                            ").concat(QIT._t(' Nạp Bộ Dữ Liệu Mẫu Klippel (3 Trạm · Cpk 6-Sigma)'), "\n                        </button>\n                        <button class=\"btn btn-outline\" data-qit-click=\"a94\" style=\"padding:10px 20px; font-size:13px;\">\n                            ").concat(QIT._t(' Quét Thư Mục Summary'), "\n                        </button>\n                        <button class=\"btn btn-secondary\" data-qit-click=\"a20\" style=\"padding:10px 20px; font-size:13px;\">\n                            ").concat(QIT._t(' Chọn Tệp Log (.log, .txt, .csv)'), "\n                        </button>\n                    </div>\n                </div>\n            ");
    }
    return;
  }
  QIT.renderSelectedMetricCpk();
};
QIT.renderMetricSelectorDropdown = function () {
  var selectEl = document.getElementById('parametric-metric-select');
  if (!selectEl) return;
  var prevVal = selectEl.value;
  selectEl.innerHTML = '';
  if (QIT.parametricAnalysisMap.size === 0) {
    selectEl.innerHTML = "<option value=\"\">(".concat(QIT._t('Không có thông số đo liên tục'), ")</option>");
    return;
  }
  QIT.parametricAnalysisMap.forEach(function (m, key) {
    var opt = document.createElement('option');
    opt.value = key;
    var cpkTxt = m.cpk !== null ? " \xB7 Cpk=".concat(m.cpk.toFixed(2)) : '';
    opt.textContent = "".concat(m.name, " ").concat(m.condition ? '(' + m.condition + ')' : '', " [").concat(m.unit || '—', "] \u2014 ").concat(m.count, " ").concat(QIT._t('mẫu')).concat(cpkTxt);
    selectEl.appendChild(opt);
  });
  if (QIT.currentSelectedMetric && QIT.parametricAnalysisMap.has(QIT.currentSelectedMetric)) {
    selectEl.value = QIT.currentSelectedMetric;
  } else if (prevVal && QIT.parametricAnalysisMap.has(prevVal)) {
    selectEl.value = prevVal;
    QIT.currentSelectedMetric = prevVal;
  } else {
    QIT.currentSelectedMetric = selectEl.value;
  }
};
QIT.onParametricMetricChange = function (val) {
  QIT.currentSelectedMetric = val;
  var selectEl = document.getElementById('parametric-metric-select');
  if (selectEl && selectEl.value !== val) selectEl.value = val;
  QIT.renderSelectedMetricCpk();
};
QIT.setParametricFilterMode = function (mode) {
  QIT.CFG.CPK_DATA_FILTER = mode;
  try {
    localStorage.setItem(QIT.LS.CFG_CUSTOM, JSON.stringify(QIT.CFG));
  } catch (e) {}
  QIT.calculateParametricCpkStats();
  QIT.renderSelectedMetricCpk();
  QIT.showToast(QIT._t('✓ Đã chuyển chế độ dữ liệu Cpk: {0}', mode === 'PASS_ONLY' ? QIT._t('Chỉ SP ĐẠT (Chuẩn SPC)') : mode === 'TRIMMED_3SIGMA' ? QIT._t('Lọc dị biệt 3-Sigma') : QIT._t('Toàn bộ sản phẩm')), 'info');
};
QIT.renderAllMetricsSummaryMatrix = function () {
  var rowsHtml = '';
  QIT.parametricAnalysisMap.forEach(function (item, key) {
    var isSelected = key === QIT.currentSelectedMetric;
    var badge = "<span class=\"badge-pill\" style=\"background:rgba(148,163,184,0.12); color:var(--text-muted);\">N/A</span>";
    var cpkCol = 'var(--text-muted)';
    if (item.cpk !== null) {
      if (item.cpk >= QIT.CFG.CPK_EXCELLENT) {
        badge = "<span class=\"badge-pill badge-pass\"> 6-Sigma (&ge;".concat(QIT.CFG.CPK_EXCELLENT, ")</span>");
        cpkCol = '#10b981';
      } else if (item.cpk >= QIT.CFG.CPK_CAPABLE) {
        badge = "<span class=\"badge-pill\" style=\"background:var(--accent-subtle-bg); color:var(--accent-ink); border:1px solid var(--accent-subtle-border);\">".concat(QIT._t('✓ Đạt'), " (&ge;").concat(QIT.CFG.CPK_CAPABLE, ")</span>");
        cpkCol = 'var(--accent-ink)';
      } else if (item.cpk >= QIT.CFG.CPK_MARGINAL) {
        badge = "<span class=\"badge-pill badge-warn\">".concat(QIT._t(' Cận biên'), "</span>");
        cpkCol = '#f59e0b';
      } else {
        badge = "<span class=\"badge-pill badge-fail\">".concat(QIT._t('✕ Kém (<1.00)'), "</span>");
        cpkCol = '#ef4444';
      }
    }
    var nfLen = item.nearFailList ? item.nearFailList.length : 0;
    rowsHtml += "\n            <tr style=\"cursor:pointer; ".concat(isSelected ? 'background:rgba(0,242,254,0.10); border-left:3px solid var(--accent-cyan);' : '', "\" data-qit-click=\"a119\" data-qit-arg-0=\"").concat(QIT.escapeHtml(key), "\" title=\"\" data-i18n-title=\"Nh\u1EA5p \u0111\u1EC3 xem bi\u1EC3u \u0111\u1ED3 ph\xE2n ph\u1ED1i Gauss & danh s\xE1ch c\u1EADn bi\xEAn c\u1EE7a th\xF4ng s\u1ED1 n\xE0y\">\n                <td style=\"font-weight:800; color:").concat(isSelected ? 'var(--accent-cyan)' : 'var(--text-main)', ";\">\n                    ").concat(isSelected ? ' ' : '').concat(QIT.escapeHtml(item.name), "\n                    ").concat(item.condition ? "<span style=\"font-size:10.5px; color:var(--text-muted); font-family:var(--font-mono);\"> (".concat(QIT.escapeHtml(item.condition), ")</span>") : '', "\n                </td>\n                <td style=\"text-align:center; font-family:var(--font-mono); color:var(--accent-blue); font-weight:700;\">").concat(QIT.escapeHtml(item.unit || '—'), "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono);\">").concat(item.count, "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono); color:var(--text-muted);\">").concat(item.lsl !== null ? item.lsl : '—', "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono); font-weight:700;\">").concat(item.mean.toFixed(3), "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono); color:var(--text-muted);\">").concat(item.usl !== null ? item.usl : '—', "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono);\">").concat(item.stdDev.toFixed(4), "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono);\">").concat(item.cp !== null ? item.cp.toFixed(2) : '—', "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono); font-weight:900; font-size:13px; color:").concat(cpkCol, ";\">").concat(item.cpk !== null ? item.cpk.toFixed(2) : '—', "</td>\n                <td style=\"text-align:right; font-family:var(--font-mono); color:var(--text-muted);\">").concat(item.kFactor !== null ? (item.kFactor * 100).toFixed(1) + '%' : '—', "</td>\n                <td style=\"text-align:center; font-family:var(--font-mono); font-weight:800; color:").concat(nfLen > 0 ? '#f59e0b' : 'var(--text-muted)', ";\">").concat(nfLen, "</td>\n                <td style=\"text-align:center;\">").concat(badge, "</td>\n            </tr>\n        ");
  });
  return "\n        <div class=\"card\" style=\"padding:16px 18px; margin-bottom:16px;\">\n            <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;\">\n                <div>\n                    <div style=\"font-size:12px; font-weight:800; text-transform:uppercase; color:var(--accent-cyan); letter-spacing:0.06em;\">\n                        ".concat(QIT._t(' BẢNG TỔNG HỢP NĂNG LỰC QUY TRÌNH TOÀN BỘ THÔNG SỐ (ALL-PARAMETER SPC MATRIX)'), "\n                    </div>\n                    <div style=\"font-size:11px; color:var(--text-muted);\">").concat(QIT._t('Nhấp vào bất kỳ dòng thông số nào dưới đây để chuyển biểu đồ Histogram Gauss và danh sách Cận biên'), "</div>\n                </div>\n                <span class=\"meta-chip\">").concat(QIT._t('{0} thông số liên tục', QIT.parametricAnalysisMap.size), "</span>\n            </div>\n            <div class=\"table-wrapper\" style=\"max-height:240px; overflow-y:auto;\">\n                <table class=\"data-table\" style=\"font-size:11.5px;\">\n                    <thead>\n                        <tr>\n                            <th>").concat(QIT._t('Thông Số Đo (Điều Kiện)'), "</th>\n                            <th style=\"text-align:center;\">").concat(QIT._t('Đơn Vị'), "</th>\n                            <th style=\"text-align:center;\">").concat(QIT._t('Mẫu (n)'), "</th>\n                            <th style=\"text-align:right;\">LSL (Min)</th>\n                            <th style=\"text-align:right;\">Mean (\u03BC)</th>\n                            <th style=\"text-align:right;\">USL (Max)</th>\n                            <th style=\"text-align:right;\">StdDev (\u03C3)</th>\n                            <th style=\"text-align:right;\">Cp</th>\n                            <th style=\"text-align:right;\">Cpk</th>\n                            <th style=\"text-align:right;\">").concat(QIT._t('Lệch Tâm (k)'), "</th>\n                            <th style=\"text-align:center;\">").concat(QIT._t('Cận Biên'), "</th>\n                            <th style=\"text-align:center;\">").concat(QIT._t('Phân Hạng SPC'), "</th>\n                        </tr>\n                    </thead>\n                    <tbody>").concat(rowsHtml, "</tbody>\n                </table>\n            </div>\n        </div>\n    ");
};
QIT.renderSelectedMetricCpk = function () {
  var container = document.getElementById('parametric-content-area');
  if (!container) return;
  if (!QIT.currentSelectedMetric || !QIT.parametricAnalysisMap.has(QIT.currentSelectedMetric)) {
    container.innerHTML = "\n            <div style=\"text-align:center; padding:40px; color:var(--text-muted);\">\n                <div style=\"font-size:36px; margin-bottom:12px;\"></div>\n                <div>".concat(QIT._t('Chưa có dữ liệu thông số đo liên tục để phân tích Cpk.'), "</div>\n            </div>\n        ");
    return;
  }
  var m = QIT.parametricAnalysisMap.get(QIT.currentSelectedMetric);
  var ratingBadge = '';
  var ratingColor = '#94a3b8';
  if (m.cpk !== null) {
    if (m.cpk >= QIT.CFG.CPK_EXCELLENT) {
      ratingBadge = QIT._t(' XUẤT SẮC (6-SIGMA CLASS)');
      ratingColor = '#10b981';
    } else if (m.cpk >= QIT.CFG.CPK_CAPABLE) {
      ratingBadge = QIT._t('✓ ĐẠT NĂNG LỰC (CAPABLE)');
      ratingColor = 'var(--accent-ink)';
    } else if (m.cpk >= QIT.CFG.CPK_MARGINAL) {
      ratingBadge = QIT._t(' CẬN BIÊN (MARGINAL)');
      ratingColor = '#f59e0b';
    } else {
      ratingBadge = QIT._t('✕ KHÔNG ĐẠT (INCAPABLE)');
      ratingColor = '#ef4444';
    }
  } else {
    ratingBadge = QIT._t('KHÔNG CÓ DUNG SAI LSL/USL');
  }
  var fmt = function fmt(num) {
    return typeof num === 'number' && !isNaN(num) ? Math.abs(num) >= 100 ? num.toFixed(2) : Math.abs(num) >= 0.01 ? num.toFixed(4) : num.toExponential(3) : '—';
  };
  var curFilter = m.filterMode || QIT.CFG.CPK_DATA_FILTER || 'PASS_ONLY';
  var html = "\n        <!-- B\u1EA2NG MA TR\u1EACN T\u1ED4NG H\u1EE2P T\u1EA4T C\u1EA2 TH\xD4NG S\u1ED0 -->\n        ".concat(QIT.renderAllMetricsSummaryMatrix(), "\n\n        <!-- THANH CH\u1ECCN NGU\u1ED2N D\u1EEE LI\u1EC6U T\xCDNH TO\xC1N CPK THEO CHU\u1EA8N SPC -->\n        <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; padding:10px 14px; background:var(--bg-surface-elevated); border:1px solid var(--border-color); border-radius:10px; flex-wrap:wrap; gap:10px;\">\n            <div style=\"display:flex; align-items:center; gap:8px; font-size:12px; flex-wrap:wrap;\">\n                <span style=\"font-weight:800; color:var(--accent-blue);\">").concat(QIT._t(' NGUỒN DỮ LIỆU TÍNH CPK:'), "</span>\n                <div style=\"display:flex; gap:6px; flex-wrap:wrap;\">\n                    <button class=\"btn btn-sm ").concat(curFilter === 'PASS_ONLY' ? 'btn-primary' : 'btn-outline', "\" data-qit-click=\"a120\" title=\"").concat(QIT._t('Loại bỏ các mẫu rơi rớt / hở mạch ngoại lai để tính đúng độ biến thiên tự nhiên của máy'), "\">\n                        ").concat(QIT._t('✓ Chỉ SP ĐẠT (Chuẩn SPC)'), "\n                    </button>\n                    <button class=\"btn btn-sm ").concat(curFilter === 'ALL' ? 'btn-primary' : 'btn-outline', "\" data-qit-click=\"a121\" title=\"").concat(QIT._t('Tính trên 100% sản phẩm gồm cả hàng hỏng'), "\">\n                        ").concat(QIT._t('Toàn Bộ Sản Phẩm'), "\n                    </button>\n                    <button class=\"btn btn-sm ").concat(curFilter === 'TRIMMED_3SIGMA' ? 'btn-primary' : 'btn-outline', "\" data-qit-click=\"a122\" title=\"").concat(QIT._t('Tự động loại bỏ giá trị dị biệt vượt ngoài 3-Sigma'), "\">\n                        ").concat(QIT._t('Lọc Dị Biệt 3-Sigma'), "\n                    </button>\n                </div>\n            </div>\n            <div style=\"font-size:11px; color:var(--text-muted); font-family:var(--font-mono);\">\n                ").concat(QIT._t('Đang phân tích:'), " <strong style=\"color:var(--accent-cyan);\">").concat(QIT.escapeHtml(m.name), "</strong> \xB7 ").concat(QIT._t('Mẫu:'), " <strong>").concat(m.count, "</strong> / ").concat(QIT._t('Tổng:'), " <strong>").concat(m.totalCount, "</strong> (").concat(QIT._t('Đạt:'), " ").concat(m.passCount, ")\n            </div>\n        </div>\n\n        <!-- D\xD2NG 1: C\xC1C TH\u1EBA KPI TH\u1ED0NG K\xCA & CPK -->\n        <div class=\"cpk-kpi-grid\">\n            <div class=\"cpk-card highlight-card\" style=\"border-top-color:").concat(ratingColor, ";\">\n                <div class=\"cpk-label\">").concat(QIT._t('CHỈ SỐ NĂNG LỰC CPK ({0})', QIT.escapeHtml(m.name)), "</div>\n                <div class=\"cpk-val\" style=\"color:").concat(ratingColor, ";\">").concat(m.cpk !== null ? m.cpk.toFixed(2) : '—', "</div>\n                <div class=\"cpk-sub\" style=\"color:").concat(ratingColor, "; font-weight:700;\">").concat(ratingBadge, "</div>\n            </div>\n\n            <div class=\"cpk-card\">\n                <div class=\"cpk-label\">").concat(QIT._t('NĂNG LỰC TIỀM NĂNG (CP) / HIỆU SUẤT (PPK)'), "</div>\n                <div class=\"cpk-val\">").concat(m.cp !== null ? m.cp.toFixed(2) : '—', " <span style=\"font-size:13px; color:var(--text-muted); font-weight:600;\">(Ppk: ").concat(m.ppk !== null ? m.ppk.toFixed(2) : '—', ")</span></div>\n                <div class=\"cpk-sub\">Cpl: ").concat(m.cpl !== null ? m.cpl.toFixed(2) : '—', " | Cpu: ").concat(m.cpu !== null ? m.cpu.toFixed(2) : '—', "</div>\n            </div>\n\n            <div class=\"cpk-card\">\n                <div class=\"cpk-label\">").concat(QIT._t('GIÁ TRỊ TRUNG BÌNH (MEAN) & ĐỘ LỆCH TÂM (k)'), "</div>\n                <div class=\"cpk-val\">").concat(fmt(m.mean), " <span class=\"unit-mini\">").concat(QIT.escapeHtml(m.unit), "</span></div>\n                <div class=\"cpk-sub\">").concat(QIT._t('Độ lệch chuẩn σ: {0}', fmt(m.stdDev)), " ").concat(m.kFactor !== null ? '| k: ' + (m.kFactor * 100).toFixed(1) + '%' : '', "</div>\n            </div>\n\n            <div class=\"cpk-card\">\n                <div class=\"cpk-label\">").concat(QIT._t('GIỚI HẠN DUNG SAI (LSL / USL)'), "</div>\n                <div class=\"cpk-val\">").concat(m.lsl !== null ? fmt(m.lsl) : '—', " / ").concat(m.usl !== null ? fmt(m.usl) : '—', "</div>\n                <div class=\"cpk-sub\">").concat(QIT._t('Thực tế Min:'), " ").concat(fmt(m.min), " | Max: ").concat(fmt(m.max), "</div>\n            </div>\n        </div>\n\n        <!-- D\xD2NG 2: BI\u1EC2U \u0110\u1ED2 PH\xC2N PH\u1ED0I HISTOGRAM & GAUSS K\xC8M V\u1EA0CH LSL/USL -->\n        <div class=\"card\" style=\"margin-top:16px; padding:18px;\">\n            <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;\">\n                <div style=\"font-weight:800; font-size:13.5px; text-transform:uppercase; letter-spacing:0.5px;\">\n                    ").concat(QIT._t(' BIỂU ĐỒ PHÂN PHỐI HISTOGRAM & ĐƯỜNG CONG GAUSS —'), " <span style=\"color:var(--accent-cyan);\">").concat(QIT.escapeHtml(m.name), " ").concat(m.condition ? '(' + QIT.escapeHtml(m.condition) + ')' : '', "</span>\n                </div>\n                <div style=\"display:flex; gap:14px; font-size:11px; color:var(--text-muted); font-family:var(--font-mono);\">\n                    <span style=\"color:var(--accent-ink);\">").concat(QIT._t('■ Tần suất mẫu (n={0})', m.count), "</span>\n                    <span style=\"color:#f59e0b;\">").concat(QIT._t('— Chuẩn Gauss N(μ,σ)'), "</span>\n                    <span style=\"color:#ef4444;\">\u2506 LSL: ").concat(m.lsl !== null ? m.lsl : '—', " / USL: ").concat(m.usl !== null ? m.usl : '—', "</span>\n                    <span style=\"color:#10b981;\">\u2506 Mean \u03BC: ").concat(m.mean.toFixed(3), "</span>\n                </div>\n            </div>\n            <div style=\"position:relative; height:320px; width:100%;\">\n                <div id=\"histogram-chart-canvas\" class=\"qit-chart\"></div>\n            </div>\n        </div>\n\n        <!-- D\xD2NG 3: B\u1EA2NG C\u1EA2NH B\xC1O C\u1EACN BI\xCAN L\u1ED6I (NEAR-FAIL WARNINGS) -->\n        <div class=\"card\" style=\"margin-top:16px; padding:18px;\">\n            <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;\">\n                <div>\n                    <div style=\"font-weight:800; font-size:13.5px; text-transform:uppercase; color:#f59e0b;\">\n                        ").concat(QIT._t(' DANH SÁCH SẢN PHẨM CẬN BIÊN DUNG SAI (NEAR-FAIL: {0} SP)', m.nearFailList.length), "\n                    </div>\n                    <div style=\"font-size:11px; color:var(--text-muted); margin-top:2px;\">\n                        ").concat(QIT._t('Các mẫu PASS nhưng giá trị đo nằm sát mép giới hạn LSL/USL trong biên độ cảnh báo sớm {0}%', QIT.CFG.NEAR_FAIL_MARGIN_PCT), "\n                    </div>\n                </div>\n                ").concat(m.nearFailList && m.nearFailList.length > 0 ? "\n                    <button class=\"btn btn-sm btn-outline\" data-qit-click=\"a123\">".concat(QIT._t(' Copy {0} Mã Cận Biên', m.nearFailList.length), "</button>\n                ") : '', "\n            </div>\n\n            <div class=\"table-wrapper\" style=\"max-height:280px; overflow-y:auto;\">\n                <table class=\"data-table\">\n                    <thead>\n                        <tr>\n                            <th style=\"width:50px; text-align:center;\">STT</th>\n                            <th>").concat(QIT._t('Mã Serial Number / DUT'), "</th>\n                            <th>").concat(QIT._t('Giá Trị Đo Thực Tế'), "</th>\n                            <th>").concat(QIT._t('Cảnh Báo Giới Hạn'), "</th>\n                            <th>").concat(QIT._t('Khoảng Cách An Toàn'), "</th>\n                            <th>").concat(QIT._t('Trạm Đo'), "</th>\n                            <th>").concat(QIT._t('Thời Gian Đo'), "</th>\n                            <th style=\"text-align:center;\">").concat(QIT._t('Hồ Sơ'), "</th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                        ").concat(QIT.renderNearFailTableRows(m), "\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    ");
  container.innerHTML = html;
  QIT.renderHistogramChart(m);
};
QIT.copyNearFailSerials = function () {
  if (!QIT.currentSelectedMetric || !QIT.parametricAnalysisMap.has(QIT.currentSelectedMetric)) return;
  var m = QIT.parametricAnalysisMap.get(QIT.currentSelectedMetric);
  if (!m.nearFailList || m.nearFailList.length === 0) return;
  var sns = m.nearFailList.map(function (it) {
    return it.displayID || it.serialNo;
  });
  QIT.copyTextSafe(sns.join('\n'), QIT._t(' Đã sao chép {0} mã cận biên của thông số {1}!', sns.length, m.name));
};
QIT.renderNearFailTableRows = function (m) {
  if (!m.nearFailList || m.nearFailList.length === 0) {
    return "<tr><td colspan=\"8\" style=\"text-align:center; color:#10b981; padding:18px; font-weight:600;\">\u2713 ".concat(QIT._t('Toàn bộ sản phẩm nằm an toàn trong vùng dung sai tối ưu (không có mẫu cận biên).'), "</td></tr>");
  }
  var span = m.usl !== null && m.lsl !== null && m.usl - m.lsl > 0 ? m.usl - m.lsl : 1;
  var html = '';
  m.nearFailList.slice(0, 60).forEach(function (item, idx) {
    var displaySN = item.displayID || item.record && item.record.displayID || item.serialNo;
    var station = item.stationName || item.record && item.record.stationName || '—';
    var ts = item.timestamp || item.record && item.record.timestamp;
    var recId = item.record ? item.record.id : '';
    var distPct = '';
    if (m.lsl !== null && item.nearLimit && item.nearLimit.startsWith('LSL')) {
      distPct = QIT._t('{0}% cách LSL', ((item.value - m.lsl) / span * 100).toFixed(2));
    } else if (m.usl !== null && item.nearLimit && item.nearLimit.startsWith('USL')) {
      distPct = QIT._t('{0}% cách USL', ((m.usl - item.value) / span * 100).toFixed(2));
    }
    html += "\n            <tr>\n                <td style=\"text-align:center; color:var(--text-muted); font-family:var(--font-mono);\">".concat(idx + 1, "</td>\n                <td style=\"font-weight:700; font-family:var(--font-mono);\">").concat(QIT.escapeHtml(displaySN), "</td>\n                <td style=\"font-weight:700; font-family:var(--font-mono); color:#f59e0b;\">").concat(item.value.toFixed(4), " ").concat(QIT.escapeHtml(m.unit), "</td>\n                <td><span class=\"badge-pill badge-warn\">").concat(QIT.escapeHtml(item.nearLimit ? QIT._t(item.nearLimit) : QIT._t('Sát Mép')), "</span></td>\n                <td style=\"font-family:var(--font-mono); font-size:11px; color:var(--text-muted);\">").concat(QIT.escapeHtml(distPct || QIT._t('Trong biên {0}%', QIT.CFG.NEAR_FAIL_MARGIN_PCT)), "</td>\n                <td><span style=\"color:var(--accent-blue); font-weight:700;\">").concat(QIT.escapeHtml(station), "</span></td>\n                <td style=\"font-size:11.5px; color:var(--text-muted); font-family:var(--font-mono);\">").concat(ts ? ts.toLocaleString('vi-VN', {
      hour12: false
    }) : '—', "</td>\n                <td style=\"text-align:center;\">\n                    ").concat(recId ? "<button class=\"btn btn-sm btn-outline\" style=\"padding:2px 8px; font-size:10.5px;\" data-qit-click=\"a75\" data-qit-arg-0=\"".concat(QIT.escapeHtml(recId), "\"> Xem</button>") : '—', "\n                </td>\n            </tr>\n        ");
  });
  return html;
};
QIT.renderHistogramChart = function (m) {
  var element = document.getElementById('histogram-chart-canvas');
  if (QIT.histogramChartInstance) {
    QIT.histogramChartInstance.destroy();
    QIT.histogramChartInstance = null;
  }
  if (!element || !window.echarts || !element.clientWidth || !element.clientHeight || !QIT.chart || !m.histogram) return;
  var hist = m.histogram,
    t = QIT.chart.tokens();
  var marks = [];
  function mark(value, label, color, type) {
    if (value !== null && isFinite(value)) marks.push({
      name: label,
      xAxis: value,
      lineStyle: {
        color: color,
        type: type,
        width: 2
      },
      label: {
        formatter: label,
        color: color
      }
    });
  }
  mark(m.lsl, 'LSL ' + m.lsl, t.fail, 'dashed');
  mark(m.usl, 'USL ' + m.usl, t.fail, 'dashed');
  mark(m.mean, 'Mean', t.mean, 'solid');
  mark(m.mean - 3 * m.stdDev, '-3?', t.ink, 'dotted');
  mark(m.mean + 3 * m.stdDev, '+3?', t.ink, 'dotted');
  QIT.histogramChartInstance = QIT.chart.create(element, {
    xAxis: {
      type: 'value',
      min: hist.plotMin,
      max: hist.plotMax,
      name: m.unit || '',
      axisLabel: {
        color: t.ink
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: t.ink
      },
      splitLine: {
        lineStyle: {
          color: t.line
        }
      }
    },
    series: [{
      type: 'bar',
      name: QIT._t('T?n su?t m?u th?c t?'),
      barWidth: '75%',
      itemStyle: {
        color: t.accent
      },
      data: hist.bins.map(function (b, i) {
        return [b.mid, hist.counts[i]];
      }),
      markLine: {
        symbol: 'none',
        data: marks
      }
    }, {
      type: 'line',
      name: QIT._t('???ng ph?n ph?i Gauss l? thuy?t'),
      smooth: true,
      symbol: 'none',
      lineStyle: {
        color: t.palette[1],
        width: 2
      },
      data: hist.bins.map(function (b) {
        return [b.mid, m.stdDev > 0 ? QIT.normalPdf(b.mid, m.mean, m.stdDev) * m.count * hist.binWidth : 0];
      })
    }]
  });
};
})(window.QIT);
