(function (QIT) {
"use strict";
/* ════════════ ĐỘNG CƠ TÍNH TOÁN KPI, PARETO, MA TRẬN, TƯƠNG QUAN & CPK V2 ════════════ */
/**
 * Áp dụng bộ lọc tệp/trạm đo và tính toán lại toàn bộ KPI, Pareto, Ma trận, Tương quan, Cpk
 */
QIT.applyFileFiltersAndRecalculate = function () {
  // 1. Lọc tập bản ghi dữ liệu theo tệp kích hoạt
  if (QIT.currentActiveFileFilter === 'ALL') {
    QIT.filteredTimelineData = QIT.timelineData.filter(function (r) {
      var fInfo = QIT.loadedFilesMap.get(r.fileId);
      return fInfo ? fInfo.active : true;
    });
  } else {
    QIT.filteredTimelineData = QIT.timelineData.filter(function (r) {
      return r.fileId === QIT.currentActiveFileFilter;
    });
  }

  // 2. Tính toán KPI & Pareto Lỗi
  QIT.calculateAnalysisKPIs();

  // 3. Tính toán Ma Trận Đa Lượt Đo (Multi-Run Matrix)
  QIT.calculateMatrixData();

  // 4. Tính toán Ma Trận Tương Quan Lỗi Chéo (Defect Co-occurrence Matrix)
  QIT.calculateCorrelationData();

  // 5. Tính toán Phân Tích Ca Kíp (Shift Analytics) & Diễn Biến Sản Xuất Đa Khung Giờ
  QIT.calculateShiftData();
  QIT.calculateProductionTimelineData();

  // 6. Tính toán So Sánh Năng Lực Trạm & Model (Benchmarking)
  QIT.calculateBenchmarkData();

  // 7. Tính toán Thống kê Thông số Đo & Năng lực Cpk
  QIT.calculateParametricCpkStats();

  // 8. Cập nhật giao diện toàn diện
  QIT.renderAllViews();
};
/**
 * Tính toán các chỉ số chất lượng FPY, Final Yield, Retest và Bảng Pareto Lỗi
 */
QIT.calculateAnalysisKPIs = function () {
  QIT.analysisData = {
    rawRecordsCount: QIT.filteredTimelineData.length,
    uniqueUnitsCount: 0,
    passCount: 0,
    failCount: 0,
    fpy: 0,
    finalPassRate: 0,
    retestCount: 0,
    events: [],
    errorPareto: [],
    defectiveUnits: 0,
    totalDefects: 0,
    noTimestamp: false
  };
  if (QIT.filteredTimelineData.length === 0) return;

  // Kiểm tra tính sẵn sàng của cột thời gian
  var validTimeCount = QIT.filteredTimelineData.filter(function (r) {
    return r.timestamp !== null;
  }).length;
  if (validTimeCount === 0) {
    QIT.analysisData.noTimestamp = true;
  }

  // Gom nhóm theo DUT (Serial Number đối với hàng có seri, hoặc từng dòng độc lập với hàng không seri)
  var snGroups = new Map();
  QIT.filteredTimelineData.forEach(function (row) {
    var key = row.isNoSeri ? "UNIT_".concat(row.cleanSN, "_").concat(row.timestamp ? row.timestamp.getTime() : Math.random()) : row.cleanSN;
    if (!snGroups.has(key)) {
      snGroups.set(key, []);
    }
    snGroups.get(key).push(row);
  });
  var gapMs = QIT.currentGapThreshold * 60 * 1000;
  var eventsList = [];
  var errorMap = new Map(); // errKey -> count

  snGroups.forEach(function (records, cleanSN) {
    records.sort(function (a, b) {
      return (a.timestamp ? a.timestamp.getTime() : 0) - (b.timestamp ? b.timestamp.getTime() : 0);
    });
    var currentEvent = null;
    records.forEach(function (rec) {
      if (!currentEvent) {
        currentEvent = {
          sn: rec.displayID || cleanSN,
          rawSN: rec.displayID || rec.rawSN,
          records: [rec],
          firstRun: rec,
          lastRun: rec
        };
      } else {
        var prevTs = currentEvent.lastRun.timestamp ? currentEvent.lastRun.timestamp.getTime() : 0;
        var currTs = rec.timestamp ? rec.timestamp.getTime() : 0;
        if (currTs - prevTs > gapMs && gapMs > 0) {
          eventsList.push(currentEvent);
          currentEvent = {
            sn: rec.displayID || cleanSN,
            rawSN: rec.displayID || rec.rawSN,
            records: [rec],
            firstRun: rec,
            lastRun: rec
          };
        } else {
          currentEvent.records.push(rec);
          currentEvent.lastRun = rec;
        }
      }
    });
    if (currentEvent) {
      eventsList.push(currentEvent);
    }
  });
  QIT.analysisData.uniqueUnitsCount = eventsList.length;
  QIT.analysisData.events = eventsList;
  var fpyPassCount = 0;
  var finalPassCount = 0;
  eventsList.forEach(function (ev) {
    var isFirstPass = QIT.isRecordPass(ev.firstRun);
    var isLastPass = QIT.isRecordPass(ev.lastRun);
    if (isFirstPass) fpyPassCount++;
    if (isLastPass) {
      finalPassCount++;
      QIT.analysisData.passCount++;
    } else {
      QIT.analysisData.failCount++;
    }
    if (ev.records.length > 1) {
      QIT.analysisData.retestCount++;
    }

    // Đếm lỗi Pareto dựa trên lần đo cuối (Last Run)
    var activeErrs = QIT.activeErrors(ev.lastRun.errors);
    if (activeErrs.length > 0) {
      QIT.analysisData.defectiveUnits++;
      QIT.analysisData.totalDefects += activeErrs.length;
      var mapped = Array.from(new Set(activeErrs.map(function (e) {
        return QIT.getMappedName(e);
      })));
      if (QIT.comboErrorMode) {
        var comboKey = mapped.slice().sort().join(' + ');
        errorMap.set(comboKey, (errorMap.get(comboKey) || 0) + 1);
      } else {
        mapped.forEach(function (err) {
          errorMap.set(err, (errorMap.get(err) || 0) + 1);
        });
      }
    }
  });
  if (QIT.analysisData.uniqueUnitsCount > 0) {
    QIT.analysisData.fpy = fpyPassCount / QIT.analysisData.uniqueUnitsCount * 100;
    QIT.analysisData.finalPassRate = finalPassCount / QIT.analysisData.uniqueUnitsCount * 100;
  }

  // Tính toán bảng xếp hạng Pareto 80/20
  var paretoArr = [];
  errorMap.forEach(function (count, rawName) {
    paretoArr.push({
      rawName: rawName,
      mappedName: QIT.getMappedName(rawName),
      count: count,
      pctOfDefects: QIT.analysisData.totalDefects > 0 ? count / QIT.analysisData.totalDefects * 100 : 0,
      pctOfUnits: QIT.analysisData.uniqueUnitsCount > 0 ? count / QIT.analysisData.uniqueUnitsCount * 100 : 0,
      cumPercent: 0
    });
  });
  paretoArr.sort(function (a, b) {
    return b.count - a.count;
  });
  var runningSum = 0;
  paretoArr.forEach(function (item) {
    runningSum += item.pctOfDefects;
    item.cumPercent = runningSum;
  });
  QIT.analysisData.errorPareto = paretoArr;
};
/**
 * Tính toán Ma Trận Đa Lượt Đo (Multi-Run Quality Matrix)
 */
QIT.calculateMatrixData = function () {
  QIT.matrixData = {
    runs: [],
    rows: []
  };
  if (QIT.filteredTimelineData.length === 0) return;
  var activeFiles = Array.from(QIT.loadedFilesMap.values()).filter(function (f) {
    return f.active;
  });
  if (activeFiles.length === 0) return;
  if (typeof extractModelFromFileName !== 'function') {
    var extractModelFromFileName = function extractModelFromFileName(fn) {
      return typeof QIT.extractModelFromDbOrFile === 'function' ? QIT.extractModelFromDbOrFile('', fn) : (fn || '').replace(/\.[^/.]+$/, '');
    };
  }
  QIT.matrixData.runs = activeFiles.map(function (f, idx) {
    var model = f.modelName || f.records && f.records[0] && f.records[0].modelName || extractModelFromFileName(f.fileName);
    return {
      id: f.fileId,
      label: "".concat(model ? 'Model ' + model : f.fileName, " \xB7 Tr\u1EA1m ").concat(f.stationName, " (").concat(f.fileName, ")"),
      shortLabel: model ? "Model ".concat(model) : f.fileName,
      modelName: model || '',
      recordCount: f.recordCount,
      fileName: f.fileName,
      stationName: f.stationName
    };
  });
  var unitMap = new Map();
  QIT.analysisData.events.forEach(function (ev) {
    var sn = ev.sn;
    var rawSN = ev.rawSN || sn;
    var overallRun = QIT.matrixEvalMode === 'FIRST' ? ev.firstRun : ev.lastRun;
    var row = {
      sn: sn,
      rawSN: rawSN,
      finalVerdict: QIT.isRecordPass(overallRun),
      totalScans: ev.records.length,
      hasFail: false,
      hasChanged: false,
      runResults: {}
    };
    var lastVerdict = null;
    QIT.matrixData.runs.forEach(function (run) {
      var runRecords = ev.records.filter(function (r) {
        return r.fileId === run.id;
      });
      if (runRecords.length > 0) {
        // Chọn kết quả Lần đầu hay Lần cuối theo cấu hình matrixEvalMode
        var targetRunRec = QIT.matrixEvalMode === 'FIRST' ? runRecords[0] : runRecords[runRecords.length - 1];
        var pass = QIT.isRecordPass(targetRunRec);
        var activeErrs = QIT.activeErrors(targetRunRec.errors);
        if (!pass || activeErrs.length > 0) {
          row.hasFail = true;
        }
        if (lastVerdict !== null && lastVerdict !== pass) {
          row.hasChanged = true;
        }
        lastVerdict = pass;
        row.runResults[run.id] = {
          pass: pass,
          errors: activeErrs.map(function (e) {
            return QIT.getMappedName(e);
          }),
          rawErrors: activeErrs,
          count: runRecords.length,
          timestamp: targetRunRec.timestamp ? targetRunRec.timestamp.toLocaleString() : '—',
          stationName: targetRunRec.stationName,
          modelName: targetRunRec.modelName || run.modelName,
          fileName: targetRunRec.fileName,
          recordId: targetRunRec.id,
          metrics: targetRunRec.metrics || {}
        };
      } else {
        row.runResults[run.id] = null;
      }
    });
    unitMap.set(sn, row);
  });
  QIT.matrixData.rows = Array.from(unitMap.values());
};
/**
 * Tính toán Ma Trận Tương Quan Lỗi Chéo (Defect Co-occurrence Matrix)
 */
QIT.calculateCorrelationData = function () {
  QIT.correlationData = {
    tasks: [],
    matrix: [],
    combos: []
  };
  if (QIT.analysisData.events.length === 0) return;

  // Lấy danh sách các task lỗi xuất hiện nhiều nhất (Top 10 task lỗi)
  var taskSet = new Set();
  QIT.analysisData.events.forEach(function (ev) {
    var errs = QIT.activeErrors(ev.lastRun.errors);
    errs.forEach(function (e) {
      return taskSet.add(e);
    });
  });
  var tasks = Array.from(taskSet).slice(0, 12);
  if (tasks.length === 0) return;
  QIT.correlationData.tasks = tasks;
  var n = tasks.length;
  var matrix = Array.from({
    length: n
  }, function () {
    return new Array(n).fill(0);
  });
  var comboMap = new Map();
  QIT.analysisData.events.forEach(function (ev) {
    var errs = QIT.activeErrors(ev.lastRun.errors);
    if (errs.length > 0) {
      // Đếm cho ma trận N x N
      for (var i = 0; i < n; i++) {
        if (errs.includes(tasks[i])) {
          for (var j = 0; j < n; j++) {
            if (errs.includes(tasks[j])) {
              matrix[i][j]++;
            }
          }
        }
      }

      // Đếm combo lỗi nếu có > 1 lỗi
      if (errs.length > 1) {
        var comboKey = errs.map(QIT.getMappedName).sort().join(' + ');
        comboMap.set(comboKey, (comboMap.get(comboKey) || 0) + 1);
      }
    }
  });
  QIT.correlationData.matrix = matrix;
  var comboArr = [];
  comboMap.forEach(function (cnt, key) {
    comboArr.push({
      comboKey: key,
      count: cnt,
      pct: QIT.analysisData.defectiveUnits > 0 ? cnt / QIT.analysisData.defectiveUnits * 100 : 0
    });
  });
  comboArr.sort(function (a, b) {
    return b.count - a.count;
  });
  QIT.correlationData.combos = comboArr.slice(0, 8);
};
/**
 * Tính toán Phân Tích Ca Kíp & Dữ Liệu Sản Lượng Theo Giờ (Shift & Hourly Analytics)
 */
QIT.calculateShiftData = function () {
  // 1. Cấu hình Ca Sản Xuất động từ CFG
  var mode = QIT.CFG.SHIFT_MODE || '3_SHIFTS';
  var shiftList = [];
  if (mode === '2_SHIFTS') {
    var _QIT$CFG$SHIFT_1_STAR, _QIT$CFG$SHIFT_1_END, _QIT$CFG$SHIFT_2_STAR, _QIT$CFG$SHIFT_2_END;
    shiftList = [{
      id: 'shift1',
      name: QIT.CFG.SHIFT_1_NAME || 'Ca Ngày (08:00 - 20:00)',
      start: (_QIT$CFG$SHIFT_1_STAR = QIT.CFG.SHIFT_1_START) !== null && _QIT$CFG$SHIFT_1_STAR !== void 0 ? _QIT$CFG$SHIFT_1_STAR : 8,
      end: (_QIT$CFG$SHIFT_1_END = QIT.CFG.SHIFT_1_END) !== null && _QIT$CFG$SHIFT_1_END !== void 0 ? _QIT$CFG$SHIFT_1_END : 20,
      total: 0,
      pass: 0,
      fail: 0,
      fpy: 0,
      errorMap: new Map()
    }, {
      id: 'shift2',
      name: QIT.CFG.SHIFT_2_NAME || 'Ca Đêm (20:00 - 08:00)',
      start: (_QIT$CFG$SHIFT_2_STAR = QIT.CFG.SHIFT_2_START) !== null && _QIT$CFG$SHIFT_2_STAR !== void 0 ? _QIT$CFG$SHIFT_2_STAR : 20,
      end: (_QIT$CFG$SHIFT_2_END = QIT.CFG.SHIFT_2_END) !== null && _QIT$CFG$SHIFT_2_END !== void 0 ? _QIT$CFG$SHIFT_2_END : 8,
      total: 0,
      pass: 0,
      fail: 0,
      fpy: 0,
      errorMap: new Map()
    }];
  } else {
    var _QIT$CFG$SHIFT_1_STAR2, _QIT$CFG$SHIFT_1_END2, _QIT$CFG$SHIFT_2_STAR2, _QIT$CFG$SHIFT_2_END2, _QIT$CFG$SHIFT_3_STAR, _QIT$CFG$SHIFT_3_END;
    // Mặc định 3 Ca
    shiftList = [{
      id: 'shift1',
      name: QIT.CFG.SHIFT_1_NAME || 'Ca 1 (06:00 - 14:00)',
      start: (_QIT$CFG$SHIFT_1_STAR2 = QIT.CFG.SHIFT_1_START) !== null && _QIT$CFG$SHIFT_1_STAR2 !== void 0 ? _QIT$CFG$SHIFT_1_STAR2 : 6,
      end: (_QIT$CFG$SHIFT_1_END2 = QIT.CFG.SHIFT_1_END) !== null && _QIT$CFG$SHIFT_1_END2 !== void 0 ? _QIT$CFG$SHIFT_1_END2 : 14,
      total: 0,
      pass: 0,
      fail: 0,
      fpy: 0,
      errorMap: new Map()
    }, {
      id: 'shift2',
      name: QIT.CFG.SHIFT_2_NAME || 'Ca 2 (14:00 - 22:00)',
      start: (_QIT$CFG$SHIFT_2_STAR2 = QIT.CFG.SHIFT_2_START) !== null && _QIT$CFG$SHIFT_2_STAR2 !== void 0 ? _QIT$CFG$SHIFT_2_STAR2 : 14,
      end: (_QIT$CFG$SHIFT_2_END2 = QIT.CFG.SHIFT_2_END) !== null && _QIT$CFG$SHIFT_2_END2 !== void 0 ? _QIT$CFG$SHIFT_2_END2 : 22,
      total: 0,
      pass: 0,
      fail: 0,
      fpy: 0,
      errorMap: new Map()
    }, {
      id: 'shift3',
      name: QIT.CFG.SHIFT_3_NAME || 'Ca 3 (22:00 - 06:00)',
      start: (_QIT$CFG$SHIFT_3_STAR = QIT.CFG.SHIFT_3_START) !== null && _QIT$CFG$SHIFT_3_STAR !== void 0 ? _QIT$CFG$SHIFT_3_STAR : 22,
      end: (_QIT$CFG$SHIFT_3_END = QIT.CFG.SHIFT_3_END) !== null && _QIT$CFG$SHIFT_3_END !== void 0 ? _QIT$CFG$SHIFT_3_END : 6,
      total: 0,
      pass: 0,
      fail: 0,
      fpy: 0,
      errorMap: new Map()
    }];
  }
  QIT.shiftData = {
    shifts: shiftList,
    hourlyTimeline: []
  };
  if (QIT.filteredTimelineData.length === 0 || QIT.analysisData.noTimestamp) return;

  // 2. Thống kê theo từng mốc thời gian giờ thực tế (Hourly Buckets)
  var hourlyMap = new Map(); // key: 'YYYY-MM-DD HH:00' -> { hourLabel, pass, fail, total, yieldRate }

  QIT.filteredTimelineData.forEach(function (r) {
    if (!r.timestamp) return;
    var h = r.timestamp.getHours();
    var dateStr = QIT.toLocalDateStr(r.timestamp);
    var hourKey = "".concat(dateStr, " ").concat(String(h).padStart(2, '0'), ":00");
    if (!hourlyMap.has(hourKey)) {
      hourlyMap.set(hourKey, {
        hourKey: hourKey,
        hourLabel: "".concat(String(h).padStart(2, '0'), ":00"),
        dateStr: dateStr,
        hourNum: h,
        total: 0,
        pass: 0,
        fail: 0,
        yieldRate: 0
      });
    }
    var hObj = hourlyMap.get(hourKey);
    hObj.total++;
    var isPass = QIT.isRecordPass(r);
    if (isPass) hObj.pass++;else hObj.fail++;

    // Xác định ca
    var matchedShift = null;
    for (var _i = 0, _shiftList = shiftList; _i < _shiftList.length; _i++) {
      var s = _shiftList[_i];
      if (s.start < s.end) {
        if (h >= s.start && h < s.end) {
          matchedShift = s;
          break;
        }
      } else {
        // Ca vắt qua nửa đêm (VD: 22:00 -> 06:00)
        if (h >= s.start || h < s.end) {
          matchedShift = s;
          break;
        }
      }
    }
    if (!matchedShift && shiftList.length > 0) matchedShift = shiftList[0];
    if (matchedShift) {
      matchedShift.total++;
      if (isPass) {
        matchedShift.pass++;
      } else {
        matchedShift.fail++;
        var actErrs = QIT.activeErrors(r.errors);
        actErrs.forEach(function (e) {
          var name = QIT.getMappedName(e);
          matchedShift.errorMap.set(name, (matchedShift.errorMap.get(name) || 0) + 1);
        });
      }
    }
  });

  // 3. Tính toán FPY và Top lỗi cho từng ca
  shiftList.forEach(function (s) {
    s.fpy = s.total > 0 ? s.pass / s.total * 100 : 0;
    var errArr = [];
    s.errorMap.forEach(function (count, name) {
      return errArr.push({
        name: name,
        count: count
      });
    });
    errArr.sort(function (a, b) {
      return b.count - a.count;
    });
    s.topErrors = errArr.slice(0, 3);
  });

  // 4. Sắp xếp chuỗi thời gian theo giờ
  var sortedHourly = Array.from(hourlyMap.values());
  sortedHourly.sort(function (a, b) {
    return a.hourKey.localeCompare(b.hourKey);
  });
  sortedHourly.forEach(function (item) {
    item.yieldRate = item.total > 0 ? item.pass / item.total * 100 : 0;
  });
  QIT.shiftData.hourlyTimeline = sortedHourly;
};
/**
 * Tính toán Chi Tiết Diễn Biến Sản Xuất & Chất Lượng Đa Khung Thời Gian
 * Hỗ trợ: 15p, 30p, 45p, 60p, 2h, 5h, 1 ngày, theo ca kíp
 * Bóc tách lỗi NG chi tiết và lọc theo 1 lỗi cụ thể
 */
QIT.calculateProductionTimelineData = function () {
  var interval = QIT.currentProductionInterval || '60_MIN';
  var defectFilter = QIT.currentProductionDefectFilter || 'ALL';
  QIT.productionTimelineData = {
    interval: interval,
    defectFilter: defectFilter,
    buckets: [],
    summary: {
      total: 0,
      pass: 0,
      fail: 0,
      yieldRate: 0,
      ngRate: 0,
      filteredDefectCount: 0,
      filteredDefectRate: 0,
      peakBucket: null,
      worstBucket: null
    }
  };
  if (QIT.filteredTimelineData.length === 0 || QIT.analysisData.noTimestamp) return;
  var bucketMap = new Map();
  var shiftList = QIT.shiftData.shifts || [];
  QIT.filteredTimelineData.forEach(function (r) {
    if (!r.timestamp) return;
    var bucketMeta = QIT.getTimelineBucketMeta(r.timestamp, interval, shiftList);
    if (!bucketMap.has(bucketMeta.key)) {
      bucketMap.set(bucketMeta.key, {
        key: bucketMeta.key,
        label: bucketMeta.label,
        dateStr: bucketMeta.dateStr,
        sortKey: bucketMeta.sortKey,
        total: 0,
        pass: 0,
        fail: 0,
        yieldRate: 0,
        ngRate: 0,
        selectedDefectCount: 0,
        selectedDefectRate: 0,
        errorMap: new Map(),
        records: []
      });
    }
    var bucket = bucketMap.get(bucketMeta.key);
    bucket.total++;
    bucket.records.push(r);
    var isPass = QIT.isRecordPass(r);
    if (isPass) {
      bucket.pass++;
    } else {
      bucket.fail++;
      var actErrs = QIT.activeErrors(r.errors);
      actErrs.forEach(function (e) {
        bucket.errorMap.set(e, (bucket.errorMap.get(e) || 0) + 1);
      });
    }

    // Kiểm tra nếu bản ghi chứa lỗi được lọc
    if (defectFilter !== 'ALL') {
      var hasTargetError = r.errors && r.errors.some(function (e) {
        return e === defectFilter || QIT.getMappedName(e) === defectFilter;
      });
      if (hasTargetError) {
        bucket.selectedDefectCount++;
      }
    }
  });

  // Chuyển Map thành mảng và sắp xếp thời gian tăng dần
  var bucketsArr = Array.from(bucketMap.values());
  bucketsArr.sort(function (a, b) {
    return a.sortKey.localeCompare(b.sortKey);
  });
  var maxYield = -1;
  var minYield = 101;
  var peakB = null;
  var worstB = null;
  bucketsArr.forEach(function (b) {
    b.yieldRate = b.total > 0 ? b.pass / b.total * 100 : 0;
    b.ngRate = b.total > 0 ? b.fail / b.total * 100 : 0;
    b.selectedDefectRate = b.total > 0 ? b.selectedDefectCount / b.total * 100 : 0;

    // Bóc tách danh sách lỗi cụ thể trong bucket
    var errorArr = [];
    b.errorMap.forEach(function (count, rawName) {
      errorArr.push({
        rawName: rawName,
        mappedName: QIT.getMappedName(rawName),
        count: count,
        pctInBucket: b.fail > 0 ? count / b.fail * 100 : 0,
        pctOfTotal: b.total > 0 ? count / b.total * 100 : 0
      });
    });
    errorArr.sort(function (a, b) {
      return b.count - a.count;
    });
    b.errorBreakdown = errorArr;
    b.topError = errorArr.length > 0 ? errorArr[0] : null;

    // Cập nhật summary
    QIT.productionTimelineData.summary.total += b.total;
    QIT.productionTimelineData.summary.pass += b.pass;
    QIT.productionTimelineData.summary.fail += b.fail;
    QIT.productionTimelineData.summary.filteredDefectCount += b.selectedDefectCount;
    if (b.total >= 3) {
      if (b.yieldRate > maxYield) {
        maxYield = b.yieldRate;
        peakB = b;
      }
      if (b.yieldRate < minYield) {
        minYield = b.yieldRate;
        worstB = b;
      }
    }
  });
  var sum = QIT.productionTimelineData.summary;
  sum.yieldRate = sum.total > 0 ? sum.pass / sum.total * 100 : 0;
  sum.ngRate = sum.total > 0 ? sum.fail / sum.total * 100 : 0;
  sum.filteredDefectRate = sum.total > 0 ? sum.filteredDefectCount / sum.total * 100 : 0;
  sum.peakBucket = peakB;
  sum.worstBucket = worstB;
  QIT.productionTimelineData.buckets = bucketsArr;
};
})(window.QIT);
