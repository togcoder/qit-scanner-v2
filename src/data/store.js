(function (factory) { factory(window.QIT); window.QIT.worker.factories.push(factory); })(function (QIT) {
"use strict";
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* ════════════ QUẢN LÝ TRẠNG THÁI TRUNG TÂM V2 PRO ════════════ */
QIT.filesToLoad = [];
QIT.loadedFilesMap = new Map();
// fileId -> { fileId, fileName, stationName, recordCount, active: true, schema, records }
// Lookup Index Tables
QIT.dictLookupClean = new Map();
// fullCleanKey -> record
QIT.dictLookupSeri = new Map();
// pureSerialKey -> record
QIT.dictLookupModel = new Map();
// modelKey -> Array<record>
QIT.timelineData = [];
// Toàn bộ bản ghi đo thô thu thập được
QIT.filteredTimelineData = [];
// Bản ghi sau khi áp dụng bộ lọc tệp/trạm
QIT.uniqueErrorsInFile = new Set();
QIT.allKnownErrors = new Set();
QIT.allKnownMetrics = new Map();
// metricKey -> { metricName, condition, unit, minLimit, maxLimit, sampleCount }
QIT.totalLinesParsed = 0;
QIT.parseWarnings = [];
// Persisted user configurations
QIT.errorAliases = function () {
  try {
    return JSON.parse(localStorage.getItem(QIT.LS.ALIASES)) || {};
  } catch (e) {
    return {};
  }
}();
QIT.hiddenErrors = function () {
  try {
    return JSON.parse(localStorage.getItem(QIT.LS.HIDDEN)) || {};
  } catch (e) {
    return {};
  }
}();
QIT.scanHistory = function () {
  try {
    return JSON.parse(localStorage.getItem(QIT.LS.HISTORY)) || [];
  } catch (e) {
    return [];
  }
}();
QIT.comboErrorMode = function () {
  try {
    return JSON.parse(localStorage.getItem(QIT.LS.COMBO)) || false;
  } catch (e) {
    return false;
  }
}();
QIT.audioMuted = function () {
  try {
    return JSON.parse(localStorage.getItem(QIT.LS.MUTED)) || false;
  } catch (e) {
    return false;
  }
}();
QIT.audioVolume = function () {
  try {
    var v = parseFloat(localStorage.getItem(QIT.LS.VOLUME));
    return isNaN(v) ? 1.3 : v;
  } catch (e) {
    return 1.3;
  }
}();
QIT.flagZones = function () {
  try {
    return JSON.parse(localStorage.getItem(QIT.LS.FLAGS)) || [];
  } catch (e) {
    return [];
  }
}();
// Robot Lifetime persistence
QIT.robotLifetimeStats = function () {
  try {
    var saved = JSON.parse(localStorage.getItem('qit_robot_lifetime_stats_v2'));
    if (saved && _typeof(saved) === 'object') {
      return {
        total: saved.total || 0,
        pass: saved.pass || 0,
        fail: saved.fail || 0,
        nodata: saved.nodata || 0
      };
    }
  } catch (e) {}
  return {
    total: 0,
    pass: 0,
    fail: 0,
    nodata: 0
  };
}();
QIT.recordRobotStats = function (totalInc, passInc, failInc, nodataInc) {
  QIT.robotLifetimeStats.total += totalInc || 0;
  QIT.robotLifetimeStats.pass += passInc || 0;
  QIT.robotLifetimeStats.fail += failInc || 0;
  QIT.robotLifetimeStats.nodata += nodataInc || 0;
  try {
    localStorage.setItem('qit_robot_lifetime_stats_v2', JSON.stringify(QIT.robotLifetimeStats));
  } catch (e) {}
};
// Live Scan Session Metrics (Tách biệt với KPI tĩnh của file log)
QIT.liveScanSession = {
  totalScans: 0,
  passScans: 0,
  failScans: 0,
  dupScans: 0,
  notFoundScans: 0,
  timestamps: [],
  historyFilter: 'ALL',
  // 'ALL' | 'PASS' | 'FAIL' | 'DUP' | 'NOT_FOUND'
  historySearch: '',
  stationFilter: 'ALL'
};
// Multi-Group Audit State (Kiểm soát đối soát danh sách theo từng Group độc lập)
QIT.auditState = {
  groups: [],
  // Array of { id, name, note, locked, createdAt, targetList, scannedCount, duplicateCount, strangerScans }
  activeGroupId: 'ALL',
  // 'ALL' (Xem tổng hợp mọi Group) hoặc group.id cụ thể
  scanScope: QIT.CFG.AUDIT_SCAN_SCOPE || 'GLOBAL',
  // 'ACTIVE' (Chỉ quét trong Group đang mở) | 'GLOBAL' (Tự động định tuyến vào đúng Group)
  autoSwitchGroup: QIT.CFG.AUDIT_AUTO_SWITCH_GROUP !== false,
  warnOnKlippelFail: QIT.CFG.AUDIT_WARN_KLIPPEL_FAIL !== false,
  filterStatus: 'ALL',
  // 'ALL' | 'SCANNED' | 'MISSING' | 'DUPLICATE' | 'KLIPPEL_FAIL' | 'NO_LOG'
  searchQuery: '',
  targetList: [],
  // Danh sách mục tiêu phẳng (đồng bộ tự động cho tương thích ngược & hiển thị)
  scannedCount: 0,
  // Số lượng mã mục tiêu đã quét khớp
  duplicateCount: 0,
  // Tổng số lượt quét lặp lại
  strangerList: [],
  // Danh sách mã lạ ngoài danh sách [{ time, rawScan, cleanScan, activeGroupName }]
  scanLog: [] // Nhật ký các lượt quét đối soát
};
QIT.currentGapThreshold = QIT.CFG.GAP_THRESHOLD_MIN;
QIT.currentActiveFileFilter = 'ALL';
// 'ALL' | fileId
QIT.currentSelectedMetric = null;
// Metric key hiện đang xem trong tab Cpk
// Analysis & Cpk State
QIT.analysisData = {
  rawRecordsCount: 0,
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
QIT.matrixData = {
  runs: [],
  rows: []
};
QIT.matrixEvalMode = 'LAST';
// 'LAST' (Lần cuối) | 'FIRST' (Lần đầu)
QIT.correlationData = {
  tasks: [],
  // Array of string task names
  matrix: [],
  // 2D array matrix[i][j] = count
  combos: [] // Array of { comboKey, count, pct }
};
QIT.currentProductionInterval = '60_MIN';
// '15_MIN' | '30_MIN' | '45_MIN' | '60_MIN' | '2_HOUR' | '5_HOUR' | '1_DAY' | 'SHIFT'
QIT.currentProductionDefectFilter = 'ALL';
// 'ALL' | specific error rawName
QIT.productionTimelineData = {
  interval: '60_MIN',
  defectFilter: 'ALL',
  buckets: [],
  summary: {
    total: 0,
    pass: 0,
    fail: 0,
    yieldRate: 0,
    peakBucket: null,
    worstBucket: null
  }
};
QIT.shiftData = {
  shifts: [],
  hourlyTimeline: []
};
QIT.benchmarkData = {
  stations: [],
  // Array of { stationName, total, pass, fail, passRate, topErrors }
  models: [] // Array of { modelName, total, pass, fail, passRate, topErrors }
};
QIT.parametricAnalysisMap = new Map();
// metricKey -> { mean, stdDev, min, max, lsl, usl, cp, cpk, cpl, cpu, histogram, nearFailList }
// Chart instances
QIT.paretoChartInstance = null;
QIT.histogramChartInstance = null;
QIT.hourlyChartInstance = null;
QIT.productionTimelineChartInstance = null;
QIT.resetAllData = function () {
  QIT.currentVerdictView = null;
  QIT.lastScannedRecord = null;
  QIT.lastScannedMatchInfo = null;
  QIT.loadedFilesMap.clear();
  QIT.dictLookupClean.clear();
  QIT.dictLookupSeri.clear();
  QIT.dictLookupModel.clear();
  QIT.timelineData = [];
  QIT.filteredTimelineData = [];
  QIT.uniqueErrorsInFile.clear();
  QIT.allKnownErrors.clear();
  QIT.allKnownMetrics.clear();
  QIT.totalLinesParsed = 0;
  QIT.parseWarnings = [];
  QIT.currentSelectedMetric = null;
  QIT.analysisData = {
    rawRecordsCount: 0,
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
  QIT.matrixData = {
    runs: [],
    rows: []
  };
  QIT.correlationData = {
    tasks: [],
    matrix: [],
    combos: []
  };
  QIT.shiftData = {
    shifts: [],
    hourlyTimeline: []
  };
  QIT.benchmarkData = {
    stations: [],
    models: []
  };
  QIT.parametricAnalysisMap.clear();
  if (QIT.paretoChartInstance) {
    QIT.paretoChartInstance.destroy();
    QIT.paretoChartInstance = null;
  }
  if (QIT.histogramChartInstance) {
    QIT.histogramChartInstance.destroy();
    QIT.histogramChartInstance = null;
  }
  if (QIT.hourlyChartInstance) {
    QIT.hourlyChartInstance.destroy();
    QIT.hourlyChartInstance = null;
  }
  if (QIT.productionTimelineChartInstance) {
    QIT.productionTimelineChartInstance.destroy();
    QIT.productionTimelineChartInstance = null;
  }
};
});
