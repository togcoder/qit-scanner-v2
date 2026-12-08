/* data/stats-benchmark.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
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
})(window.QIT);
