(function (factory) { factory(window.QIT); window.QIT.worker.factories.push(factory); })(function (QIT) {
"use strict";
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* ════════════ TIỆN ÍCH TOÁN HỌC, CHUỖI & NGÀY GIỜ V2 ════════════ */
/**
 * Chuẩn hóa chuỗi chỉ giữ chữ cái và số, viết hoa (Dùng cho tra cứu nhanh).
 */
QIT.getAlphaNum = function (txt) {
  if (txt == null) return '';
  return String(txt).replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
};
/**
 * Làm sạch chuỗi không mất dấu cấu trúc (Lossless ID sanitization):
 * Loại bỏ ký tự điều khiển ẩn, BOM, zero-width space, khoảng trắng đầu cuối,
 * nhưng GIỮ NGUYÊN dấu gạch nối, gạch dưới, chấm, gạch chéo hợp lệ.
 */
QIT.sanitizeIdentifier = function (txt) {
  if (txt == null) return '';
  return String(txt).replace(/[\u200B-\u200D\uFEFF\x00-\x1F\x7F]/g, '').trim();
};
/**
 * Chuyển đổi dung lượng bytes sang chuỗi hiển thị
 */
QIT.formatBytes = function (bytes) {
  if (bytes === 0) return '0 Bytes';
  var k = 1024;
  var sizes = ['Bytes', 'KB', 'MB', 'GB'];
  var i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
/**
 * Escape HTML chống XSS và bảo vệ layout khi hiển thị tên lỗi có ký tự đặc biệt
 */
QIT.escapeHtml = function (s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
};
/**
 * Trả về chuỗi ngày địa phương 'YYYY-MM-DD'
 */
QIT.jsonForScript = function (value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
};
QIT.toLocalDateStr = function (d) {
  if (!d || !(d instanceof Date) || isNaN(d.getTime())) return '';
  var p = function p(n) {
    return String(n).padStart(2, '0');
  };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
};
/**
 * Bộ phân tích Timestamp Klippel siêu việt (Hỗ trợ đa định dạng Date & Time):
 * - Date: YYYY-MM-DD, M/D/YYYY, DD/MM/YYYY, MM-DD-YYYY
 * - Time: HH:MM:SS:f (với :f là phần mười giây của Klippel), HH:MM:SS.mmm, HH:MM:SS
 * - UTC: UTC+07:00, UTC+0700, +07:00
 */
QIT.parseLogTimestamp = function (dateStr, timeStr, utcStr) {
  if (!dateStr || !String(dateStr).trim()) return null;
  try {
    var dStr = String(dateStr).trim();
    var year, month, day;
    if (dStr.includes('-')) {
      var parts = dStr.split('-');
      if (parts[0].length === 4) {
        // YYYY-MM-DD
        year = parseInt(parts[0], 10);
        month = parseInt(parts[1], 10) - 1;
        day = parseInt(parts[2], 10);
      } else {
        // MM-DD-YYYY
        month = parseInt(parts[0], 10) - 1;
        day = parseInt(parts[1], 10);
        year = parseInt(parts[2], 10);
      }
    } else if (dStr.includes('/')) {
      var _parts = dStr.split('/');
      if (_parts[2] && _parts[2].length === 4) {
        // M/D/YYYY hoặc D/M/YYYY (Mặc định chuẩn US M/D/YYYY)
        month = parseInt(_parts[0], 10) - 1;
        day = parseInt(_parts[1], 10);
        year = parseInt(_parts[2], 10);
      } else if (_parts[0].length === 4) {
        // YYYY/MM/DD
        year = parseInt(_parts[0], 10);
        month = parseInt(_parts[1], 10) - 1;
        day = parseInt(_parts[2], 10);
      }
    }
    if (isNaN(year) || isNaN(month) || isNaN(day)) return null;

    // Parse Time: Klippel dùng 12:41:43:0 (hh:mm:ss:tenths)
    var tParts = String(timeStr || '00:00:00').trim().split(':');
    var hh = parseInt(tParts[0] || 0, 10);
    var mm = parseInt(tParts[1] || 0, 10);
    var ss = parseInt(tParts[2] || 0, 10);
    var ms = 0;
    if (tParts[3]) {
      var tenths = String(tParts[3]).trim();
      ms = parseInt(tenths.padEnd(3, '0').substring(0, 3), 10) || 0;
    }
    var dateObj = new Date(year, month, day, hh, mm, ss, ms);
    return isNaN(dateObj.getTime()) ? null : dateObj;
  } catch (e) {
    return null;
  }
};
/**
 * Kiểm tra xem một bản ghi có PASS thực tế hay không (xem xét cả lỗi bị ẩn)
 */
QIT.isRecordPass = function (rec) {
  if (!rec) return false;
  var all = Array.isArray(rec.errors) ? rec.errors : Array.from(rec.errors || []);
  var visible = all.filter(QIT.isErrorVisible);
  if (visible.length > 0) return false;
  var hasHidden = all.length !== visible.length;
  return hasHidden ? true : rec.verdictOverall === 1;
};
QIT.isErrorVisible = function (errName) {
  return !QIT.hiddenErrors[errName];
};
QIT.getMappedName = function (rawErr) {
  if (!rawErr) return '';
  return QIT.errorAliases[rawErr] || rawErr;
};
QIT.activeErrors = function (errorsArray) {
  if (!errorsArray) return [];
  var arr = Array.isArray(errorsArray) ? errorsArray : Array.from(errorsArray);
  return arr.filter(QIT.isErrorVisible);
};
/* ════════════ TIỆN ÍCH THỐNG KÊ TOÁN HỌC & Cpk ════════════ */
/**
 * Tính toán trung bình (Mean)
 */
QIT.calcMean = function (values) {
  if (!values || values.length === 0) return 0;
  var sum = values.reduce(function (acc, v) {
    return acc + v;
  }, 0);
  return sum / values.length;
};
/**
 * Tính toán độ lệch chuẩn mẫu (Sample Standard Deviation)
 */
QIT.calcStdDev = function (values, mean) {
  if (!values || values.length < 2) return 0;
  var m = typeof mean === 'number' ? mean : QIT.calcMean(values);
  var sumSq = values.reduce(function (acc, v) {
    return acc + Math.pow(v - m, 2);
  }, 0);
  return Math.sqrt(sumSq / (values.length - 1));
};
/**
 * Tính chỉ số năng lực quy trình Cp, Cpk, Cpl, Cpu
 */
QIT.calcProcessCapability = function (values, lsl, usl) {
  if (!values || values.length < 3) {
    return {
      n: values ? values.length : 0,
      mean: 0,
      stdDev: 0,
      min: 0,
      max: 0,
      cp: null,
      cpk: null,
      cpl: null,
      cpu: null
    };
  }
  var mean = QIT.calcMean(values);
  var stdDev = QIT.calcStdDev(values, mean);
  var min = Infinity,
    max = -Infinity;
  values.forEach(function (v) {
    if (v < min) min = v;
    if (v > max) max = v;
  });
  var cp = null,
    cpl = null,
    cpu = null,
    cpk = null;
  if (stdDev > 0) {
    if (typeof lsl === 'number' && !isNaN(lsl) && typeof usl === 'number' && !isNaN(usl)) {
      cp = (usl - lsl) / (6 * stdDev);
      cpl = (mean - lsl) / (3 * stdDev);
      cpu = (usl - mean) / (3 * stdDev);
      cpk = Math.min(cpl, cpu);
    } else if (typeof lsl === 'number' && !isNaN(lsl)) {
      cpl = (mean - lsl) / (3 * stdDev);
      cpk = cpl;
    } else if (typeof usl === 'number' && !isNaN(usl)) {
      cpu = (usl - mean) / (3 * stdDev);
      cpk = cpu;
    }
  }
  return {
    n: values.length,
    mean: mean,
    stdDev: stdDev,
    min: min,
    max: max,
    cp: cp,
    cpk: cpk,
    cpl: cpl,
    cpu: cpu
  };
};
QIT.calcCpk = QIT.calcProcessCapability;
/**
 * Hàm mật độ xác suất Gauss (Normal Probability Density Function)
 */
QIT.normalPdf = function (x, mean, stdDev) {
  if (stdDev <= 0) return 0;
  var factor = 1 / (stdDev * Math.sqrt(2 * Math.PI));
  var exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);
  return factor * Math.exp(exponent);
};
/**
 * Tạo các khoảng Bin cho biểu đồ Histogram
 */
QIT.createHistogramBins = function (values) {
  var binCount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 15;
  var lsl = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
  var usl = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
  if (!values || values.length === 0) return {
    bins: [],
    labels: [],
    counts: []
  };
  var minVal = Math.min.apply(Math, _toConsumableArray(values));
  var maxVal = Math.max.apply(Math, _toConsumableArray(values));
  if (typeof lsl === 'number' && !isNaN(lsl)) minVal = Math.min(minVal, lsl);
  if (typeof usl === 'number' && !isNaN(usl)) maxVal = Math.max(maxVal, usl);
  var span = maxVal - minVal;
  var padding = span > 0 ? span * 0.05 : 1;
  var plotMin = minVal - padding;
  var plotMax = maxVal + padding;
  var binWidth = (plotMax - plotMin) / binCount;
  var bins = [];
  var labels = [];
  var counts = new Array(binCount).fill(0);
  for (var i = 0; i < binCount; i++) {
    var binStart = plotMin + i * binWidth;
    var binEnd = binStart + binWidth;
    var binMid = (binStart + binEnd) / 2;
    bins.push({
      start: binStart,
      end: binEnd,
      mid: binMid
    });
    labels.push(binMid >= 100 ? binMid.toFixed(1) : binMid >= 1 ? binMid.toFixed(2) : binMid.toExponential(2));
  }
  values.forEach(function (v) {
    var idx = Math.floor((v - plotMin) / binWidth);
    if (idx < 0) idx = 0;
    if (idx >= binCount) idx = binCount - 1;
    counts[idx]++;
  });
  return {
    bins: bins,
    labels: labels,
    counts: counts,
    binWidth: binWidth,
    plotMin: plotMin,
    plotMax: plotMax
  };
};
QIT.computeHistogram = QIT.createHistogramBins;
});
