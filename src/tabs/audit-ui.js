/* tabs/audit-ui.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.selectAuditGroup = function (groupId) {
  QIT.auditState.activeGroupId = groupId || 'ALL';
  QIT.saveAuditStateToStorage();
  QIT.renderAuditDashboard();
  QIT.focusActiveScanInput();
};
QIT.setAuditScanScope = function (scope) {
  QIT.auditState.scanScope = scope === 'ACTIVE' ? 'ACTIVE' : 'GLOBAL';
  QIT.CFG.AUDIT_SCAN_SCOPE = QIT.auditState.scanScope;
  QIT.saveCustomConfig();
  QIT.saveAuditStateToStorage();
  QIT.renderAuditDashboard();
  QIT.showToast(QIT.auditState.scanScope === 'ACTIVE' ? QIT._t(' Đã bật [Khóa Phạm Vi Group]: Chỉ cho phép quét mã thuộc Group đang chọn (Chống đóng nhầm thùng)!') : QIT._t(' Đã bật [Quét Tự Động Toàn Cục]: Tự động nhận diện và phân bổ mã quét vào đúng Group!'), 'info');
  QIT.focusActiveScanInput();
};
QIT.toggleAuditScanScope = function () {
  var newScope = QIT.auditState.scanScope === 'ACTIVE' ? 'GLOBAL' : 'ACTIVE';
  QIT.setAuditScanScope(newScope);
  QIT.updateAuditScopeButtonUI();
};
QIT.updateAuditScopeButtonUI = function () {
  var iconEl = document.getElementById('audit-scope-btn-icon');
  var textEl = document.getElementById('audit-scope-btn-text');
  if (!iconEl || !textEl) return;
  if (QIT.auditState.scanScope === 'ACTIVE') {
    iconEl.textContent = '';
    textEl.textContent = QIT._t('Khóa Riêng Group Này');
  } else {
    iconEl.textContent = '';
    textEl.textContent = QIT._t('Tự Động Định Tuyến Mọi Group');
  }
};
QIT.toggleAuditEngineeringDrawer = function () {
  var drawer = document.getElementById('audit-eng-drawer');
  if (!drawer) return;
  drawer.classList.toggle('collapsed');
  var isOpen = !drawer.classList.contains('collapsed');
  try {
    localStorage.setItem('qit_eng_drawer_open', isOpen ? '1' : '0');
  } catch (e) {}
  QIT.updateEngineeringDrawerButtonUI();
};
QIT.updateEngineeringDrawerButtonUI = function () {
  var drawer = document.getElementById('audit-eng-drawer');
  var btn = document.getElementById('audit-drawer-toggle-btn');
  if (!drawer || !btn) return;
  var isOpen = !drawer.classList.contains('collapsed');
  btn.classList.toggle('btn-primary', isOpen);
  btn.classList.toggle('btn-secondary', !isOpen);
};
QIT.toggleAuditAutoSwitchGroup = function (checked) {
  QIT.auditState.autoSwitchGroup = !!checked;
  QIT.CFG.AUDIT_AUTO_SWITCH_GROUP = !!checked;
  QIT.saveCustomConfig();
  QIT.saveAuditStateToStorage();
};
QIT.toggleLockAuditGroup = function (groupId, evt) {
  if (evt) evt.stopPropagation();
  var grp = QIT.auditState.groups.find(function (g) {
    return g.id === groupId;
  });
  if (!grp) return;
  grp.locked = !grp.locked;
  QIT.saveAuditStateToStorage();
  QIT.renderAuditDashboard();
  QIT.showToast(grp.locked ? QIT._t(' Đã khóa bảo vệ [{0}]', grp.name) : QIT._t(' Đã mở khóa [{0}]', grp.name), 'info');
};
QIT.renameAuditGroup = function (groupId, evt) {
  if (evt) evt.stopPropagation();
  var grp = QIT.auditState.groups.find(function (g) {
    return g.id === groupId;
  });
  if (!grp) return;
  QIT.openAppDialog({
    title: QIT._t(' Đổi Tên Group Kiểm Soát'),
    message: QIT._t('Nhập tên mới cho Group <strong>{0}</strong> ({1} mã):', QIT.escapeHtml(grp.name), grp.targetList.length),
    showInput: true,
    inputPlaceholder: QIT._t('VD: Thùng #01 - Pallet A'),
    inputDefault: grp.name,
    confirmText: QIT._t('Lưu Tên Mới'),
    onConfirm: function onConfirm(newName) {
      if (newName && String(newName).trim()) {
        grp.name = String(newName).trim();
        QIT.syncAuditFlatState();
        QIT.renderAuditDashboard();
        QIT.showToast(QIT._t('✓ Đã đổi tên Group thành: {0}', grp.name), 'success');
      }
    }
  });
};
QIT.resetSingleAuditGroup = function (groupId, evt) {
  if (evt) evt.stopPropagation();
  var grp = QIT.auditState.groups.find(function (g) {
    return g.id === groupId;
  });
  if (!grp) return;
  QIT.openAppDialog({
    title: QIT._t(' Đặt Lại Tiến Độ Riêng Group Này'),
    message: QIT._t('Bạn có chắc muốn đặt lại số lần quét của riêng <strong>{0}</strong> về 0? Các Group khác vẫn giữ nguyên 100% dữ liệu.', QIT.escapeHtml(grp.name)),
    confirmText: QIT._t('Đặt Lại Group Này'),
    danger: true,
    onConfirm: function onConfirm() {
      grp.targetList.forEach(function (it) {
        it.scanCount = 0;
        it.firstScanTime = null;
        it.lastScanTime = null;
      });
      grp.locked = false;
      QIT.syncAuditFlatState();
      QIT.renderAuditDashboard();
      QIT.showToast(QIT._t('✓ Đã đặt lại tiến độ của [{0}]', grp.name), 'info');
    }
  });
};
QIT.deleteSingleAuditGroup = function (groupId, evt) {
  if (evt) evt.stopPropagation();
  var idx = QIT.auditState.groups.findIndex(function (g) {
    return g.id === groupId;
  });
  if (idx === -1) return;
  var grp = QIT.auditState.groups[idx];
  QIT.openAppDialog({
    title: QIT._t(' Xóa Group Kiểm Soát'),
    message: QIT._t('Xóa <strong>{0}</strong> ({1} mã) khỏi danh sách đối soát?', QIT.escapeHtml(grp.name), grp.targetList.length),
    confirmText: QIT._t('Xóa Group'),
    danger: true,
    onConfirm: function onConfirm() {
      QIT.auditState.groups.splice(idx, 1);
      if (QIT.auditState.activeGroupId === groupId) {
        QIT.auditState.activeGroupId = 'ALL';
      }
      QIT.syncAuditFlatState();
      QIT.renderAuditDashboard();
      QIT.showToast(QIT._t(' Đã xóa [{0}]', grp.name), 'info');
    }
  });
};
QIT.setAuditFilterStatus = function (status) {
  QIT.auditState.filterStatus = status || 'ALL';
  QIT.renderAuditTable();
};
QIT.onAuditTableSearch = function (q) {
  QIT.auditState.searchQuery = String(q || '').trim();
  QIT.renderAuditTable();
};
QIT.onAuditScanKeydown = function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    QIT.onAuditManualSubmit();
  }
};
QIT.onAuditManualSubmit = function () {
  var input = document.getElementById('audit-scanner-input');
  if (!input) return;
  var val = input.value.trim();
  if (val) {
    QIT.handleAuditScan(val);
    input.value = '';
    input.focus();
  }
};
})(window.QIT);

(function (QIT) {
"use strict";
QIT.updateAuditHeroBanner = function () {
  var logEntry = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
  var banner = document.getElementById('audit-hero-banner');
  if (!banner) return;
  var grpTitleEl = document.getElementById('hero-group-title');
  var statusPillEl = document.getElementById('hero-status-pill');
  var serialEl = document.getElementById('hero-serial-display');
  var seqEl = document.getElementById('hero-seq-display');
  var qcEl = document.getElementById('hero-qc-display');
  var scannedEl = document.getElementById('hero-scanned-count');
  var missingEl = document.getElementById('hero-missing-count');
  var progressEl = document.getElementById('hero-progress-bar');

  // Kích hoạt hiệu ứng xung nhịp khi nhận mã quét
  banner.classList.remove('scan-receive-pulse');
  if (typeof banner.offsetWidth !== 'undefined') void banner.offsetWidth;
  banner.classList.add('scan-receive-pulse');
  banner.classList.remove('hero-banner-idle', 'hero-banner-pass', 'hero-banner-fail', 'hero-banner-warn');
  if (!logEntry) {
    banner.classList.add('hero-banner-idle');
    var activeGrp = QIT.auditState.activeGroupId !== 'ALL' ? QIT.auditState.groups.find(function (g) {
      return g.id === QIT.auditState.activeGroupId;
    }) : null;
    if (grpTitleEl) grpTitleEl.textContent = activeGrp ? activeGrp.name : QIT._t('CHỜ QUÉT MÃ...');
    if (statusPillEl) statusPillEl.innerHTML = "<span class=\"hero-status-text\">".concat(QIT._t('Sẵn sàng nhận mã từ súng barcode hoặc camera'), "</span>");
    if (serialEl) serialEl.textContent = '—';
    if (seqEl) seqEl.innerHTML = "<span>".concat(QIT._t('Thứ tự trong kiện: —'), "</span>");
    if (qcEl) qcEl.innerHTML = "<span class=\"badge-pill\" style=\"background:rgba(148,163,184,0.12); color:var(--text-muted);\">".concat(QIT._t('Klippel: Chờ quét'), "</span>");
    var viewItems = QIT.getActiveAuditViewItems();
    var tot = viewItems.length;
    var sc = viewItems.filter(function (i) {
      return (i.scanCount || 0) > 0;
    }).length;
    var rem = Math.max(0, tot - sc);
    var p = tot > 0 ? sc / tot * 100 : 0;
    if (scannedEl) scannedEl.textContent = "".concat(sc, " / ").concat(tot);
    if (missingEl) missingEl.textContent = "".concat(rem);
    if (progressEl) progressEl.style.width = "".concat(p.toFixed(1), "%");
    return;
  }

  // Xác định Group mục tiêu & tiến độ
  var targetGroup = null;
  if (logEntry.targetItem && logEntry.targetItem.groupId) {
    targetGroup = QIT.auditState.groups.find(function (g) {
      return g.id === logEntry.targetItem.groupId;
    });
  } else if (QIT.auditState.activeGroupId !== 'ALL') {
    targetGroup = QIT.auditState.groups.find(function (g) {
      return g.id === QIT.auditState.activeGroupId;
    });
  }
  var groupName = targetGroup ? targetGroup.name : logEntry.groupName || QIT._t('Toàn bộ');
  if (grpTitleEl) grpTitleEl.textContent = groupName;
  var gTot = targetGroup ? targetGroup.targetList.length : QIT.auditState.targetList.length;
  var gSc = targetGroup ? targetGroup.scannedCount : QIT.auditState.scannedCount;
  var gRem = Math.max(0, gTot - gSc);
  var gPct = gTot > 0 ? gSc / gTot * 100 : 0;
  if (scannedEl) scannedEl.textContent = "".concat(gSc, " / ").concat(gTot);
  if (missingEl) missingEl.textContent = "".concat(gRem);
  if (progressEl) progressEl.style.width = "".concat(gPct.toFixed(1), "%");
  if (serialEl) serialEl.textContent = logEntry.rawScan || '—';
  if (seqEl) {
    if (logEntry.targetItem) {
      seqEl.innerHTML = "<span>".concat(QIT._t('Thứ tự trong kiện:'), " <strong>#").concat(logEntry.targetItem.index, " / ").concat(gTot, "</strong></span>");
    } else {
      seqEl.innerHTML = "<span>".concat(QIT._t('Thứ tự trong kiện: —'), "</span>");
    }
  }
  var pillHtml = '';
  var qcHtml = '';
  switch (logEntry.result) {
    case 'MATCH':
      if (logEntry.klippelVerdict === 'FAIL') {
        banner.classList.add('hero-banner-fail');
        pillHtml = "<span class=\"hero-status-text\" style=\"color:#f87171;\"> ".concat(QIT._t('NG KLIPPEL: MÃ KHỚP NHƯNG LỖI THÔNG SỐ QC'), "</span>");
        qcHtml = "<span class=\"badge-pill badge-fail\" style=\"font-weight:800; cursor:pointer;\" data-qit-click=\"a75\" data-qit-arg-0=\"".concat(QIT.escapeHtml(logEntry.targetItem.rawId), "\">\u2715 KLIPPEL FAIL </span>");
      } else {
        banner.classList.add('hero-banner-pass');
        pillHtml = "<span class=\"hero-status-text\" style=\"color:#34d399;\">\u2713 ".concat(QIT._t('ĐỐI SOÁT HỢP LỆ — ĐÚNG KIỆN HÀNG'), "</span>");
        qcHtml = logEntry.klippelVerdict === 'PASS' ? "<span class=\"badge-pill badge-pass\" style=\"font-weight:800; cursor:pointer;\" data-qit-click=\"a75\" data-qit-arg-0=\"".concat(QIT.escapeHtml(logEntry.targetItem.rawId), "\">\u2713 KLIPPEL PASS </span>") : "<span class=\"badge-pill badge-pass\">".concat(QIT._t('✓ ĐÃ QUÉT'), "</span>");
      }
      break;
    case 'DUPLICATE':
      banner.classList.add('hero-banner-warn');
      var dupTimes = logEntry.targetItem ? logEntry.targetItem.scanCount : 2;
      pillHtml = "<span class=\"hero-status-text\" style=\"color:#fbbf24;\"> ".concat(QIT._t('QUÉT LẶP LẦN {0} TRONG KIỆN', dupTimes), "</span>");
      qcHtml = "<span class=\"badge-pill badge-warn\">".concat(QIT._t(' LẶP ×{0}', dupTimes), "</span>");
      break;
    case 'WRONG_GROUP':
      banner.classList.add('hero-banner-fail');
      pillHtml = "<span class=\"hero-status-text\" style=\"color:#f87171;\"> ".concat(QIT._t('NHẦM KIỆN: THUỘC [{0}]', QIT.escapeHtml(logEntry.groupName)), "</span>");
      qcHtml = "<span class=\"badge-pill badge-fail\">".concat(QIT._t(' SAI GROUP'), "</span>");
      break;
    case 'GROUP_LOCKED':
      banner.classList.add('hero-banner-warn');
      pillHtml = "<span class=\"hero-status-text\" style=\"color:#fbbf24;\"> ".concat(QIT._t('TỪ CHỐI: KIỆN [{0}] ĐÃ KHÓA NIÊM PHONG', QIT.escapeHtml(logEntry.groupName)), "</span>");
      qcHtml = "<span class=\"badge-pill badge-warn\">".concat(QIT._t(' ĐÃ KHÓA'), "</span>");
      break;
    case 'AMBIGUOUS':
      banner.classList.add('hero-banner-warn');
      pillHtml = "<span class=\"hero-status-text\" style=\"color:#fbbf24;\"> ".concat(QIT._t('NHẬP NHẰNG NHIỀU MÃ TRÙNG KHỚP'), "</span>");
      qcHtml = "<span class=\"badge-pill badge-warn\">".concat(QIT._t(' NHẬP NHẰNG'), "</span>");
      break;
    default:
      // NOT_FOUND / STRANGER
      banner.classList.add('hero-banner-fail');
      pillHtml = "<span class=\"hero-status-text\" style=\"color:#f87171;\">\u2715 ".concat(QIT._t('MÃ LẠ: KHÔNG NẰM TRONG MỤC TIÊU'), "</span>");
      qcHtml = "<span class=\"badge-pill badge-fail\">".concat(QIT._t('✕ MÃ LẠ'), "</span>");
      break;
  }
  if (statusPillEl) statusPillEl.innerHTML = pillHtml;
  if (qcEl) qcEl.innerHTML = qcHtml;
};
QIT.toggleManualAuditItemScan = function (groupId, itemIndex) {
  var grp = QIT.auditState.groups.find(function (g) {
    return g.id === groupId;
  });
  if (!grp) return;
  if (grp.locked) {
    QIT.showToast(QIT._t(' [{0}] đang khóa. Hãy mở khóa trước khi chỉnh sửa.', grp.name), 'warning');
    return;
  }
  var item = grp.targetList.find(function (it) {
    return it.index === itemIndex;
  });
  if (!item) return;
  var nowStr = new Date().toLocaleTimeString('vi-VN', {
    hour12: false
  });
  if (item.scanCount > 0) {
    item.scanCount = 0;
    item.firstScanTime = null;
    item.lastScanTime = null;
  } else {
    item.scanCount = 1;
    item.firstScanTime = nowStr;
    item.lastScanTime = nowStr;
  }
  QIT.syncAuditFlatState();
  QIT.renderAuditDashboard();
};
QIT.copyMissingAuditTargets = function () {
  var pool = QIT.getActiveAuditViewItems();
  var missing = pool.filter(function (it) {
    return (it.scanCount || 0) === 0;
  }).map(function (it) {
    return it.rawId;
  });
  if (missing.length === 0) {
    QIT.showToast(QIT._t(' Đã quét đủ 100%, không còn mã nào bị thiếu!'), 'success');
    return;
  }
  QIT.copyTextSafe(missing.join('\n'), QIT._t(' Đã sao chép {0} mã còn thiếu vào Clipboard!', missing.length));
};
QIT.getActiveAuditViewItems = function () {
  if (QIT.auditState.activeGroupId === 'ALL') {
    return QIT.auditState.targetList || [];
  }
  var grp = QIT.auditState.groups.find(function (g) {
    return g.id === QIT.auditState.activeGroupId;
  });
  return grp ? grp.targetList : [];
};
QIT.renderAuditDashboard = function () {
  // Khôi phục từ bộ nhớ nếu chưa khởi tạo
  if ((!QIT.auditState.groups || QIT.auditState.groups.length === 0) && (!QIT.auditState.targetList || QIT.auditState.targetList.length === 0)) {
    QIT.loadAuditStateFromStorage();
  } else if (QIT.auditState.targetList.length > 0 && (!QIT.auditState.groups || QIT.auditState.groups.length === 0)) {
    QIT.auditState.groups = [QIT.createAuditGroupObject(QIT._t('Group #01 · Danh Sách Chính'), null, '', QIT.auditState.targetList)];
    QIT.syncAuditFlatState();
  }
  var totalEl = document.getElementById('audit-total-count');
  var scannedEl = document.getElementById('audit-scanned-count');
  var remainingEl = document.getElementById('audit-remaining-count');
  var dupEl = document.getElementById('audit-dup-count');
  var strangerEl = document.getElementById('audit-stranger-count');
  var qcFailEl = document.getElementById('audit-qcfail-count');
  var progressEl = document.getElementById('audit-progress-bar');
  var pctTextEl = document.getElementById('audit-progress-pct');
  var scopeLabelEl = document.getElementById('audit-active-scope-title');
  var viewItems = QIT.getActiveAuditViewItems();
  var total = viewItems.length;
  var scanned = viewItems.filter(function (i) {
    return (i.scanCount || 0) > 0;
  }).length;
  var remaining = Math.max(0, total - scanned);
  var dupCount = viewItems.reduce(function (acc, i) {
    return acc + Math.max(0, (i.scanCount || 0) - 1);
  }, 0);
  var pct = total > 0 ? scanned / total * 100 : 0;

  // Đếm số mã trong danh sách bị FAIL Klippel QC
  var qcFailInList = 0;
  if (QIT.loadedFilesMap.size > 0) {
    viewItems.forEach(function (it) {
      var m = QIT.findRecordByBarcode(it.rawId);
      if (m && m.record && !QIT.isRecordPass(m.record)) qcFailInList++;
    });
  }
  if (totalEl) totalEl.textContent = total.toLocaleString();
  if (scannedEl) scannedEl.textContent = scanned.toLocaleString();
  if (remainingEl) remainingEl.textContent = remaining.toLocaleString();
  if (dupEl) dupEl.textContent = dupCount.toLocaleString();
  if (strangerEl) strangerEl.textContent = (QIT.auditState.strangerList ? QIT.auditState.strangerList.length : 0).toLocaleString();
  if (qcFailEl) qcFailEl.textContent = qcFailInList.toLocaleString();
  if (progressEl) progressEl.style.width = pct + '%';
  if (pctTextEl) pctTextEl.textContent = pct.toFixed(1) + '%';
  var activeGrp = QIT.auditState.activeGroupId !== 'ALL' ? QIT.auditState.groups.find(function (g) {
    return g.id === QIT.auditState.activeGroupId;
  }) : null;
  if (scopeLabelEl) {
    if (activeGrp) {
      scopeLabelEl.innerHTML = QIT._t(' ĐANG KIỂM SOÁT GROUP: {0} ({1}/{2} mã · {3})', "<strong style=\"color:var(--accent-cyan);\">".concat(QIT.escapeHtml(activeGrp.name), "</strong>"), scanned, total, activeGrp.locked ? QIT._t(' Đã Khóa') : QIT._t(' Đang Mở'));
    } else {
      scopeLabelEl.innerHTML = QIT._t(' TỔNG HỢP TOÀN BỘ <strong>{0} GROUP</strong> ({1}/{2} mã đã đối soát)', QIT.auditState.groups.length, QIT.auditState.scannedCount, QIT.auditState.targetList.length);
    }
  }
  QIT.updateAuditScopeButtonUI();
  QIT.updateEngineeringDrawerButtonUI();
  QIT.updateAuditHeroBanner(QIT.auditState.scanLog[0] || null);

  // Auto open/close engineering drawer based on state if not manually set
  var drawer = document.getElementById('audit-eng-drawer');
  if (drawer) {
    var storedDrawer = null;
    try {
      storedDrawer = localStorage.getItem('qit_eng_drawer_open');
    } catch (e) {}
    if (storedDrawer === null) {
      if (QIT.auditState.groups.length === 0) {
        drawer.classList.remove('collapsed');
      } else {
        drawer.classList.add('collapsed');
      }
      QIT.updateEngineeringDrawerButtonUI();
    }
  }

  // Render danh sách thẻ Group (Group Control Cards)
  QIT.renderAuditGroupsPanel();

  // Render Chip Lịch Sử Quét Trực Tiếp (Live Scan Chips)
  var chipsContainer = document.getElementById('audit-chips-container');
  if (chipsContainer) {
    if (QIT.auditState.scanLog.length === 0) {
      chipsContainer.innerHTML = "<span style=\"font-size:11.5px; color:var(--text-muted); padding:6px 0;\">(".concat(QIT._t('Chưa có lượt quét nào — Kết quả quét từng mã & Group tương ứng sẽ hiển thị tức thì tại đây'), ")</span>");
    } else {
      chipsContainer.innerHTML = QIT.auditState.scanLog.slice(0, 18).map(function (log) {
        var badgeStyle = 'background:rgba(16,185,129,0.14); border:1px solid rgba(16,185,129,0.38); color:#34d399;';
        var icon = '✓';
        var label = log.rawScan;
        var subTag = log.groupName ? "[".concat(log.groupName, "]") : '';
        if (log.result === 'MATCH' || log.result === 'DUPLICATE') {
          if (log.klippelVerdict === 'FAIL') {
            badgeStyle = 'background:rgba(239,68,68,0.22); border:1px solid rgba(239,68,68,0.6); color:#fca5a5;';
            icon = ' QC FAIL:';
          } else if (log.result === 'DUPLICATE' || log.targetItem && log.targetItem.scanCount > 1) {
            badgeStyle = 'background:rgba(245,158,11,0.16); border:1px solid rgba(245,158,11,0.42); color:#fbbf24;';
            icon = QIT._t(' Lặp ×{0}:', log.targetItem ? log.targetItem.scanCount : 2);
          }
        } else if (log.result === 'WRONG_GROUP') {
          badgeStyle = 'background:rgba(239,68,68,0.22); border:1px solid rgba(239,68,68,0.6); color:#fca5a5;';
          icon = QIT._t(' Sai Group (Thuộc {0}):', log.groupName);
          subTag = '';
        } else if (log.result === 'GROUP_LOCKED') {
          badgeStyle = 'background:rgba(245,158,11,0.2); border:1px solid rgba(245,158,11,0.5); color:#fbbf24;';
          icon = QIT._t(' Đã khóa:');
        } else if (log.result === 'AMBIGUOUS') {
          badgeStyle = 'background:rgba(245,158,11,0.16); border:1px solid rgba(245,158,11,0.4); color:#fbbf24;';
          icon = QIT._t(' Nhập nhằng:');
        } else {
          badgeStyle = 'background:rgba(239,68,68,0.16); border:1px solid rgba(239,68,68,0.4); color:#f87171;';
          icon = QIT._t('✕ Mã lạ:');
          subTag = '';
        }
        return "<span class=\"badge-pill\" style=\"".concat(badgeStyle, " font-size:11px; padding:4px 9px; font-family:var(--font-mono);\" title=\"").concat(QIT._t('Quét lúc {0}', log.time), "\">\n                    ").concat(icon, " <strong>").concat(QIT.escapeHtml(label), "</strong> ").concat(subTag ? "<span style=\"color:var(--accent-cyan);\">".concat(QIT.escapeHtml(subTag), "</span>") : '', " <span style=\"font-size:9.5px; opacity:0.75;\">(").concat(log.time, ")</span>\n                </span>");
      }).join('');
    }
  }

  // Badge thông báo trạng thái liên kết Klippel Log
  var badgeEl = document.getElementById('audit-log-reference-badge');
  if (badgeEl) {
    if (QIT.loadedFilesMap.size > 0) {
      badgeEl.innerHTML = "<span class=\"badge-pill badge-pass\" style=\"font-size:11px;\"> ".concat(QIT._t('Đang liên kết Chốt Chặn Chất Lượng với {0} tệp Klippel Log ({1} DUT)', QIT.loadedFilesMap.size, QIT.dictLookupClean.size.toLocaleString()), "</span>");
    } else {
      badgeEl.innerHTML = "<span class=\"meta-chip\">".concat(QIT._t(' Chế độ Kiểm Tra Danh Sách Độc Lập (Zero-Log Mode)'), "</span>");
    }
  }
  QIT.renderAuditTable();
};
QIT.renderAuditGroupsPanel = function () {
  var container = document.getElementById('audit-groups-deck');
  var countBadge = document.getElementById('audit-groups-count-badge');
  if (!container) return;
  var groups = QIT.auditState.groups || [];
  if (countBadge) {
    countBadge.textContent = "".concat(groups.length, " Group");
  }
  if (groups.length === 0) {
    container.innerHTML = "\n            <div style=\"text-align:center; padding:18px; color:var(--text-muted); border:1px dashed var(--border-color); border-radius:12px; width:100%;\">\n                ".concat(QIT._t('Chưa có Group kiểm soát nào. Hãy dán danh sách mã trong Ngăn Kỹ Sư hoặc bấm [ Nạp Mẫu 3 Group].'), "\n            </div>\n        ");
    return;
  }
  var totalAll = QIT.auditState.targetList.length;
  var scannedAll = QIT.auditState.scannedCount;
  var pctAll = totalAll > 0 ? (scannedAll / totalAll * 100).toFixed(1) : '0.0';
  var isAllActive = QIT.auditState.activeGroupId === 'ALL';
  var html = "\n        <!-- Th\u1EBB T\u1ED5ng H\u1EE3p T\u1EA5t C\u1EA3 C\xE1c Group -->\n        <div class=\"audit-group-card ".concat(isAllActive ? 'active-group-card' : '', "\" data-qit-click=\"a77\" style=\"min-width:240px; flex:0 0 auto;\">\n            <div class=\"agc-header\">\n                <div>\n                    <div class=\"agc-title\">").concat(QIT._t(' TẤT CẢ CÁC GROUP ({0})', groups.length), "</div>\n                    <div class=\"agc-sub\">").concat(QIT._t('Tổng hợp toàn bộ lô đối soát'), "</div>\n                </div>\n                <span class=\"agc-pct\" style=\"color:var(--accent-cyan); font-weight:800;\">").concat(pctAll, "%</span>\n            </div>\n            <div class=\"agc-progress-track\">\n                <div class=\"agc-progress-fill\" style=\"width:").concat(pctAll, "%;\"></div>\n            </div>\n            <div class=\"agc-stats-row\">\n                <span>").concat(QIT._t('Tổng:'), " <strong>").concat(totalAll, "</strong></span>\n                <span style=\"color:#10b981;\">").concat(QIT._t('Đã quét:'), " <strong>").concat(scannedAll, "</strong></span>\n                <span style=\"color:#f87171;\">").concat(QIT._t('Thiếu:'), " <strong>").concat(Math.max(0, totalAll - scannedAll), "</strong></span>\n            </div>\n        </div>\n    ");
  groups.forEach(function (g, idx) {
    var isSelected = QIT.auditState.activeGroupId === g.id;
    var gTotal = g.targetList.length;
    var gScanned = g.scannedCount || 0;
    var gRem = Math.max(0, gTotal - gScanned);
    var gPct = gTotal > 0 ? gScanned / gTotal * 100 : 0;
    var isDone = gTotal > 0 && gScanned === gTotal;
    var qcNgCount = 0;
    if (QIT.loadedFilesMap.size > 0) {
      g.targetList.forEach(function (it) {
        var m = QIT.findRecordByBarcode(it.rawId);
        if (m && m.record && !QIT.isRecordPass(m.record)) qcNgCount++;
      });
    }
    html += "\n            <div class=\"audit-group-card ".concat(isSelected ? 'active-group-card' : '', " ").concat(isDone ? 'done-group-card' : '', " ").concat(g.locked ? 'locked-group-card' : '', "\" data-qit-click=\"a78\" data-qit-arg-0=\"").concat(QIT.escapeHtml(g.id), "\" style=\"min-width:240px; flex:0 0 auto;\">\n                <div class=\"agc-header\">\n                    <div style=\"min-width:0; flex:1;\">\n                        <div class=\"agc-title\" title=\"").concat(QIT.escapeHtml(g.name), "\">\n                            ").concat(g.locked ? '' : isDone ? '' : '', " ").concat(QIT.escapeHtml(g.name), "\n                        </div>\n                        <div class=\"agc-sub\">").concat(QIT.escapeHtml(g.note || QIT._t('Group #{0} · Tạo lúc {1}', idx + 1, g.createdAt)), "</div>\n                    </div>\n                    <span class=\"agc-pct\" style=\"color:").concat(isDone ? '#10b981' : 'var(--accent-blue)', "; font-weight:800;\">").concat(gPct.toFixed(0), "%</span>\n                </div>\n                <div class=\"agc-progress-track\">\n                    <div class=\"agc-progress-fill ").concat(isDone ? 'fill-done' : '', "\" style=\"width:").concat(gPct.toFixed(1), "%;\"></div>\n                </div>\n                <div class=\"agc-stats-row\">\n                    <span>").concat(QIT._t('Mục tiêu:'), " <strong>").concat(gTotal, "</strong></span>\n                    <span style=\"color:#10b981;\">").concat(QIT._t('Đạt:'), " <strong>").concat(gScanned, "</strong></span>\n                    <span style=\"color:").concat(gRem > 0 ? '#f87171' : 'var(--text-muted)', ";\">").concat(QIT._t('Thiếu:'), " <strong>").concat(gRem, "</strong></span>\n                    ").concat(qcNgCount > 0 ? "<span style=\"color:#ef4444; font-weight:800;\" title=\"".concat(QIT._t('Có {0} sản phẩm trong Group này bị FAIL trong Klippel Log', qcNgCount), "\"> ").concat(qcNgCount, " NG</span>") : '', "\n                </div>\n                <div class=\"agc-actions\" data-qit-click=\"a79\">\n                    <button class=\"agc-btn\" data-qit-click=\"a80\" data-qit-arg-0=\"").concat(QIT.escapeHtml(g.id), "\" title=\"").concat(g.locked ? QIT._t('Mở khóa Group này') : QIT._t('Khóa bảo vệ Group này'), "\">\n                        ").concat(g.locked ? QIT._t(' Mở') : QIT._t(' Khóa'), "\n                    </button>\n                    <button class=\"agc-btn\" data-qit-click=\"a81\" data-qit-arg-0=\"").concat(QIT.escapeHtml(g.id), "\" title=\"").concat(QIT._t('Đổi tên Group'), "\"></button>\n                    <button class=\"agc-btn\" data-qit-click=\"a82\" data-qit-arg-0=\"").concat(QIT.escapeHtml(g.id), "\" title=\"").concat(QIT._t('Xuất Excel riêng Group này'), "\"></button>\n                    <button class=\"agc-btn\" data-qit-click=\"a83\" data-qit-arg-0=\"").concat(QIT.escapeHtml(g.id), "\" title=\"").concat(QIT._t('Đặt lại riêng tiến độ'), "\"></button>\n                    <button class=\"agc-btn agc-btn-danger\" data-qit-click=\"a84\" data-qit-arg-0=\"").concat(QIT.escapeHtml(g.id), "\" title=\"").concat(QIT._t('Xóa Group này'), "\">\u2715</button>\n                </div>\n            </div>\n        ");
  });
  container.innerHTML = html;
};
QIT.toggleAuditRowAccordion = function (itemIndex) {
  var row = document.getElementById("audit-accordion-".concat(itemIndex));
  var icon = document.getElementById("audit-acc-icon-".concat(itemIndex));
  if (!row) return;
  var willShow = row.classList.contains('hidden');
  row.classList.toggle('hidden');
  if (icon) {
    icon.textContent = willShow ? '▾' : '▸';
  }
};
QIT.renderAuditTable = function () {
  var tbody = document.getElementById('audit-table-tbody');
  var countBadge = document.getElementById('audit-filtered-count-label');
  if (!tbody) return;
  if (QIT.VirtualTable) QIT.VirtualTable.clear(tbody);
  var viewItems = QIT.getActiveAuditViewItems();
  if (viewItems.length === 0) {
    tbody.innerHTML = "<tr><td colspan=\"5\" style=\"text-align:center; color:var(--text-muted); padding:28px;\">".concat(QIT._t('Chưa nạp danh sách mục tiêu. Hãy dán danh sách mã vạch, nạp tệp Excel/CSV hoặc bấm [ Nạp Mẫu 3 Group Kiện Hàng].'), "</td></tr>");
    if (countBadge) countBadge.textContent = QIT._t('0 mã');
    return;
  }
  var filter = QIT.auditState.filterStatus || 'ALL';
  var q = (QIT.auditState.searchQuery || '').toUpperCase();
  var filtered = viewItems.filter(function (item) {
    var isScanned = (item.scanCount || 0) > 0;
    var isDup = (item.scanCount || 0) > 1;
    var needsLog = filter === 'KLIPPEL_FAIL' || filter === 'NO_LOG' || !!q;
    var m = QIT.loadedFilesMap.size > 0 && needsLog ? QIT.findRecordByBarcode(item.rawId) : null;
    var rec = m ? m.record : null;
    var isQcFail = rec ? !QIT.isRecordPass(rec) : false;
    var isNoLog = QIT.loadedFilesMap.size > 0 && !rec;
    if (filter === 'SCANNED' && !isScanned) return false;
    if (filter === 'MISSING' && isScanned) return false;
    if (filter === 'DUPLICATE' && !isDup) return false;
    if (filter === 'KLIPPEL_FAIL' && !isQcFail) return false;
    if (filter === 'NO_LOG' && !isNoLog) return false;
    if (q) {
      var hay = "".concat(item.rawId, " ").concat(item.cleanId, " ").concat(item.groupName || '', " ").concat(item.modelHint || '', " ").concat(rec ? rec.stationName : '').toUpperCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (countBadge) {
    countBadge.textContent = QIT._t('Hiển thị {0} / {1} mã', filtered.length, viewItems.length);
  }
  if (filtered.length === 0) {
    tbody.innerHTML = "<tr><td colspan=\"5\" style=\"text-align:center; color:var(--text-muted); padding:24px;\">".concat(QIT._t('Không có mã mục tiêu nào khớp với bộ lọc hiện tại.'), "</td></tr>");
    return;
  }
  function row(item) {
    var html = '';
    var isDone = (item.scanCount || 0) > 0;
    var isDup = (item.scanCount || 0) > 1;
    var statusBadge = '';
    if (isDone) {
      statusBadge = isDup ? "<span class=\"badge-pill badge-warn\">".concat(QIT._t(' LẶP (×{0})', item.scanCount), "</span>") : "<span class=\"badge-pill badge-pass\">".concat(QIT._t('✓ ĐÃ QUÉT'), "</span>");
    } else {
      statusBadge = "<span class=\"badge-pill badge-notfound\">".concat(QIT._t(' CHƯA QUÉT'), "</span>");
    }
    var timeStr = '';
    if (item.firstScanTime) {
      timeStr = item.firstScanTime;
      if (item.lastScanTime && item.lastScanTime !== item.firstScanTime) {
        timeStr += " \u2192 ".concat(item.lastScanTime);
      }
    }
    var klippelCol = "<span style=\"color:var(--text-muted); font-size:11px;\">\u2014</span>";
    var rec = null;
    var isPass = false;
    var reVal = '',
      fsVal = '',
      splVal = '';
    var errs = '';
    if (QIT.loadedFilesMap.size > 0) {
      var matchRec = QIT.findRecordByBarcode(item.rawId);
      if (matchRec && matchRec.record) {
        rec = matchRec.record;
        isPass = QIT.isRecordPass(rec);
        if (rec.metrics) {
          for (var mk in rec.metrics) {
            var low = mk.toLowerCase();
            if (low.startsWith('re')) reVal = "".concat(rec.metrics[mk].value.toFixed(2), " \u03A9");else if (low.startsWith('fs')) fsVal = "".concat(rec.metrics[mk].value.toFixed(1), " Hz");else if (low.includes('level') || low.includes('spl')) splVal = "".concat(rec.metrics[mk].value.toFixed(1), " dB");
          }
        }
        errs = !isPass ? QIT.activeErrors(rec.errors).map(QIT.getMappedName).join(', ') : '';
        klippelCol = "\n                    <div style=\"display:flex; align-items:center; gap:6px;\">\n                        <span class=\"badge-pill ".concat(isPass ? 'badge-pass' : 'badge-fail', "\" style=\"font-size:10.5px; font-weight:800; cursor:pointer;\" data-qit-click=\"a85\" data-qit-arg-0=\"").concat(QIT.escapeHtml(rec.id), "\">\n                            ").concat(isPass ? '✓ PASS' : '✕ FAIL', " \n                        </span>\n                        <span style=\"font-family:var(--font-mono); font-size:11px; color:var(--accent-blue); font-weight:700;\">").concat(QIT.escapeHtml(rec.stationName), "</span>\n                    </div>\n                ");
      } else {
        klippelCol = "<span class=\"badge-pill badge-warn\" style=\"font-size:10px;\">".concat(QIT._t(' Chưa có log'), "</span>");
      }
    }
    html += "\n            <tr class=\"".concat(isDone ? 'row-scanned' : '', " audit-main-row\" data-qit-click=\"a86\" data-qit-arg-0=\"").concat(item.index, "\" style=\"cursor:pointer;\">\n                <td style=\"text-align:center; font-family:var(--font-mono); font-weight:700;\">\n                    <span id=\"audit-acc-icon-").concat(item.index, "\" style=\"font-size:10.5px; color:var(--text-muted); margin-right:4px;\">\u25B8</span>#").concat(item.index, "\n                </td>\n                <td>\n                    <span class=\"meta-chip meta-chip-cyan\" data-qit-click=\"a87\" data-qit-arg-0=\"").concat(QIT.escapeHtml(item.groupId), "\">\n                         ").concat(QIT.escapeHtml(item.groupName || 'Group #1'), "\n                    </span>\n                </td>\n                <td style=\"font-weight:700; font-family:var(--font-mono); color:var(--text-main);\">\n                    ").concat(QIT.escapeHtml(item.rawId), "\n                    ").concat(item.modelHint ? "<div style=\"font-size:10.5px; font-weight:normal; color:var(--text-muted);\">".concat(QIT.escapeHtml(item.modelHint), "</div>") : '', "\n                </td>\n                <td>\n                    ").concat(statusBadge, "\n                    ").concat(timeStr ? "<div style=\"font-family:var(--font-mono); font-size:10.5px; color:var(--text-muted); margin-top:2px;\">".concat(QIT.escapeHtml(timeStr), "</div>") : '', "\n                </td>\n                <td>\n                    ").concat(klippelCol, "\n                </td>\n            </tr>\n            <tr id=\"audit-accordion-").concat(item.index, "\" class=\"audit-accordion-row hidden\">\n                <td colspan=\"5\" style=\"background:var(--bg-surface-elevated); padding:10px 16px; border-bottom:1px solid var(--border-color);\">\n                    <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;\">\n                        <div style=\"display:flex; flex-direction:column; gap:4px; font-size:11.5px;\">\n                            <div>\n                                <span style=\"color:var(--text-muted);\">").concat(QIT._t('Mã vạch gốc:'), "</span> <strong style=\"font-family:var(--font-mono); color:var(--text-main);\">").concat(QIT.escapeHtml(item.rawId), "</strong>\n                                ").concat(item.serialOnly ? " &nbsp;\xB7&nbsp; <span style=\"color:var(--text-muted);\">".concat(QIT._t('Serial tách:'), "</span> <span style=\"font-family:var(--font-mono); color:var(--accent-cyan); font-weight:700;\">").concat(QIT.escapeHtml(item.serialOnly), "</span>") : '', "\n                            </div>\n                            <div>\n                                <span style=\"color:var(--text-muted);\">").concat(QIT._t('Số lần quét:'), "</span> <strong>").concat(item.scanCount || 0, "</strong>\n                                ").concat(timeStr ? " &nbsp;\xB7&nbsp; <span style=\"color:var(--text-muted);\">".concat(QIT._t('Thời gian:'), "</span> <span style=\"font-family:var(--font-mono);\">").concat(QIT.escapeHtml(timeStr), "</span>") : '', "\n                            </div>\n                            ").concat(rec ? "\n                                <div style=\"display:flex; align-items:center; gap:8px; margin-top:2px; font-family:var(--font-mono); font-size:11px;\">\n                                    <span style=\"color:var(--text-muted);\">".concat(QIT._t('Trạm đo:'), "</span> <strong>").concat(QIT.escapeHtml(rec.stationName), "</strong>\n                                    ").concat(reVal ? "\xB7 <span>Re: <strong>".concat(reVal, "</strong></span>") : '', "\n                                    ").concat(fsVal ? "\xB7 <span>fs: <strong>".concat(fsVal, "</strong></span>") : '', "\n                                    ").concat(splVal ? "\xB7 <span>SPL: <strong>".concat(splVal, "</strong></span>") : '', "\n                                </div>\n                                ").concat(errs ? "<div style=\"color:#f87171; font-weight:700; font-size:11px;\"> ".concat(QIT._t('Lỗi Klippel:'), " ").concat(QIT.escapeHtml(errs), "</div>") : '', "\n                            ") : '', "\n                        </div>\n                        <div style=\"display:flex; gap:6px;\">\n                            ").concat(rec ? "<button class=\"btn btn-sm btn-outline\" style=\"padding:4px 10px; font-size:11px;\" data-qit-click=\"a85\" data-qit-arg-0=\"".concat(QIT.escapeHtml(rec.id), "\"> ").concat(QIT._t('Xem Chi Tiết Klippel'), "</button>") : '', "\n                            <button class=\"btn btn-sm ").concat(isDone ? 'btn-secondary' : 'btn-primary', "\" style=\"padding:4px 10px; font-size:11px;\" data-qit-click=\"a88\" data-qit-arg-0=\"").concat(QIT.escapeHtml(item.groupId), "\" data-qit-arg-1=\"").concat(item.index, "\">\n                                ").concat(isDone ? QIT._t(' Hoàn tác quét') : QIT._t('✓ Đánh dấu đã quét'), "\n                            </button>\n                        </div>\n                    </div>\n                </td>\n            </tr>\n        ");
    return html;
  }
  if (QIT.VirtualTable && tbody.closest) {
    QIT.VirtualTable.mount(tbody, { rows: filtered, columns: 5, rowHeight: 52, renderRow: row });
  } else { tbody.innerHTML = filtered.map(row).join(''); }

};
QIT.resetAuditList = function () {
  QIT.openAppDialog({
    title: QIT._t(' Xóa Toàn Bộ Các Group Đối Soát'),
    message: QIT._t('Bạn có chắc muốn xóa toàn bộ các Group và danh sách đối soát hiện tại? (Nếu chỉ muốn đặt lại 1 Group, hãy bấm nút [ Reset] trên thẻ Group đó).'),
    confirmText: QIT._t('Xóa Tất Cả Group'),
    danger: true,
    onConfirm: function onConfirm() {
      QIT.auditState.groups = [];
      QIT.auditState.activeGroupId = 'ALL';
      QIT.auditState.targetList = [];
      QIT.auditState.scannedCount = 0;
      QIT.auditState.duplicateCount = 0;
      QIT.auditState.strangerList = [];
      QIT.auditState.scanLog = [];
      try {
        localStorage.removeItem(QIT.LS.AUDIT);
      } catch (e) {}
      var textarea = document.getElementById('audit-target-input');
      if (textarea) textarea.value = '';
      QIT.renderAuditDashboard();
      QIT.showToast(QIT._t('Đã làm mới toàn bộ danh sách đối soát'), 'info');
    }
  });
};
})(window.QIT);
