(function (QIT) {
"use strict";
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * Trả về key, nhãn và khóa sắp xếp theo khung thời gian yêu cầu
 */
QIT.getTimelineBucketMeta = function (ts, interval, shiftList) {
  var dateStr = QIT.toLocalDateStr(ts);
  var h = ts.getHours();
  var m = ts.getMinutes();
  if (interval === '15_MIN') {
    var binM = Math.floor(m / 15) * 15;
    var nextM = binM + 15;
    var endH = nextM >= 60 ? (h + 1) % 24 : h;
    var endM = nextM >= 60 ? 0 : nextM;
    var _startStr = "".concat(String(h).padStart(2, '0'), ":").concat(String(binM).padStart(2, '0'));
    var _endStr = "".concat(String(endH).padStart(2, '0'), ":").concat(String(endM).padStart(2, '0'));
    return {
      key: "".concat(dateStr, " ").concat(_startStr),
      sortKey: "".concat(dateStr, " ").concat(_startStr),
      label: "".concat(_startStr, " - ").concat(_endStr),
      dateStr: dateStr
    };
  }
  if (interval === '30_MIN') {
    var _binM = Math.floor(m / 30) * 30;
    var _nextM = _binM + 30;
    var _endH = _nextM >= 60 ? (h + 1) % 24 : h;
    var _endM = _nextM >= 60 ? 0 : _nextM;
    var _startStr2 = "".concat(String(h).padStart(2, '0'), ":").concat(String(_binM).padStart(2, '0'));
    var _endStr2 = "".concat(String(_endH).padStart(2, '0'), ":").concat(String(_endM).padStart(2, '0'));
    return {
      key: "".concat(dateStr, " ").concat(_startStr2),
      sortKey: "".concat(dateStr, " ").concat(_startStr2),
      label: "".concat(_startStr2, " - ").concat(_endStr2),
      dateStr: dateStr
    };
  }
  if (interval === '45_MIN') {
    var totalM = h * 60 + m;
    var binIdx = Math.floor(totalM / 45);
    var startTot = binIdx * 45;
    var endTot = startTot + 45;
    var startH = Math.floor(startTot / 60) % 24;
    var startM = startTot % 60;
    var _endH2 = Math.floor(endTot / 60) % 24;
    var _endM2 = endTot % 60;
    var _startStr3 = "".concat(String(startH).padStart(2, '0'), ":").concat(String(startM).padStart(2, '0'));
    var _endStr3 = "".concat(String(_endH2).padStart(2, '0'), ":").concat(String(_endM2).padStart(2, '0'));
    return {
      key: "".concat(dateStr, " ").concat(_startStr3),
      sortKey: "".concat(dateStr, " ").concat(_startStr3),
      label: "".concat(_startStr3, " - ").concat(_endStr3),
      dateStr: dateStr
    };
  }
  if (interval === '2_HOUR') {
    var binH = Math.floor(h / 2) * 2;
    var _endH3 = (binH + 2) % 24;
    var _startStr4 = "".concat(String(binH).padStart(2, '0'), ":00");
    var _endStr4 = "".concat(String(_endH3).padStart(2, '0'), ":00");
    return {
      key: "".concat(dateStr, " ").concat(_startStr4),
      sortKey: "".concat(dateStr, " ").concat(_startStr4),
      label: "".concat(_startStr4, " - ").concat(_endStr4),
      dateStr: dateStr
    };
  }
  if (interval === '5_HOUR') {
    var _binH = Math.floor(h / 5) * 5;
    var _endH4 = (_binH + 5) % 24;
    var _startStr5 = "".concat(String(_binH).padStart(2, '0'), ":00");
    var _endStr5 = "".concat(String(_endH4).padStart(2, '0'), ":00");
    return {
      key: "".concat(dateStr, " ").concat(_startStr5),
      sortKey: "".concat(dateStr, " ").concat(_startStr5),
      label: "".concat(_startStr5, " - ").concat(_endStr5),
      dateStr: dateStr
    };
  }
  if (interval === '1_DAY') {
    return {
      key: dateStr,
      sortKey: dateStr,
      label: "Ng\xE0y ".concat(dateStr),
      dateStr: dateStr
    };
  }
  if (interval === 'SHIFT') {
    var matchedShift = shiftList[0] || {
      id: 'shift1',
      name: 'Ca 1',
      start: 6,
      end: 14
    };
    var _iterator = _createForOfIteratorHelper(shiftList),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var s = _step.value;
        if (s.start < s.end) {
          if (h >= s.start && h < s.end) {
            matchedShift = s;
            break;
          }
        } else {
          if (h >= s.start || h < s.end) {
            matchedShift = s;
            break;
          }
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return {
      key: "".concat(dateStr, " ").concat(matchedShift.id),
      sortKey: "".concat(dateStr, " ").concat(String(matchedShift.start).padStart(2, '0')),
      label: "".concat(matchedShift.name, " (").concat(dateStr, ")"),
      dateStr: dateStr
    };
  }

  // Mặc định: 60_MIN (1 Giờ)
  var startStr = "".concat(String(h).padStart(2, '0'), ":00");
  var endStr = "".concat(String((h + 1) % 24).padStart(2, '0'), ":00");
  return {
    key: "".concat(dateStr, " ").concat(startStr),
    sortKey: "".concat(dateStr, " ").concat(startStr),
    label: "".concat(startStr, " - ").concat(endStr),
    dateStr: dateStr
  };
};
/**
 * Tính toán So Sánh Năng Lực Trạm Đo & Model
 */
QIT.calculateBenchmarkData = function () {
  QIT.benchmarkData = {
    stations: [],
    models: []
  };
  if (QIT.filteredTimelineData.length === 0) return;

  // 1. Phân nhóm theo trạm đo
  var stMap = new Map();
  QIT.filteredTimelineData.forEach(function (r) {
    var st = r.stationName || 'Station_Unknown';
    if (!stMap.has(st)) {
      stMap.set(st, {
        stationName: st,
        total: 0,
        pass: 0,
        fail: 0,
        passRate: 0,
        errorMap: new Map()
      });
    }
    var obj = stMap.get(st);
    obj.total++;
    if (QIT.isRecordPass(r)) {
      obj.pass++;
    } else {
      obj.fail++;
      QIT.activeErrors(r.errors).forEach(function (e) {
        var name = QIT.getMappedName(e);
        obj.errorMap.set(name, (obj.errorMap.get(name) || 0) + 1);
      });
    }
  });
  stMap.forEach(function (obj) {
    obj.passRate = obj.total > 0 ? obj.pass / obj.total * 100 : 0;
    var errArr = [];
    obj.errorMap.forEach(function (count, name) {
      return errArr.push({
        name: name,
        count: count
      });
    });
    errArr.sort(function (a, b) {
      return b.count - a.count;
    });
    obj.topErrors = errArr.slice(0, 3);
    QIT.benchmarkData.stations.push(obj);
  });

  // 2. Phân nhóm theo Model
  var mdMap = new Map();
  QIT.filteredTimelineData.forEach(function (r) {
    var md = r.modelName || 'UNKNOWN_MODEL';
    if (!mdMap.has(md)) {
      mdMap.set(md, {
        modelName: md,
        total: 0,
        pass: 0,
        fail: 0,
        passRate: 0,
        errorMap: new Map()
      });
    }
    var obj = mdMap.get(md);
    obj.total++;
    if (QIT.isRecordPass(r)) {
      obj.pass++;
    } else {
      obj.fail++;
      QIT.activeErrors(r.errors).forEach(function (e) {
        var name = QIT.getMappedName(e);
        obj.errorMap.set(name, (obj.errorMap.get(name) || 0) + 1);
      });
    }
  });
  mdMap.forEach(function (obj) {
    obj.passRate = obj.total > 0 ? obj.pass / obj.total * 100 : 0;
    var errArr = [];
    obj.errorMap.forEach(function (count, name) {
      return errArr.push({
        name: name,
        count: count
      });
    });
    errArr.sort(function (a, b) {
      return b.count - a.count;
    });
    obj.topErrors = errArr.slice(0, 3);
    QIT.benchmarkData.models.push(obj);
  });
};
/**
 * Tính toán Năng lực Quy trình Cpk cho toàn bộ thông số đo liên tục (Chuẩn SPC Klippel QC & 6-Sigma)
 */
QIT.calculateParametricCpkStats = function () {
  QIT.parametricAnalysisMap.clear();
  QIT.allKnownMetrics.forEach(function (mMeta, metricKey) {
    var allValues = [];
    var passValues = [];
    var recordsWithVal = [];
    QIT.filteredTimelineData.forEach(function (r) {
      if (r.metrics && r.metrics[metricKey] && r.metrics[metricKey].value !== null && !isNaN(r.metrics[metricKey].value)) {
        var val = r.metrics[metricKey].value;
        allValues.push(val);
        if (QIT.isRecordPass(r)) {
          passValues.push(val);
        }
        recordsWithVal.push({
          val: val,
          record: r
        });
      }
    });
    if (allValues.length === 0) return;

    // Chọn tập giá trị theo bộ lọc dữ liệu Cpk (Mặc định: 'PASS_ONLY' chuẩn SPC để đánh giá đúng năng lực biến thiên tự nhiên)
    var filterMode = QIT.CFG.CPK_DATA_FILTER || 'PASS_ONLY';
    var selectedValues = allValues;
    if (filterMode === 'PASS_ONLY' && passValues.length >= 3) {
      selectedValues = passValues;
    } else if (filterMode === 'TRIMMED_3SIGMA' && allValues.length >= 6) {
      var rawMean = QIT.calcMean(allValues);
      var rawStd = QIT.calcStdDev(allValues, rawMean);
      if (rawStd > 0) {
        selectedValues = allValues.filter(function (v) {
          return Math.abs(v - rawMean) <= 3 * rawStd;
        });
      }
      if (selectedValues.length < 3) selectedValues = allValues;
    }

    // Tính Cpk trên tập dữ liệu đã chọn
    var stats = QIT.calcCpk(selectedValues, mMeta.minLimit, mMeta.maxLimit);

    // Tính Ppk trên toàn bộ sản phẩm thực tế (Bao gồm cả hàng lỗi)
    var overallStats = QIT.calcCpk(allValues, mMeta.minLimit, mMeta.maxLimit);

    // Tính độ lệch tâm k (Process Off-center index)
    var kFactor = null;
    if (mMeta.minLimit !== null && mMeta.maxLimit !== null && mMeta.maxLimit - mMeta.minLimit > 0) {
      var center = (mMeta.minLimit + mMeta.maxLimit) / 2;
      var halfTol = (mMeta.maxLimit - mMeta.minLimit) / 2;
      kFactor = Math.abs(stats.mean - center) / halfTol;
    }
    var nearFailList = [];
    if (mMeta.minLimit !== null || mMeta.maxLimit !== null) {
      var lsl = mMeta.minLimit;
      var usl = mMeta.maxLimit;
      var range = usl !== null && lsl !== null ? usl - lsl : (usl || lsl || 10) * 0.2;
      var margin = range * (QIT.CFG.NEAR_FAIL_MARGIN_PCT / 100);
      recordsWithVal.forEach(function (item) {
        var val = item.val;
        var r = item.record;
        var isNear = false;
        var nearLimit = '';
        if (lsl !== null && val >= lsl && val - lsl <= margin) {
          isNear = true;
          nearLimit = "LSL (".concat(lsl, ")");
        } else if (usl !== null && val <= usl && usl - val <= margin) {
          isNear = true;
          nearLimit = "USL (".concat(usl, ")");
        }
        if (isNear) {
          nearFailList.push({
            record: r,
            serialNo: r.serialNo || r.cleanSN,
            displayID: r.displayID || r.rawSN,
            value: val,
            nearLimit: nearLimit,
            stationName: r.stationName,
            timestamp: r.timestamp
          });
        }
      });
    }
    var hist = QIT.computeHistogram(selectedValues, QIT.CFG.HISTOGRAM_BINS_COUNT || 16, mMeta.minLimit, mMeta.maxLimit);
    QIT.parametricAnalysisMap.set(metricKey, {
      key: metricKey,
      name: mMeta.metricName,
      condition: mMeta.condition,
      unit: mMeta.unit,
      lsl: mMeta.minLimit,
      usl: mMeta.maxLimit,
      filterMode: filterMode,
      count: stats.n,
      totalCount: allValues.length,
      passCount: passValues.length,
      mean: stats.mean,
      stdDev: stats.stdDev,
      min: stats.min,
      max: stats.max,
      cp: stats.cp,
      cpk: stats.cpk,
      cpl: stats.cpl,
      cpu: stats.cpu,
      pp: overallStats.cp,
      ppk: overallStats.cpk,
      kFactor: kFactor,
      histogram: hist,
      nearFailList: nearFailList
    });
  });
  if (!QIT.currentSelectedMetric && QIT.parametricAnalysisMap.size > 0) {
    QIT.currentSelectedMetric = QIT.parametricAnalysisMap.keys().next().value;
  }
};
})(window.QIT);
