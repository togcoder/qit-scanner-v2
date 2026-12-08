(function (QIT) {
"use strict";
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* ════════════ THUẬT TOÁN ĐỐI SOÁT & TÌM KIẾM MÃ VẠCH V2 PRO ════════════ */
QIT.MATCH_TIER = {
  EXACT: 100,
  SUFFIX: 80,
  PREFIX: 60,
  CONTAINS: 40,
  REVERSE: 20
};
QIT.getMatchTierName = function (tier) {
  var names = {
    100: QIT._t('Tầng 1 · Trùng khớp tuyệt đối (Exact)'),
    80: QIT._t('Tầng 2 · Khớp hậu tố Serial (Suffix)'),
    60: QIT._t('Tầng 3 · Khớp tiền tố (Prefix)'),
    40: QIT._t('Tầng 3 · Chứa chuỗi con (Substring)'),
    20: QIT._t('Tầng 3 · Khớp ngược (Reverse)')
  };
  return names[tier] || QIT._t('Khớp mở rộng');
};
QIT.MATCH_TIER_NAME = new Proxy({}, {
  get: function get(target, prop) {
    return QIT.getMatchTierName(Number(prop));
  }
});
/**
 * Tiền xử lý chuỗi quét theo cấu hình CFG (cắt khoảng trắng, lọc tiền tố/hậu tố cố định)
 */
QIT.preprocessRawScan = function (rawScan) {
  if (rawScan == null) return '';
  var s = String(rawScan).replace(/[\u200B-\u200D\uFEFF\x00-\x1F\x7F]/g, '').replace(/\u00A0/g, ' ');
  if (QIT.CFG.TRIM_SCAN_WHITESPACE !== false) {
    s = s.trim();
  }
  if (QIT.CFG.AUTO_TRIM_PREFIX) {
    var pfx = String(QIT.CFG.AUTO_TRIM_PREFIX).trim();
    if (pfx && s.toUpperCase().startsWith(pfx.toUpperCase())) {
      s = s.slice(pfx.length).trim();
    }
  }
  if (QIT.CFG.AUTO_TRIM_SUFFIX) {
    var sfx = String(QIT.CFG.AUTO_TRIM_SUFFIX).trim();
    if (sfx && s.toUpperCase().endsWith(sfx.toUpperCase())) {
      s = s.slice(0, s.length - sfx.length).trim();
    }
  }
  return s;
};
/**
 * Chấm điểm độ khớp giữa mã quét và ID mục tiêu
 */
QIT.scoreMatch = function (scan, id) {
  if (!scan || !id) return 0;
  if (scan === id) return QIT.MATCH_TIER.EXACT;
  if (scan.endsWith(id)) return QIT.MATCH_TIER.SUFFIX;
  if (id.endsWith(scan) && scan.length >= QIT.CFG.MIN_SCAN_LEN) return QIT.MATCH_TIER.SUFFIX;
  if (scan.startsWith(id)) return QIT.MATCH_TIER.PREFIX;
  if (scan.indexOf(id) !== -1) return QIT.MATCH_TIER.CONTAINS;
  if (QIT.CFG.ALLOW_REVERSE_MATCH && id.indexOf(scan) !== -1) {
    if (scan.length / id.length >= QIT.CFG.REVERSE_MIN_RATIO) return QIT.MATCH_TIER.REVERSE;
  }
  return 0;
};
/**
 * Tìm tất cả các bản ghi lịch sử đo của một sản phẩm (phục vụ truy vết Retest & Đa trạm)
 */
QIT.findAllRecordsForDUT = function (record) {
  if (!record) return [];
  var targetClean = record.cleanSN;
  var targetSeri = record.cleanSeri;
  var pool = QIT.filteredTimelineData && QIT.filteredTimelineData.length > 0 ? QIT.filteredTimelineData : QIT.timelineData;
  return pool.filter(function (r) {
    return targetClean && r.cleanSN === targetClean || targetSeri && targetSeri.length >= 4 && r.cleanSeri === targetSeri;
  }).sort(function (a, b) {
    return (a.timestamp ? a.timestamp.getTime() : 0) - (b.timestamp ? b.timestamp.getTime() : 0);
  });
};
/**
 * Tìm kiếm bản ghi đo từ chuỗi quét mã vạch (Tra cứu Multi-Index 3 Tầng O(1))
 */
QIT.findRecordByBarcode = function (rawScan, stationFilter) {
  if (!rawScan || !String(rawScan).trim()) return null;
  var processed = QIT.preprocessRawScan(rawScan);
  var cleanScan = QIT.getAlphaNum(processed);
  if (!cleanScan || cleanScan.length < QIT.CFG.MIN_SCAN_LEN) return null;
  var stFilter = stationFilter || (typeof QIT.liveScanSession !== 'undefined' ? QIT.liveScanSession.stationFilter : 'ALL') || 'ALL';
  var matchMode = QIT.CFG.SCAN_MATCH_MODE || 'flex';

  // Nếu lọc theo trạm cụ thể, tìm trong tập bản ghi của trạm đó
  if (stFilter && stFilter !== 'ALL') {
    var pool = (QIT.filteredTimelineData && QIT.filteredTimelineData.length > 0 ? QIT.filteredTimelineData : QIT.timelineData).filter(function (r) {
      return r.stationName === stFilter;
    });
    for (var i = pool.length - 1; i >= 0; i--) {
      var rec = pool[i];
      if (rec.cleanSN === cleanScan) {
        return {
          record: rec,
          matchType: 'EXACT_FULL',
          tier: QIT.MATCH_TIER.EXACT,
          tierName: QIT.MATCH_TIER_NAME[100],
          allRecords: QIT.findAllRecordsForDUT(rec)
        };
      }
      if (rec.cleanSeri === cleanScan) {
        return {
          record: rec,
          matchType: 'EXACT_SERIAL',
          tier: QIT.MATCH_TIER.SUFFIX,
          tierName: QIT.MATCH_TIER_NAME[80],
          allRecords: QIT.findAllRecordsForDUT(rec)
        };
      }
    }
    if (matchMode !== 'exact') {
      for (var _i = pool.length - 1; _i >= 0; _i--) {
        var _rec = pool[_i];
        var tier = QIT.scoreMatch(cleanScan, _rec.cleanSN);
        if (tier > 0) {
          return {
            record: _rec,
            matchType: 'FUZZY_MATCH',
            tier: tier,
            tierName: QIT.MATCH_TIER_NAME[tier] || QIT._t('Khớp mở rộng'),
            allRecords: QIT.findAllRecordsForDUT(_rec)
          };
        }
      }
    }
    return null;
  }

  // 1. Tầng 1: Tìm trực tiếp theo Full Clean Key O(1)
  if (QIT.dictLookupClean.has(cleanScan)) {
    var _rec2 = QIT.dictLookupClean.get(cleanScan);
    return {
      record: _rec2,
      matchType: 'EXACT_FULL',
      tier: QIT.MATCH_TIER.EXACT,
      tierName: QIT.MATCH_TIER_NAME[100],
      allRecords: QIT.findAllRecordsForDUT(_rec2)
    };
  }

  // 2. Tầng 2: Tìm theo Pure Serial Number Key O(1)
  if (QIT.dictLookupSeri.has(cleanScan)) {
    var _rec3 = QIT.dictLookupSeri.get(cleanScan);
    return {
      record: _rec3,
      matchType: 'EXACT_SERIAL',
      tier: QIT.MATCH_TIER.EXACT,
      tierName: QIT.MATCH_TIER_NAME[80],
      allRecords: QIT.findAllRecordsForDUT(_rec3)
    };
  }
  if (matchMode === 'exact') return null;

  // 3. Tầng 3: Quét khớp theo hậu tố / chứa chuỗi trong dictLookupClean
  var _iterator = _createForOfIteratorHelper(QIT.dictLookupClean.entries()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        _rec4 = _step$value[1];
      var _tier = QIT.scoreMatch(cleanScan, key);
      if (_tier > 0) {
        return {
          record: _rec4,
          matchType: 'FUZZY_MATCH',
          tier: _tier,
          tierName: QIT.MATCH_TIER_NAME[_tier] || QIT._t('Khớp chuỗi con'),
          allRecords: QIT.findAllRecordsForDUT(_rec4)
        };
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return null;
};
/**
 * Đối soát mã quét với danh sách kiểm tra (Audit Target List)
 */
QIT.matchScanToTargets = function (rawScan, targets, mode) {
  var processed = QIT.preprocessRawScan(rawScan || '');
  var cleanScan = QIT.getAlphaNum(processed);
  var out = {
    result: 'NO_MATCH',
    cleanScan: cleanScan,
    best: null,
    tier: 0,
    tierName: '',
    candidates: []
  };
  if (!targets || targets.length === 0) {
    out.result = 'NO_LIST';
    return out;
  }
  if (cleanScan.length < QIT.CFG.MIN_SCAN_LEN) {
    out.result = 'REJECT_TOO_SHORT';
    return out;
  }
  var candidates = [];
  for (var i = 0; i < targets.length; i++) {
    var t = targets[i];
    if (!t.cleanId) continue;
    var tier = 0;
    if (mode === 'exact') {
      tier = cleanScan === t.cleanId || t.cleanSeri && cleanScan === t.cleanSeri ? QIT.MATCH_TIER.EXACT : 0;
    } else {
      tier = QIT.scoreMatch(cleanScan, t.cleanId);
      if (tier < QIT.MATCH_TIER.SUFFIX && t.cleanSeri && cleanScan === t.cleanSeri) {
        tier = QIT.MATCH_TIER.SUFFIX;
      }
    }
    if (tier > 0) candidates.push({
      item: t,
      tier: tier,
      len: t.cleanId.length
    });
  }
  if (candidates.length === 0) return out;

  // Sắp xếp: bậc cao trước → ID dài trước → ít lượt quét trước → thứ tự trong list
  candidates.sort(function (a, b) {
    if (b.tier !== a.tier) return b.tier - a.tier;
    if (b.len !== a.len) return b.len - a.len;
    var sa = a.item.scanCount || 0,
      sb = b.item.scanCount || 0;
    if (sa !== sb) return sa - sb;
    return a.item.index - b.item.index;
  });
  out.candidates = candidates;
  var top = candidates[0];

  // Nhập nhằng: có ứng viên KHÁC ID NGANG HÀNG hoàn toàn
  var tie = candidates.filter(function (c) {
    return c.tier === top.tier && c.len === top.len && (c.item.scanCount || 0) === (top.item.scanCount || 0) && c.item.cleanId !== top.item.cleanId;
  });
  if (tie.length > 0) {
    var allTies = candidates.filter(function (c) {
      return c.tier === top.tier && c.len === top.len && (c.item.scanCount || 0) === (top.item.scanCount || 0);
    });
    out.result = 'AMBIGUOUS';
    out.candidates = allTies;
    return out;
  }
  out.result = 'MATCH';
  out.best = top.item;
  out.tier = top.tier;
  out.tierName = QIT.MATCH_TIER_NAME[top.tier] || '';
  return out;
};
})(window.QIT);
