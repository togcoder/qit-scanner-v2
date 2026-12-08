(function (factory) { factory(window.QIT); window.QIT.worker.factories.push(factory); })(function (QIT) {
"use strict";
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ════════════ BỘ BÓC TÁCH FILE LOG KLIPPEL QC (PARSER V2 PRO) ════════════ */
/**
 * Tự động phát hiện ký tự phân tách (Delimiter Auto-detection)
 */
QIT.detectDelimiter = function (sampleLines) {
  if (!sampleLines || sampleLines.length === 0) return '\t';
  var candidates = ['\t', ',', ';', '|'];
  var scores = {
    '\t': 0,
    ',': 0,
    ';': 0,
    '|': 0
  };
  sampleLines.forEach(function (line) {
    candidates.forEach(function (delim) {
      var count = (line.match(new RegExp(delim === '\t' ? '\\t' : delim === '|' ? '\\|' : delim, 'g')) || []).length;
      scores[delim] += count;
    });
  });
  var bestDelim = '\t';
  var maxScore = -1;
  candidates.forEach(function (d) {
    if (scores[d] > maxScore) {
      maxScore = scores[d];
      bestDelim = d;
    }
  });
  return maxScore > 0 ? bestDelim : '\t';
};
/**
 * Tách một dòng dữ liệu theo delimiter, hỗ trợ chuỗi trong dấu ngoặc kép "..."
 */
QIT.splitDelimitedLine = function (line, delimiter) {
  var cleanLine = line.replace(/\r$/, '');
  if (delimiter === '\t') {
    return cleanLine.split('\t').map(function (c) {
      return c.trim();
    });
  }
  var regex = new RegExp("(?:^|".concat(delimiter === '|' ? '\\|' : delimiter, ")(?:\"([^\"]*)\"|([^\"").concat(delimiter === '|' ? '\\|' : delimiter, "]*))"), 'g');
  var cols = [];
  var match;
  while ((match = regex.exec(cleanLine)) !== null) {
    var val = match[1] !== undefined ? match[1] : match[2];
    cols.push((val || '').trim());
  }
  return cols.length > 0 ? cols : cleanLine.split(delimiter).map(function (c) {
    return c.trim();
  });
};
/**
 * Trích xuất Metadata Header và tìm dòng chứa Tiêu Đề Cột
 */
QIT.extractHeaderAndMetadata = function (lines, delimiter) {
  var headerRowIndex = -1;
  var headers = [];
  var metadata = {};
  for (var i = 0; i < Math.min(lines.length, 30); i++) {
    var line = lines[i];
    var upper = line.toUpperCase();
    if (upper.includes('STATION:') || upper.includes('STATION NAME:')) {
      var parts = line.split(/:\s*/);
      if (parts.length >= 2) metadata.stationName = parts[1].trim();
    } else if (upper.includes('TEST STRUCTURE:')) {
      var _parts = line.split(/:\s*/);
      if (_parts.length >= 2) metadata.testStructure = _parts[1].trim();
    } else if (upper.includes('OPERATOR:')) {
      var _parts2 = line.split(/:\s*/);
      if (_parts2.length >= 2) metadata.operator = _parts2[1].trim();
    }
    if (upper.includes('DATE') || upper.includes('SERIALNUMBER') || upper.includes('SERIAL NUMBER') || upper.includes('VERDICT-') || upper.includes('RESULT') || upper.includes('DUT')) {
      headerRowIndex = i;
      headers = QIT.splitDelimitedLine(line, delimiter);
      break;
    }
  }
  if (headerRowIndex === -1 && lines.length > 0) {
    headerRowIndex = 0;
    headers = QIT.splitDelimitedLine(lines[0], delimiter);
  }
  return {
    headerRowIndex: headerRowIndex,
    headers: headers,
    metadata: metadata
  };
};
/**
 * Phân giải chuỗi thời gian Klippel (Date + Time + UTC Offset)
 */
QIT.parseDateTime = function (dateStr, timeStr, utcStr) {
  return QIT.parseLogTimestamp(dateStr, timeStr, utcStr);
};
/**
 * Bóc tách tên thông số, điều kiện đo và đơn vị từ tiêu đề cột
 */
QIT.parseMetricHeader = function (cleanName) {
  var metricName = cleanName;
  var condition = '';
  var defaultUnit = '';
  if (cleanName.includes('-')) {
    var parts = cleanName.split('-');
    metricName = parts[0].trim();
    condition = parts.slice(1).join('-').trim();
  }
  var upper = metricName.toUpperCase();
  if (upper === 'RE' || upper.startsWith('RE ')) defaultUnit = 'Ω';else if (upper === 'FS' || upper.startsWith('FS ')) defaultUnit = 'Hz';else if (upper.includes('SPL_DELAY') || upper.includes('DELAY')) defaultUnit = 'ms';else if (upper.includes('SPL') || upper.includes('LEVEL') || upper.includes('SENS')) defaultUnit = 'dB';else if (upper.includes('THD') || upper.includes('RUB') || upper.includes('BUZZ') || upper.includes('RBZ') || upper.includes('RMSE')) defaultUnit = '%';else if (upper.includes('IMP') || upper.includes('ZMIN') || upper.includes('ZMAX')) defaultUnit = 'Ω';else if (upper.includes('TEMP')) defaultUnit = '°C';else if (upper.includes('HUMID')) defaultUnit = '%';
  return {
    metricName: metricName,
    condition: condition,
    defaultUnit: defaultUnit
  };
};
/**
 * Làm sạch đơn vị đo thực tế từ cột Unit-<Task> của Klippel
 */
QIT.normalizeKlippelUnit = function (rawUnit, fallbackUnit) {
  if (!rawUnit || !String(rawUnit).trim()) return fallbackUnit || '';
  var u = String(rawUnit).trim();
  if (/^ohm$/i.test(u)) return 'Ω';
  if (/^degc$/i.test(u) || /^c$/i.test(u)) return '°C';
  return u;
};
/**
 * Trích xuất tên trạm từ tên tệp (Fallback)
 */
QIT.extractStationFromFileName = function (fileName) {
  if (!fileName) return 'Station_Unknown';
  var base = fileName.replace(/\.[^/.]+$/, '').trim();
  var match = base.match(/(SAS\d+-\d+|SFS\d+-\d+|LINE\d+|STATION\d+|CHECK\s*\d+%?)/i);
  if (match) return match[1].toUpperCase();
  return base;
};
/**
 * Hàm kích hoạt xử lý tệp từ nút bấm trên màn hình setup
 */
QIT.processFiles = function () {
  QIT.processMultipleLogFiles(QIT.filesToLoad);
};
/**
 * Xử lý danh sách nhiều file log đầu vào
 */
QIT.processMultipleLogFiles = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(fileList) {
    var i, file, fileId, textContent, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          if (!(!fileList || fileList.length === 0)) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          QIT.showSplash(QIT._t('ĐANG NẠP DỮ LIỆU...'), QIT._t('Đang xử lý {0} tệp log Klippel QC', fileList.length));
          QIT.setProcessingButtonState(true, QIT._t('ĐANG ĐỌC & PHÂN TÍCH TỆP...'));
          _context.n = 2;
          return new Promise(function (r) {
            return setTimeout(r, 60);
          });
        case 2:
          _context.p = 2;
          i = 0;
        case 3:
          if (!(i < fileList.length)) {
            _context.n = 6;
            break;
          }
          file = fileList[i];
          fileId = "FILE_".concat(Date.now(), "_").concat(i, "_").concat(Math.random().toString(36).substr(2, 4));
          _context.n = 4;
          return QIT.readFileAsText(file);
        case 4:
          textContent = _context.v;
          QIT.processSingleLogFile(textContent, file.name, fileId);
        case 5:
          i++;
          _context.n = 3;
          break;
        case 6:
          QIT.completeImport();
          _context.n = 8;
          break;
        case 7:
          _context.p = 7;
          _t = _context.v;
          console.error('File parsing error:', _t);
          QIT.showToast(QIT._t(' Đã xảy ra lỗi khi đọc tệp: {0}', _t.message), 'error');
          QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU'));
        case 8:
          _context.p = 8;
          setTimeout(function () {
            return QIT.hideSplash();
          }, 400);
          return _context.f(8);
        case 9:
          return _context.a(2);
      }
    }, _callee, null, [[2, 7, 8, 9]]);
  }));
  return function (_x) {
    return _ref.apply(this, arguments);
  };
}();
/**
 * Đọc file dạng Text tương thích trình duyệt
 */
QIT.readFileAsText = function (file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onload = function (e) {
      return resolve(e.target.result);
    };
    reader.onerror = function (e) {
      return reject(e);
    };
    reader.readAsText(file, 'utf-8');
  });
};
/**
 * Phân tích cấu trúc của một tệp log Klippel QC duy nhất
 */
QIT.processSingleLogFile = function (rawContent, fileName, fileId) {
  if (!rawContent || !rawContent.trim()) return;
  var lines = rawContent.split(/\r?\n/).map(function (l) {
    return l.replace(/\r$/, '');
  }).filter(function (line) {
    return line.trim().length > 0;
  });
  if (lines.length < 2) return;

  // Dọn dẹp bản ghi cũ nếu tệp này từng được nạp trước đó để tránh nhân bản dữ liệu
  var _iterator = _createForOfIteratorHelper(QIT.loadedFilesMap.entries()),
    _step;
  try {
    var _loop2 = function _loop2() {
      var _step$value = _slicedToArray(_step.value, 2),
        fId = _step$value[0],
        fInfo = _step$value[1];
      if (fInfo.fileName === fileName) {
        QIT.timelineData = QIT.timelineData.filter(function (r) {
          return r.fileId !== fId;
        });
        QIT.loadedFilesMap.delete(fId);
        return 1; // break
      }
    };
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      if (_loop2()) break;
    }

    // 1. Tự động nhận diện ký tự phân tách (Delimiter Detection)
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var delimiter = QIT.detectDelimiter(lines.slice(0, 15));

  // 2. Tự động trích xuất Metadata Header và dòng Tiêu đề Cột
  var _QIT$extractHeaderAnd = QIT.extractHeaderAndMetadata(lines, delimiter),
    headerRowIndex = _QIT$extractHeaderAnd.headerRowIndex,
    headers = _QIT$extractHeaderAnd.headers,
    metadata = _QIT$extractHeaderAnd.metadata;
  if (headers.length === 0) {
    QIT.parseWarnings.push(QIT._t('Tệp {0} không tìm thấy tiêu đề hợp lệ.', fileName));
    return;
  }

  // 3. Tự động khám phá lược đồ cột (Dynamic Schema Discovery)
  var schema = QIT.discoverFileSchema(headers);
  var stationName = metadata.stationName || 'Station_Unknown';
  var fileRecords = [];
  var stimulusSet = new Set();

  // 4. Bóc tách từng bản ghi đo kiểm
  var _loop = function _loop() {
    var line = lines[rowIdx];
    var cols = QIT.splitDelimitedLine(line, delimiter);
    if (cols.length < 2) return 1; // continue
    QIT.totalLinesParsed++;
    if (QIT.parseProgress && rowIdx % 2000 === 0) QIT.parseProgress(Math.round(rowIdx * 100 / lines.length));

    // Bóc tách Thời gian (Date, Time, UTC)
    var dateStr = schema.dateCol !== -1 ? cols[schema.dateCol] : '';
    var timeStr = schema.timeCol !== -1 ? cols[schema.timeCol] : '';
    var utcStr = schema.utcCol !== -1 ? cols[schema.utcCol] : '';
    var timestamp = QIT.parseDateTime(dateStr, timeStr, utcStr);
    var rawSNCandidate = schema.snCol !== -1 ? cols[schema.snCol] : '';
    var rawDbPath = schema.dbCol !== -1 ? cols[schema.dbCol] : '';
    var userName = schema.userCol !== -1 ? cols[schema.userCol] : metadata.operator || '';

    // Trích xuất tên trạm từ đường dẫn Database (VD: SAS208-01 hoặc SFS203-01)
    if (rawDbPath && stationName === 'Station_Unknown') {
      stationName = QIT.extractStationFromDbPath(rawDbPath, fileName);
    }

    // Bóc tách Định danh 3 tầng (Model, Serial, Full ID)
    var idInfo = QIT.parseIdentifier(rawSNCandidate, rawDbPath, timestamp, QIT.totalLinesParsed, fileName);

    // Overall Verdict
    var verdictOverall = 1;
    if (schema.overallCol !== -1) {
      var val = (cols[schema.overallCol] || '').toUpperCase();
      verdictOverall = val === '1' || val === 'PASS' || val === 'PASSED' || val === 'TRUE' || val === 'OK' ? 1 : 0;
    }

    // Parse Task Verdicts (3 trạng thái: 1 PASS, 0 FAIL, -1 NOT TESTED)
    var rawErrors = [];
    var notTestedTasks = [];
    var taskVerdicts = {};
    schema.verdictCols.forEach(function (vCol) {
      var rawVal = (cols[vCol.index] || '').toUpperCase();
      if (rawVal === '-1' || rawVal === '' || rawVal === 'NA' || rawVal === 'N/A' || rawVal === 'SKIP') {
        notTestedTasks.push(vCol.name);
        taskVerdicts[vCol.name] = -1;
      } else if (rawVal === '0' || rawVal === 'FAIL' || rawVal === 'FAILED' || rawVal === 'NG' || rawVal === 'FALSE') {
        rawErrors.push(vCol.name);
        taskVerdicts[vCol.name] = 0;
      } else {
        taskVerdicts[vCol.name] = 1;
      }
    });

    // Parse Task Grades (Grade-Task)
    var taskGrades = {};
    schema.gradeCols.forEach(function (gCol) {
      var rawVal = (cols[gCol.index] || '').trim();
      if (rawVal !== '') {
        taskGrades[gCol.name] = rawVal;
      }
    });

    // 100% Khai thác Giá trị Đo Liên tục & Dung sai (Parametric Measurements)
    var metricsData = {};
    schema.metricCols.forEach(function (mCol) {
      var valStr = cols[mCol.valueIndex];
      if (valStr !== undefined && valStr !== '' && valStr.toUpperCase() !== 'NAN') {
        var numVal = parseFloat(valStr);
        if (!isNaN(numVal)) {
          var actualUnit = mCol.unitIndex !== -1 && cols[mCol.unitIndex] ? QIT.normalizeKlippelUnit(cols[mCol.unitIndex], mCol.unit) : mCol.unit;
          if (mCol.condition) stimulusSet.add(mCol.condition);
          var minLimVal = mCol.minLimitIndex !== -1 ? parseFloat(cols[mCol.minLimitIndex]) : null;
          var maxLimVal = mCol.maxLimitIndex !== -1 ? parseFloat(cols[mCol.maxLimitIndex]) : null;
          metricsData[mCol.metricKey] = {
            name: mCol.metricName,
            condition: mCol.condition,
            value: numVal,
            unit: actualUnit,
            minLimit: minLimVal !== null && !isNaN(minLimVal) ? minLimVal : null,
            maxLimit: maxLimVal !== null && !isNaN(maxLimVal) ? maxLimVal : null
          };

          // Đăng ký thông số vào danh mục toàn hệ thống
          if (!QIT.allKnownMetrics.has(mCol.metricKey)) {
            QIT.allKnownMetrics.set(mCol.metricKey, {
              metricName: mCol.metricName,
              condition: mCol.condition,
              unit: actualUnit,
              minLimit: metricsData[mCol.metricKey].minLimit,
              maxLimit: metricsData[mCol.metricKey].maxLimit,
              sampleCount: 0
            });
          }
          var metaObj = QIT.allKnownMetrics.get(mCol.metricKey);
          if (!metaObj.unit && actualUnit) metaObj.unit = actualUnit;
          metaObj.sampleCount++;
        }
      }
    });
    rawErrors.forEach(function (err) {
      QIT.uniqueErrorsInFile.add(err);
      QIT.allKnownErrors.add(err);
    });
    if (stationName === 'Station_Unknown') {
      stationName = QIT.extractStationFromFileName(fileName);
    }
    var record = {
      id: "".concat(fileId, "_").concat(rowIdx),
      fileId: fileId,
      fileName: fileName,
      stationName: stationName,
      rawSN: rawSNCandidate,
      displayID: idInfo.displayID,
      cleanSN: idInfo.cleanSN,
      cleanSeri: idInfo.cleanSeri,
      modelName: idInfo.modelName,
      serialNo: idInfo.serialNo,
      isNoSeri: idInfo.isNoSeri,
      timestamp: timestamp,
      dateStr: dateStr,
      timeStr: timeStr,
      userName: userName,
      dbPath: rawDbPath,
      verdictOverall: verdictOverall,
      errors: rawErrors,
      notTested: notTestedTasks,
      taskVerdicts: taskVerdicts,
      taskGrades: taskGrades,
      metrics: metricsData
    };
    fileRecords.push(record);
    QIT.timelineData.push(record);

    // Lưu vào các bảng tra cứu nhanh Multi-Index
    if (idInfo.cleanSN) {
      var existing = QIT.dictLookupClean.get(idInfo.cleanSN);
      if (!existing || !existing.timestamp || !timestamp || timestamp >= existing.timestamp) {
        QIT.dictLookupClean.set(idInfo.cleanSN, record);
      }
    }
    if (idInfo.cleanSeri && idInfo.cleanSeri !== idInfo.cleanSN) {
      var _existing = QIT.dictLookupSeri.get(idInfo.cleanSeri);
      if (!_existing || !_existing.timestamp || !timestamp || timestamp >= _existing.timestamp) {
        QIT.dictLookupSeri.set(idInfo.cleanSeri, record);
      }
    }
    if (idInfo.modelName) {
      if (!QIT.dictLookupModel.has(idInfo.modelName)) {
        QIT.dictLookupModel.set(idInfo.modelName, []);
      }
      QIT.dictLookupModel.get(idInfo.modelName).push(record);
    }
  };
  for (var rowIdx = headerRowIndex + 1; rowIdx < lines.length; rowIdx++) {
    if (_loop()) continue;
  }

  // Đăng ký tệp vào kho quản lý đa tệp loadedFilesMap
  QIT.loadedFilesMap.set(fileId, {
    fileId: fileId,
    fileName: fileName,
    stationName: stationName,
    modelName: fileRecords[0] ? fileRecords[0].modelName : QIT.extractModelFromDbOrFile('', fileName),
    stimulusInfo: Array.from(stimulusSet).slice(0, 3).join(' · ') || 'Standard QC',
    recordCount: fileRecords.length,
    active: true,
    schema: schema,
    records: fileRecords
  });
};
/**
 * Tự động phân tích Lược đồ cột của tệp log Klippel (Dynamic Schema Discovery)
 */
QIT.discoverFileSchema = function (headers) {
  var schema = {
    dateCol: -1,
    timeCol: -1,
    utcCol: -1,
    snCol: -1,
    userCol: -1,
    dbCol: -1,
    overallCol: -1,
    verdictCols: [],
    gradeCols: [],
    metricCols: []
  };
  var headerMap = new Map();
  headers.forEach(function (h, i) {
    return headerMap.set(h.toUpperCase().trim(), i);
  });
  var nonMetricSet = new Set(['DATE', 'TIME', 'UTC-OFFSET', 'SERIALNUMBER', 'SERIAL NUMBER', 'SERIAL_NUMBER', 'SN', 'S/N', 'USERNAME', 'USER', 'OPERATOR', 'DATABASE', 'DB', 'PATH', 'STATUS', 'VERDICT-OVERAL', 'VERDICT-OVERALL', 'RESULT']);

  // First pass for primary columns
  headers.forEach(function (h, i) {
    var upperH = h.toUpperCase().trim();
    if (upperH === 'DATE' && schema.dateCol === -1) schema.dateCol = i;else if (upperH === 'TIME' && schema.timeCol === -1) schema.timeCol = i;else if (upperH.includes('UTC') && schema.utcCol === -1) schema.utcCol = i;else if ((upperH.includes('SERIALNUMBER') || upperH.includes('SERIAL NUMBER') || upperH.includes('SERIAL_NUMBER') || upperH === 'SN' || upperH === 'S/N') && schema.snCol === -1) {
      schema.snCol = i;
    } else if ((upperH === 'USERNAME' || upperH === 'USER' || upperH === 'OPERATOR') && schema.userCol === -1) {
      schema.userCol = i;
    } else if ((upperH === 'DATABASE' || upperH === 'DB' || upperH === 'PATH') && schema.dbCol === -1) {
      schema.dbCol = i;
    } else if ((upperH === 'VERDICT-OVERAL' || upperH === 'VERDICT-OVERALL' || upperH === 'RESULT') && schema.overallCol === -1) {
      schema.overallCol = i;
    }
  });
  if (schema.overallCol === -1) {
    headers.forEach(function (h, i) {
      var upperH = h.toUpperCase().trim();
      if (upperH === 'STATUS' && schema.overallCol === -1) schema.overallCol = i;
    });
  }

  // Second pass for tasks and metrics
  headers.forEach(function (h, i) {
    var cleanH = h.trim();
    var upperH = cleanH.toUpperCase();
    if (upperH === 'VERDICT-OVERAL' || upperH === 'VERDICT-OVERALL') return;
    if (upperH.startsWith('VERDICT-')) {
      var taskName = cleanH.replace(/^Verdict-/i, '').trim();
      schema.verdictCols.push({
        name: taskName,
        index: i
      });
    } else if (upperH.startsWith('GRADE-')) {
      var gradeName = cleanH.replace(/^Grade-/i, '').trim();
      schema.gradeCols.push({
        name: gradeName,
        index: i
      });
    } else if (!nonMetricSet.has(upperH) && !upperH.startsWith('MINLIMIT-') && !upperH.startsWith('MAXLIMIT-') && !upperH.startsWith('UNIT-')) {
      var cleanName = cleanH.replace(/^Value-/i, '').trim();
      var minIdx = headerMap.has("MINLIMIT-".concat(cleanName.toUpperCase())) ? headerMap.get("MINLIMIT-".concat(cleanName.toUpperCase())) : -1;
      var maxIdx = headerMap.has("MAXLIMIT-".concat(cleanName.toUpperCase())) ? headerMap.get("MAXLIMIT-".concat(cleanName.toUpperCase())) : -1;
      var unitIdx = headerMap.has("UNIT-".concat(cleanName.toUpperCase())) ? headerMap.get("UNIT-".concat(cleanName.toUpperCase())) : -1;
      var _QIT$parseMetricHeade = QIT.parseMetricHeader(cleanName),
        metricName = _QIT$parseMetricHeade.metricName,
        condition = _QIT$parseMetricHeade.condition,
        defaultUnit = _QIT$parseMetricHeade.defaultUnit;
      schema.metricCols.push({
        metricKey: cleanName,
        metricName: metricName,
        condition: condition,
        valueIndex: i,
        minLimitIndex: minIdx,
        maxLimitIndex: maxIdx,
        unitIndex: unitIdx,
        unit: defaultUnit
      });
    }
  });
  return schema;
};
/**
 * Thuật toán bóc tách Định danh chuẩn xác (Lossless ID, Model & Serial Decomposition)
 */
QIT.parseIdentifier = function (rawSN, dbPath, timestamp, lineIdx, fileName) {
  var candidate = QIT.sanitizeIdentifier(rawSN || '');

  // Fallback 1: Trích xuất từ đường dẫn cơ sở dữ liệu dB-Lab (.kdbx)
  if (!candidate || candidate.toUpperCase() === 'UNKNOWN' || candidate === '0') {
    if (dbPath) {
      var match = dbPath.match(/DUT\s+([^\\]+?)(?:\s+\d{4}-\d{2}-\d{2}|\.kdbx|$)/i);
      if (match && match[1]) {
        candidate = match[1].trim();
      } else {
        var fileNameMatch = dbPath.match(/([^\\/]+)\.kdbx$/i);
        if (fileNameMatch && fileNameMatch[1]) {
          candidate = fileNameMatch[1].replace(/^DUT\s+/i, '').trim();
        }
      }
    }
  }

  // Fallback 2: Nếu hoàn toàn không có định danh => Tạo định danh ẩn theo timestamp/dòng
  if (!candidate || candidate.toUpperCase() === 'UNKNOWN' || candidate === '0') {
    var timeKey = timestamp ? timestamp.toISOString().replace(/[:.]/g, '-') : "LINE_".concat(lineIdx);
    var fallbackModel = QIT.extractModelFromDbOrFile(dbPath, fileName);
    return {
      displayID: "DUT_".concat(timeKey),
      cleanSN: "DUT_".concat(timeKey),
      cleanSeri: "DUT_".concat(timeKey),
      modelName: fallbackModel,
      serialNo: "DUT_".concat(timeKey),
      isNoSeri: true
    };
  }

  // Bóc tách Serial Number và Model
  var serialNo = candidate;
  var cleanSeri = QIT.getAlphaNum(candidate);
  if (candidate.includes('_')) {
    var parts = candidate.split('_');
    if (parts.length >= 2) {
      var lastPart = parts[parts.length - 1].trim();
      if (lastPart.length >= QIT.CFG.MIN_SCAN_LEN) {
        serialNo = lastPart;
        cleanSeri = QIT.getAlphaNum(lastPart);
      }
    }
  } else if (candidate.includes('/') && !candidate.startsWith('http')) {
    var _parts3 = candidate.split('/');
    if (_parts3.length >= 2) {
      var _lastPart = _parts3[_parts3.length - 1].trim();
      if (_lastPart.length >= QIT.CFG.MIN_SCAN_LEN) {
        serialNo = _lastPart;
        cleanSeri = QIT.getAlphaNum(_lastPart);
      }
    }
  }

  // Model Name: Ưu tiên mã Model / Job chuẩn hóa từ Database Path hoặc Tên File (VD: 659841 hoặc 655983)
  var modelName = QIT.extractModelFromDbOrFile(dbPath, fileName);
  if (!modelName || modelName === 'STANDARD_MODEL') {
    if (candidate.includes('_')) {
      modelName = candidate.split('_')[0].trim();
    } else if (candidate.includes('/')) {
      modelName = candidate.split('/')[0].trim();
    }
  }
  return {
    displayID: candidate,
    cleanSN: QIT.getAlphaNum(candidate),
    cleanSeri: cleanSeri,
    modelName: modelName,
    serialNo: serialNo,
    isNoSeri: false
  };
};
/**
 * Trích xuất Mã Model theo đúng quy tắc người dùng yêu cầu:
 * 1. Nếu có chữ Summary ở đầu tên file -> Lấy phần tên sau chữ Summary (VD: 'Summary 659841...' -> '659841')
 * 2. Nếu không có chữ Summary (file đổi tên, file trạm đo) -> Lấy cả tên file sạch (VD: '100%.log.txt' -> '100%')
 */
QIT.extractModelFromDbOrFile = function (dbPath, fileName) {
  if (!fileName) return 'STANDARD_MODEL';
  var cleanFn = fileName.replace(/(\.log|\.txt|\.csv)+$/i, '').trim();
  if (/^summary/i.test(cleanFn)) {
    var afterSum = cleanFn.replace(/^summary[\s_:-]*/i, '').trim();
    var match = afterSum.match(/^(.+?)(?:\s+\d{4}-\d{2}-\d{2}|\s+\d{2}-\d{2}-\d{4}|$)/);
    if (match && match[1] && match[1].trim()) {
      return match[1].trim();
    }
    return afterSum || cleanFn;
  }
  return cleanFn;
};
QIT.extractModelFromFileName = function (fileName) {
  return QIT.extractModelFromDbOrFile('', fileName);
};
/**
 * Trích xuất tên trạm đo từ đường dẫn Database (VD: "SAS208-01" từ D:\SAS208-01\...)
 */
QIT.extractStationFromDbPath = function (dbPath, fileName) {
  if (!dbPath) return fileName.replace(/\.[^/.]+$/, '');
  try {
    var normalized = dbPath.replace(/\\/g, '/');
    var parts = normalized.split('/').filter(function (p) {
      return p && p !== 'D:' && p !== 'C:' && !p.includes(':');
    });
    if (parts.length >= 1) {
      return parts[0];
    }
  } catch (e) {}
  return fileName.replace(/\.[^/.]+$/, '');
};
/**
 * Hoàn tất quá trình nạp tệp và chuyển sang màn hình chính
 */
QIT.completeImport = function () {
  if (QIT.dictLookupClean.size === 0 && QIT.timelineData.length === 0) {
    QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU'));
    QIT.showToast(QIT._t(' Không đọc được bản ghi nào. Kiểm tra lại định dạng tệp.'), 'error');
    return;
  }
  QIT.setProcessingButtonState(false, QIT._t('TIẾN HÀNH XỬ LÝ DỮ LIỆU'));
  var setupScr = document.getElementById('setup-screen');
  var mainScr = document.getElementById('main-app-screen');
  if (setupScr) setupScr.classList.add('hidden');
  if (mainScr) mainScr.classList.remove('hidden');
  QIT.applyFileFiltersAndRecalculate();
  if (typeof QIT.syncAuditWithKlippelLogs === 'function') {
    QIT.syncAuditWithKlippelLogs();
  }
  QIT.showToast(QIT._t(' Đã nạp thành công {0} tệp ({1} bản ghi đo)!', QIT.loadedFilesMap.size, QIT.timelineData.length.toLocaleString()), 'success');
};
});
