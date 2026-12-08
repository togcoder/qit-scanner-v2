(function (QIT) {
"use strict";
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ════════════ HỆ THỐNG ĐỐI SOÁT DANH SÁCH ĐA GROUP ĐỘC LẬP (MULTI-GROUP AUDIT ENGINE) V2 PRO ════════════ */
/**
 * Lưu và khôi phục trạng thái Multi-Group Audit từ LocalStorage
 */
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
/**
 * Tạo đối tượng mục tiêu chuẩn hóa kèm tách Model/Serial và liên kết Klippel QC
 */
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
/**
 * Tạo một Group kiểm soát mới
 */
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
/**
 * Đồng bộ trạng thái phẳng (auditState.targetList & auditState.scannedCount) từ danh sách các Group
 * Bảo đảm tương thích 100% với mọi hàm xuất báo cáo và bộ kiểm thử tự động.
 */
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
/**
 * Phân tích văn bản đầu vào thành 1 hoặc nhiều Group:
 * Hỗ trợ:
 * 1) Tiêu đề nhóm: "# Tên Group", "[Tên Group]", "=== Tên Group ===", "GROUP: Tên Group"
 * 2) Định dạng 2 cột CSV/TSV: "Tên Group, Mã_Serial" hoặc "Tên Group \t Mã_Serial"
 * 3) Danh sách mã đơn thuần (1 mã / dòng)
 */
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
/**
 * Nạp danh sách mã mục tiêu từ ô nhập liệu (Hỗ trợ cả Ghi đè danh sách mới hoặc Thêm thành Group mới)
 */
QIT.loadAuditTargetList = function () {
  var appendAsNewGroup = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var textarea = document.getElementById('audit-target-input');
  var nameInput = document.getElementById('audit-group-name-input');
  var noteInput = document.getElementById('audit-group-note-input');
  if (!textarea) return;
  var rawText = textarea.value.trim();
  if (!rawText) {
    QIT.showToast(QIT._t(' Vui lòng dán danh sách mã cần kiểm tra vào ô nhập liệu.'), 'warning');
    return;
  }
  var customGroupName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Group #".concat(String((appendAsNewGroup ? QIT.auditState.groups.length : 0) + 1).padStart(2, '0'));
  var customNote = noteInput && noteInput.value.trim() ? noteInput.value.trim() : '';
  var specs = QIT.parseRawTextIntoGroupSpecs(rawText, customGroupName);
  if (specs.length === 0) return;
  if (!appendAsNewGroup) {
    QIT.auditState.groups = [];
    QIT.auditState.scanLog = [];
    QIT.auditState.strangerList = [];
  }
  var addedItemsCount = 0;
  var lastCreatedGroupId = null;
  specs.forEach(function (sp) {
    var grp = QIT.createAuditGroupObject(sp.name, sp.items, customNote);
    QIT.auditState.groups.push(grp);
    addedItemsCount += grp.targetList.length;
    lastCreatedGroupId = grp.id;
  });
  if (QIT.auditState.groups.length === 1) {
    QIT.auditState.activeGroupId = QIT.auditState.groups[0].id;
  } else if (appendAsNewGroup && lastCreatedGroupId) {
    QIT.auditState.activeGroupId = lastCreatedGroupId;
  } else {
    QIT.auditState.activeGroupId = 'ALL';
  }
  if (nameInput) nameInput.value = '';
  if (noteInput) noteInput.value = '';
  QIT.syncAuditFlatState();
  QIT.renderAuditDashboard();
  QIT.showToast(QIT._t(' Đã nạp {0} mã mục tiêu vào {1} Group kiểm soát!', addedItemsCount, specs.length), 'success');
};
/**
 * Nạp tệp danh sách mã mục tiêu từ file (.xlsx, .xls, .csv, .txt) — Tự động tách Group theo Sheet hoặc Cột Group
 */
QIT.handleAuditFileUpload = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(fileInput) {
    var file, fileName, baseName, ext, structuredLines, arrayBuffer, workbook, text, textarea, nameInput, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          if (!(!fileInput || !fileInput.files || fileInput.files.length === 0)) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          file = fileInput.files[0];
          fileName = file.name;
          baseName = fileName.replace(/\.[^/.]+$/, '');
          ext = fileName.slice(fileName.lastIndexOf('.')).toLowerCase();
          _context.p = 2;
          QIT.showToast(QIT._t(' Đang nạp tệp danh sách: {0}...', fileName), 'info');
          structuredLines = [];
          if (!(ext === '.xlsx' || ext === '.xls')) {
            _context.n = 6;
            break;
          }
          if (!(typeof ExcelJS === 'undefined')) {
            _context.n = 3;
            break;
          }
          QIT.showToast(QIT._t(' Thư viện ExcelJS chưa tải xong. Vui lòng thử lại sau giây lát.'), 'warning');
          return _context.a(2);
        case 3:
          _context.n = 4;
          return file.arrayBuffer();
        case 4:
          arrayBuffer = _context.v;
          workbook = new ExcelJS.Workbook();
          _context.n = 5;
          return workbook.xlsx.load(arrayBuffer);
        case 5:
          workbook.worksheets.forEach(function (worksheet) {
            var sheetGroup = workbook.worksheets.length > 1 ? "".concat(baseName, " - ").concat(worksheet.name) : baseName;
            var sheetItems = [];
            worksheet.eachRow(function (row, rowNumber) {
              var vals = [];
              row.eachCell(function (cell) {
                if (cell.value != null) vals.push(String(cell.value).trim());
              });
              if (vals.length === 0) return;
              var firstLower = vals[0].toLowerCase();
              if (firstLower.includes('serial') || firstLower === 'stt' || firstLower === 'mã' || firstLower === 'group') return;
              if (vals.length >= 2 && !/^\d+$/.test(vals[0])) {
                // Cột 1 là Group, Cột 2 là Serial
                structuredLines.push("".concat(vals[0], "\t").concat(vals[1]));
              } else if (vals.length >= 2 && /^\d+$/.test(vals[0])) {
                // Cột 1 là STT, Cột 2 là Serial, Cột 3 (nếu có) là Group
                var grp = vals[2] || sheetGroup;
                structuredLines.push("".concat(grp, "\t").concat(vals[1]));
              } else if (vals[0].length >= 2) {
                sheetItems.push(vals[0]);
              }
            });
            if (sheetItems.length > 0) {
              structuredLines.push("# ".concat(sheetGroup));
              sheetItems.forEach(function (s) {
                return structuredLines.push(s);
              });
            }
          });
          _context.n = 8;
          break;
        case 6:
          _context.n = 7;
          return file.text();
        case 7:
          text = _context.v;
          structuredLines = text.split(/\r?\n/).map(function (l) {
            return l.trim();
          }).filter(Boolean);
        case 8:
          if (!(structuredLines.length === 0)) {
            _context.n = 9;
            break;
          }
          QIT.showToast(QIT._t(' Không tìm thấy mã hợp lệ trong tệp đã chọn.'), 'warning');
          return _context.a(2);
        case 9:
          textarea = document.getElementById('audit-target-input');
          if (textarea) {
            textarea.value = structuredLines.join('\n');
          }
          nameInput = document.getElementById('audit-group-name-input');
          if (nameInput && !nameInput.value.trim()) {
            nameInput.value = baseName;
          }
          QIT.loadAuditTargetList(QIT.auditState.groups.length > 0);
          _context.n = 11;
          break;
        case 10:
          _context.p = 10;
          _t = _context.v;
          console.error('Lỗi khi nạp tệp danh sách:', _t);
          QIT.showToast(QIT._t(' Lỗi khi đọc tệp: {0}', _t.message), 'error');
        case 11:
          _context.p = 11;
          fileInput.value = '';
          return _context.f(11);
        case 12:
          return _context.a(2);
      }
    }, _callee, null, [[2, 10, 11, 12]]);
  }));
  return function (_x) {
    return _ref.apply(this, arguments);
  };
}();
/**
 *  CÔNG CỤ TÁCH GROUP TỰ ĐỘNG (AUTO-SPLIT GROUPS)
 * 1) 'BATCH_SIZE': Chia danh sách hiện tại thành các Thùng/Kiện theo số lượng định mức (VD: 10, 20, 50 PCS/thùng)
 * 2) 'MODEL_PREFIX': Tự động gom nhóm theo Tiền tố Model hoặc Model/Trạm trong Klippel Log
 * 3) 'KLIPPEL_STATUS': Tách riêng Group Đạt (PASS), Group Lỗi (FAIL/NG) và Group Chưa Đo
 */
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
/**
 * Nạp bộ dữ liệu mẫu 4 Group Kiểm Tra Danh Sách (liên kết trực tiếp với dữ liệu Klippel Log)
 */
QIT.loadDemoMultiGroupAudit = function () {
  var silent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var demoText = [QIT._t('# Kiện #01 · Pallet A (Chuyền SAS208-01)'), 'P2001315-10-B_SIEV261531B1001', 'P2001315-10-B_SIEV261531B1002', 'P2001315-10-B_SIEV261531B1003', 'P2001315-10-B_SIEV261531B1004', 'P2001315-10-B_SIEV261531B1005', 'P2001315-10-B_SIEV261531B1006', QIT._t('# Kiện #02 · Pallet B (Chuyền SAS208-02)'), 'P2001315-10-B_SIEV261531B1007', 'P2001315-10-B_SIEV261531B1008', 'P2001315-10-B_SIEV261531B1009', 'P2001315-10-B_SIEV261531B1010', 'P2001315-10-B_SIEV261531B1011', 'P2001315-10-B_SIEV261531B1012', QIT._t('# Kiện #03 · Lô Loa Woofer (Chuyền SFS203-01)'), '655983-WOOFER_WFR261016C2001', '655983-WOOFER_WFR261016C2002', '655983-WOOFER_WFR261016C2003', '655983-WOOFER_WFR261016C2004', '655983-WOOFER_WFR261016C2005'].join('\n');
  var textarea = document.getElementById('audit-target-input');
  if (textarea) textarea.value = demoText;
  var specs = QIT.parseRawTextIntoGroupSpecs(demoText, 'Kiện #01');
  QIT.auditState.groups = specs.map(function (sp, i) {
    return QIT.createAuditGroupObject(sp.name, sp.items, QIT._t('Lô xuất kho #0{0}', i + 1));
  });
  QIT.auditState.activeGroupId = 'ALL';
  QIT.auditState.scanLog = [];
  QIT.auditState.strangerList = [];

  // Đánh dấu mẫu một vài mã đã quét ở Kiện #01 để người dùng thấy trực quan ngay
  if (QIT.auditState.groups[0] && QIT.auditState.groups[0].targetList.length >= 3) {
    var nowStr = new Date().toLocaleTimeString('vi-VN', {
      hour12: false
    });
    QIT.auditState.groups[0].targetList[0].scanCount = 1;
    QIT.auditState.groups[0].targetList[0].firstScanTime = nowStr;
    QIT.auditState.groups[0].targetList[0].lastScanTime = nowStr;
    QIT.auditState.groups[0].targetList[1].scanCount = 1;
    QIT.auditState.groups[0].targetList[1].firstScanTime = nowStr;
    QIT.auditState.groups[0].targetList[1].lastScanTime = nowStr;
  }
  QIT.syncAuditFlatState();
  QIT.renderAuditDashboard();
  if (!silent) {
    QIT.showToast(QIT._t(' Đã khởi tạo 3 Group Kiểm Soát Kiện Hàng Mẫu!'), 'success');
  }
};
/**
 * Chọn Group đang làm việc ('ALL' hoặc ID của Group cụ thể)
 */
QIT.selectAuditGroup = function (groupId) {
  QIT.auditState.activeGroupId = groupId || 'ALL';
  QIT.saveAuditStateToStorage();
  QIT.renderAuditDashboard();
  QIT.focusActiveScanInput();
};
/**
 * Chuyển đổi phạm vi quét ('GLOBAL' tự động định tuyến vs 'ACTIVE' khóa riêng trong Group đang chọn)
 */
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
/**
 * Khóa / Mở khóa một Group (khi kiện hàng đã kiểm đủ 100% và niêm phong)
 */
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
/**
 * Đổi tên & ghi chú của một Group
 */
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
/**
 * Đặt lại (Reset) kết quả quét của RIÊNG 1 Group mà không ảnh hưởng các Group khác
 */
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
/**
 * Xóa 1 Group độc lập
 */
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
