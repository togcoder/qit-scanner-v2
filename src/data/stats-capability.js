/* data/stats-capability.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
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
