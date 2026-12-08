/* tabs/audit-model.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.saveAuditStateToStorage = function () {
  if (QIT.bus) QIT.bus.emit('audit:changed');
  try {
    var serialized = {
      groups: QIT.auditState.groups,
      activeGroupId: QIT.auditState.activeGroupId,
      scanScope: QIT.auditState.scanScope,
      autoSwitchGroup: QIT.auditState.autoSwitchGroup,
      warnOnKlippelFail: QIT.auditState.warnOnKlippelFail,
      strangerList: (QIT.auditState.strangerList || []).slice(0, 100),
      scanLog: (QIT.auditState.scanLog || []).slice(0, 200)
    };
    localStorage.setItem(QIT.LS.AUDIT, JSON.stringify(serialized));
  } catch (e) {}
};
QIT.loadAuditStateFromStorage = function () {
  try {
    var raw = localStorage.getItem(QIT.LS.AUDIT);
    if (!raw) return false;
    var parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.groups) && parsed.groups.length > 0) {
      QIT.auditState.groups = parsed.groups;
      QIT.auditState.activeGroupId = parsed.activeGroupId || 'ALL';
      QIT.auditState.scanScope = parsed.scanScope || QIT.CFG.AUDIT_SCAN_SCOPE || 'GLOBAL';
      QIT.auditState.autoSwitchGroup = parsed.autoSwitchGroup !== false;
      QIT.auditState.warnOnKlippelFail = parsed.warnOnKlippelFail !== false;
      QIT.auditState.strangerList = Array.isArray(parsed.strangerList) ? parsed.strangerList : [];
      QIT.auditState.scanLog = Array.isArray(parsed.scanLog) ? parsed.scanLog : [];
      QIT.syncAuditFlatState();
      return true;
    }
  } catch (e) {}
  return false;
};
QIT.createAuditTargetItem = function (rawId, indexInGroup, groupId, groupName) {
  var note = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '';
  var cleanRaw = QIT.sanitizeIdentifier(rawId);
  var idInfo = typeof QIT.parseIdentifier === 'function' ? QIT.parseIdentifier(cleanRaw, '', null, indexInGroup, '') : {
    displayID: cleanRaw,
    cleanSN: QIT.getAlphaNum(cleanRaw),
    cleanSeri: QIT.getAlphaNum(cleanRaw),
    modelName: '',
    serialNo: cleanRaw
  };
  return {
    index: indexInGroup,
    groupId: groupId,
    groupName: groupName,
    rawId: cleanRaw,
    cleanId: idInfo.cleanSN || QIT.getAlphaNum(cleanRaw),
    cleanSeri: idInfo.cleanSeri || QIT.getAlphaNum(cleanRaw),
    modelHint: idInfo.modelName && idInfo.modelName !== 'STANDARD_MODEL' ? idInfo.modelName : '',
    serialOnly: idInfo.serialNo || cleanRaw,
    note: note || '',
    scanCount: 0,
    firstScanTime: null,
    lastScanTime: null
  };
};
QIT.createAuditGroupObject = function (name, rawLines) {
  var note = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  var existingItems = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
  var groupId = 'GRP_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
  var cleanName = (name || '').trim() || "Group #".concat((QIT.auditState.groups ? QIT.auditState.groups.length : 0) + 1);
  var items = [];
  if (Array.isArray(existingItems)) {
    items = existingItems.map(function (it, idx) {
      return Object.assign({}, it, {
        index: idx + 1,
        groupId: groupId,
        groupName: cleanName
      });
    });
  } else if (Array.isArray(rawLines)) {
    items = rawLines.map(function (lineObj, idx) {
      if (typeof lineObj === 'string') {
        return QIT.createAuditTargetItem(lineObj, idx + 1, groupId, cleanName);
      }
      return QIT.createAuditTargetItem(lineObj.rawId, idx + 1, groupId, cleanName, lineObj.note || '');
    });
  }
  var scannedCount = items.filter(function (i) {
    return i.scanCount > 0;
  }).length;
  var duplicateCount = items.reduce(function (acc, i) {
    return acc + Math.max(0, (i.scanCount || 0) - 1);
  }, 0);
  return {
    id: groupId,
    name: cleanName,
    note: note || '',
    locked: false,
    createdAt: new Date().toLocaleTimeString('vi-VN', {
      hour12: false
    }),
    targetList: items,
    scannedCount: scannedCount,
    duplicateCount: duplicateCount
  };
};
QIT.syncAuditFlatState = function () {
  if (!Array.isArray(QIT.auditState.groups)) {
    QIT.auditState.groups = [];
  }
  var globalIdx = 1;
  var allTargets = [];
  var totalScanned = 0;
  var totalDup = 0;
  QIT.auditState.groups.forEach(function (g) {
    if (!Array.isArray(g.targetList)) g.targetList = [];
    g.scannedCount = 0;
    g.duplicateCount = 0;
    g.targetList.forEach(function (item, idx) {
      item.index = idx + 1;
      item.globalIndex = globalIdx++;
      item.groupId = g.id;
      item.groupName = g.name;
      if ((item.scanCount || 0) > 0) {
        g.scannedCount++;
        totalScanned++;
      }
      if ((item.scanCount || 0) > 1) {
        g.duplicateCount += item.scanCount - 1;
        totalDup += item.scanCount - 1;
      }
      allTargets.push(item);
    });
  });

  // Kiểm tra nếu activeGroupId không còn tồn tại
  if (QIT.auditState.activeGroupId !== 'ALL' && !QIT.auditState.groups.some(function (g) {
    return g.id === QIT.auditState.activeGroupId;
  })) {
    QIT.auditState.activeGroupId = QIT.auditState.groups.length === 1 ? QIT.auditState.groups[0].id : 'ALL';
  }
  QIT.auditState.targetList = allTargets;
  QIT.auditState.scannedCount = totalScanned;
  QIT.auditState.duplicateCount = totalDup;
  QIT.saveAuditStateToStorage();
  if (typeof QIT.updateStatusBar === 'function') QIT.updateStatusBar();
};
QIT.syncAuditWithKlippelLogs = function () {
  if (QIT.currentTab === 'audit') {
    QIT.renderAuditDashboard();
  }
};
QIT.parseRawTextIntoGroupSpecs = function (rawText, defaultGroupName) {
  var lines = String(rawText || '').split(/\r?\n/).map(function (l) {
    return l.trim();
  }).filter(Boolean);
  var groupMap = new Map(); // groupName -> Array<{ rawId, note }>
  var currentGroup = (defaultGroupName || '').trim() || QIT._t('Group #01 · Danh Sách Chính');
  lines.forEach(function (line) {
    // Bỏ qua dòng tiêu đề bảng
    var lower = line.toLowerCase();
    if (lower === 'serial' || lower === 'serialnumber' || lower === 'stt,serial' || lower === 'group,serial' || lower.startsWith('stt\t')) {
      return;
    }

    // Kiểm tra cú pháp Header Group: # Tên Group, [Tên Group], === Tên Group ===, GROUP: Tên Group
    var headerMatch = line.match(/^(?:#+|\[|===+|group\s*[:\-]|kiện\s*[:\-]|thùng\s*[:\-]|pallet\s*[:\-])\s*(.+?)(?:\]|===+)?$/i);
    if (headerMatch && headerMatch[1]) {
      currentGroup = headerMatch[1].trim();
      if (!groupMap.has(currentGroup)) groupMap.set(currentGroup, []);
      return;
    }

    // Kiểm tra định dạng 2 cột: GroupName , SerialNumber hoặc GroupName \t SerialNumber
    if (line.includes('\t') || line.includes(',') || line.includes(';')) {
      var delim = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
      var parts = line.split(delim).map(function (s) {
        return s.trim().replace(/^["']|["']$/g, '');
      }).filter(Boolean);
      if (parts.length >= 2) {
        // Nếu cột 1 là số thứ tự (1, 2, 3...) thì cột 2 là Serial, cột 3 (nếu có) là Group
        if (/^\d+$/.test(parts[0])) {
          var serial = parts[1];
          var grp = parts[2] || currentGroup;
          if (!groupMap.has(grp)) groupMap.set(grp, []);
          groupMap.get(grp).push({
            rawId: serial,
            note: parts[3] || ''
          });
          return;
        } else {
          // Cột 1 là Tên Group, Cột 2 là Mã Serial
          var _grp = parts[0];
          var _serial = parts[1];
          if (_serial && _serial.length >= 2 && !/^(serial|mã|target|id)$/i.test(_serial)) {
            if (!groupMap.has(_grp)) groupMap.set(_grp, []);
            groupMap.get(_grp).push({
              rawId: _serial,
              note: parts[2] || ''
            });
            return;
          }
        }
      }
    }
    if (!groupMap.has(currentGroup)) {
      groupMap.set(currentGroup, []);
    }
    groupMap.get(currentGroup).push({
      rawId: line,
      note: ''
    });
  });
  var result = [];
  groupMap.forEach(function (items, name) {
    if (items.length > 0) {
      result.push({
        name: name,
        items: items
      });
    }
  });
  return result;
};
QIT.splitAuditIntoGroups = function (mode) {
  if (!QIT.auditState.targetList || QIT.auditState.targetList.length === 0) {
    QIT.showToast(QIT._t(' Chưa có danh sách mục tiêu để tách Group. Hãy nạp danh sách hoặc bấm [Nạp Mẫu 4 Group].'), 'warning');
    return;
  }
  var allItems = QIT.auditState.targetList.slice();
  if (mode === 'BATCH_SIZE') {
    var sizeInput = document.getElementById('audit-batch-size-input');
    var batchSize = Math.max(1, parseInt(sizeInput ? sizeInput.value : QIT.CFG.AUDIT_DEFAULT_BATCH_SIZE, 10) || 10);
    QIT.CFG.AUDIT_DEFAULT_BATCH_SIZE = batchSize;
    QIT.saveCustomConfig();
    var newGroups = [];
    var totalBatches = Math.ceil(allItems.length / batchSize);
    for (var b = 0; b < totalBatches; b++) {
      var slice = allItems.slice(b * batchSize, (b + 1) * batchSize);
      var startNum = b * batchSize + 1;
      var endNum = b * batchSize + slice.length;
      var gName = QIT._t('Thùng #{0} ({1}–{2})', String(b + 1).padStart(2, '0'), startNum, endNum);
      newGroups.push(QIT.createAuditGroupObject(gName, null, QIT._t('Quy cách {0} PCS/thùng', batchSize), slice));
    }
    QIT.auditState.groups = newGroups;
    QIT.auditState.activeGroupId = 'ALL';
    QIT.syncAuditFlatState();
    QIT.renderAuditDashboard();
    QIT.showToast(QIT._t(' Đã chia tách {0} mã thành {1} Thùng/Group ({2} PCS/Group)!', allItems.length, newGroups.length, batchSize), 'success');
  } else if (mode === 'MODEL_PREFIX') {
    var map = new Map();
    allItems.forEach(function (item) {
      var groupKey = item.modelHint || '';
      if (!groupKey && QIT.loadedFilesMap.size > 0) {
        var m = QIT.findRecordByBarcode(item.rawId);
        if (m && m.record) {
          groupKey = m.record.modelName ? "".concat(m.record.modelName, " (").concat(m.record.stationName, ")") : m.record.stationName;
        }
      }
      if (!groupKey) {
        if (item.rawId.includes('_')) groupKey = 'Model ' + item.rawId.split('_')[0];else if (item.rawId.includes('-')) groupKey = QIT._t('Lô ') + item.rawId.split('-').slice(0, 2).join('-');else groupKey = 'Prefix ' + item.rawId.slice(0, 6).toUpperCase();
      }
      if (!map.has(groupKey)) map.set(groupKey, []);
      map.get(groupKey).push(item);
    });
    var _newGroups = [];
    map.forEach(function (list, key) {
      _newGroups.push(QIT.createAuditGroupObject(key, null, QIT._t('{0} sản phẩm', list.length), list));
    });
    QIT.auditState.groups = _newGroups;
    QIT.auditState.activeGroupId = 'ALL';
    QIT.syncAuditFlatState();
    QIT.renderAuditDashboard();
    QIT.showToast(QIT._t(' Đã tự động phân loại thành {0} Group theo Model / Tiền tố!', _newGroups.length), 'success');
  } else if (mode === 'KLIPPEL_STATUS') {
    var passList = [];
    var failList = [];
    var noLogList = [];
    allItems.forEach(function (item) {
      var m = QIT.loadedFilesMap.size > 0 ? QIT.findRecordByBarcode(item.rawId) : null;
      if (!m || !m.record) {
        noLogList.push(item);
      } else if (QIT.isRecordPass(m.record)) {
        passList.push(item);
      } else {
        failList.push(item);
      }
    });
    var _newGroups2 = [];
    if (passList.length > 0) _newGroups2.push(QIT.createAuditGroupObject(QIT._t('✓ Group Đạt Chuẩn Klippel (PASS)'), null, QIT._t('Đủ điều kiện đóng gói xuất kho'), passList));
    if (failList.length > 0) _newGroups2.push(QIT.createAuditGroupObject(QIT._t('✕ Group Hàng Lỗi Klippel (FAIL/NG)'), null, QIT._t('Cần cách ly / Không được xuất kho'), failList));
    if (noLogList.length > 0) _newGroups2.push(QIT.createAuditGroupObject(QIT._t(' Group Chưa Có Log Đo'), null, QIT._t('Cần kiểm tra lại trên trạm Klippel'), noLogList));
    QIT.auditState.groups = _newGroups2;
    QIT.auditState.activeGroupId = 'ALL';
    QIT.syncAuditFlatState();
    QIT.renderAuditDashboard();
    QIT.showToast(QIT._t(' Đã tách thành {0} Group theo phán định chất lượng Klippel QC!', _newGroups2.length), 'success');
  }
};
})(window.QIT);

(function (QIT) {
"use strict";
QIT.handleAuditScan = function (rawBarcode) {
  if (!QIT.auditState.targetList || QIT.auditState.targetList.length === 0) {
    QIT.showToast(QIT._t(' Chưa có danh sách mục tiêu. Vui lòng nạp danh sách trước.'), 'warning');
    return;
  }

  // Nếu người dùng truyền trực tiếp auditState.targetList mà chưa có auditState.groups (tương thích ngược)
  if (!QIT.auditState.groups || QIT.auditState.groups.length === 0) {
    var fallbackGrp = QIT.createAuditGroupObject(QIT._t('Group #01 · Mặc Định'), null, '', QIT.auditState.targetList);
    QIT.auditState.groups = [fallbackGrp];
    QIT.syncAuditFlatState();
  }
  var activeGrp = QIT.auditState.activeGroupId !== 'ALL' ? QIT.auditState.groups.find(function (g) {
    return g.id === QIT.auditState.activeGroupId;
  }) : null;
  var isStrictActiveScope = QIT.auditState.scanScope === 'ACTIVE' && activeGrp;
  var primaryPool = isStrictActiveScope ? activeGrp.targetList : QIT.auditState.targetList;
  var matchRes = QIT.matchScanToTargets(rawBarcode, primaryPool, QIT.CFG.SCAN_MATCH_MODE || 'flex');
  var nowStr = new Date().toLocaleTimeString('vi-VN', {
    hour12: false
  });
  var logEntry = {
    time: nowStr,
    rawScan: rawBarcode,
    result: matchRes.result,
    groupName: activeGrp ? activeGrp.name : QIT._t('Toàn bộ'),
    targetItem: null,
    klippelVerdict: null
  };
  if (matchRes.result === 'MATCH' && matchRes.best) {
    var item = matchRes.best;
    var owningGroup = QIT.auditState.groups.find(function (g) {
      return g.id === item.groupId;
    });

    // Kiểm tra nếu Group chứa mã này đã bị Khóa (Locked)
    if (owningGroup && owningGroup.locked) {
      QIT.playScanSound('FAIL');
      logEntry.result = 'GROUP_LOCKED';
      logEntry.groupName = owningGroup.name;
      logEntry.targetItem = item;
      QIT.auditState.scanLog.unshift(logEntry);
      QIT.updateAuditHeroBanner(logEntry);
      QIT.saveAuditStateToStorage();
      QIT.renderAuditDashboard();
      QIT.showToast(QIT._t(' TỪ CHỐI: [{0}] đã khóa hoàn tất, không nhận thêm mã quét!', owningGroup.name), 'error');
      return;
    }
    var isFirstScan = item.scanCount === 0;
    item.scanCount++;
    if (!item.firstScanTime) item.firstScanTime = nowStr;
    item.lastScanTime = nowStr;

    // Tự động nhảy sang Group vừa khớp nếu đang ở chế độ xem từng Group và bật Auto-Switch
    if (!isStrictActiveScope && QIT.auditState.autoSwitchGroup && QIT.auditState.activeGroupId !== 'ALL' && owningGroup && QIT.auditState.activeGroupId !== owningGroup.id) {
      QIT.auditState.activeGroupId = owningGroup.id;
    }

    // Kiểm tra chất lượng Klippel QC của mã vừa quét (Outgoing Quality Gate)
    var klippelRec = null;
    var isKlippelFail = false;
    if (QIT.loadedFilesMap.size > 0) {
      var klMatch = QIT.findRecordByBarcode(item.rawId);
      if (klMatch && klMatch.record) {
        klippelRec = klMatch.record;
        isKlippelFail = !QIT.isRecordPass(klippelRec);
        logEntry.klippelVerdict = isKlippelFail ? 'FAIL' : 'PASS';
      }
    }
    logEntry.groupName = owningGroup ? owningGroup.name : item.groupName || 'Group #1';
    logEntry.targetItem = item;
    QIT.syncAuditFlatState();
    if (isKlippelFail && QIT.auditState.warnOnKlippelFail) {
      QIT.playScanSound('FAIL');
      QIT.showToast(QIT._t(' CẢNH BÁO NG: Mã [{0}] khớp tại [{1}] nhưng bị LỖI (FAIL) trong Klippel QC!', item.rawId, logEntry.groupName), 'error');
    } else if (isFirstScan) {
      QIT.playScanSound('PASS');
      // Kiểm tra nếu Group vừa hoàn thành 100%
      if (owningGroup && owningGroup.scannedCount === owningGroup.targetList.length) {
        if (typeof QIT.triggerConfetti === 'function') QIT.triggerConfetti();
        QIT.showToast(QIT._t(' HOÀN TẤT 100% [{0}] ({1}/{2} mã)!', owningGroup.name, owningGroup.scannedCount, owningGroup.targetList.length), 'success');
      } else {
        QIT.showToast(QIT._t('✓ Khớp [{0}]: {1} (#{2})', logEntry.groupName, item.rawId, item.index), 'success');
      }
    } else {
      QIT.playScanSound('DUPLICATE');
      logEntry.result = 'DUPLICATE';
      QIT.showToast(QIT._t(' Quét lặp lần {0} tại [{1}]: {2}', item.scanCount, logEntry.groupName, item.rawId), 'warning');
    }
  } else if (matchRes.result === 'AMBIGUOUS') {
    QIT.playScanSound('NOT_FOUND');
    QIT.showToast(QIT._t(' Nhập nhằng ({0} mã trùng độ khớp)', matchRes.candidates.length), 'warning');
  } else {
    // Nếu đang khóa trong Group hiện tại (ACTIVE), kiểm tra xem mã này có nằm ở Group KHÁC không!
    if (isStrictActiveScope) {
      var globalCheck = QIT.matchScanToTargets(rawBarcode, QIT.auditState.targetList, QIT.CFG.SCAN_MATCH_MODE || 'flex');
      if (globalCheck.result === 'MATCH' && globalCheck.best) {
        var otherItem = globalCheck.best;
        var otherGroup = QIT.auditState.groups.find(function (g) {
          return g.id === otherItem.groupId;
        });
        QIT.playScanSound('FAIL');
        logEntry.result = 'WRONG_GROUP';
        logEntry.groupName = otherGroup ? otherGroup.name : QIT._t('Group khác');
        logEntry.targetItem = otherItem;
        QIT.auditState.scanLog.unshift(logEntry);
        QIT.updateAuditHeroBanner(logEntry);
        QIT.saveAuditStateToStorage();
        QIT.renderAuditDashboard();
        QIT.showToast(QIT._t(' NHẦM KIỆN HÀNG: Mã [{0}] thuộc [{1}], KHÔNG thuộc [{2}]!', otherItem.rawId, logEntry.groupName, activeGrp.name), 'error');
        return;
      }
    }
    QIT.playScanSound('NOT_FOUND');
    QIT.auditState.strangerList.unshift({
      time: nowStr,
      rawScan: rawBarcode,
      cleanScan: QIT.getAlphaNum(rawBarcode),
      activeGroupName: activeGrp ? activeGrp.name : QIT._t('Toàn bộ')
    });
    QIT.showToast(QIT._t('✕ MÃ LẠ: [{0}] không có trong danh sách mục tiêu!', rawBarcode), 'error');
  }
  QIT.auditState.scanLog.unshift(logEntry);
  if (QIT.auditState.scanLog.length > 200) QIT.auditState.scanLog.pop();
  QIT.updateAuditHeroBanner(logEntry);
  QIT.saveAuditStateToStorage();
  QIT.renderAuditDashboard();
};
})(window.QIT);
