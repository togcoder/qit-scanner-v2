(function (QIT) {
"use strict";
/**
 *  BỘ SINH DỮ LIỆU MẪU ĐA TRẠM CHUẨN KLIPPEL QC (3 TRẠM · 150 BẢN GHI THỰC TẾ)
 * Giúp kỹ sư và người vận hành trải nghiệm tức thì toàn bộ 5 không gian làm việc.
 */
QIT.loadBuiltInDemoKlippelLogs = function () {
  var silent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  QIT.resetAllData();
  var stations = [{
    id: 'DEMO_ST1',
    fileName: 'Summary 659841_SAS208-01 2026-10-16 08-00-00.log',
    station: 'SAS208-01',
    model: 'P2001315-10-B',
    stim: '4V 1/12',
    count: 65,
    baseFailRate: 0.11
  }, {
    id: 'DEMO_ST2',
    fileName: 'Summary 659841_SAS208-02 2026-10-16 14-00-00.log',
    station: 'SAS208-02',
    model: 'P2001315-10-B',
    stim: '16V 1/12',
    count: 55,
    baseFailRate: 0.15
  }, {
    id: 'DEMO_ST3',
    fileName: 'Summary 655983_SFS203-01 2026-10-16 20-00-00.log',
    station: 'SFS203-01',
    model: '655983-WOOFER',
    stim: '32W 1/12',
    count: 40,
    baseFailRate: 0.08
  }];
  var headerCols = ['Date', 'Time', 'UTC-Offset', 'SerialNumber', 'UserName', 'Database', 'Verdict-Overal', 'Verdict-resp - 4V 1/12', 'Verdict-thd - 4V 1/12', 'Verdict-rbz - 16V 1/12', 'Verdict-pol - 4V 1/12', 'Verdict-imp - 4V 1/12', 'Grade-level - 4V 1/12', 'level - 4V 1/12', 'MinLimit-level - 4V 1/12', 'MaxLimit-level - 4V 1/12', 'Unit-level - 4V 1/12', 're - 4V 1/12', 'MinLimit-re - 4V 1/12', 'MaxLimit-re - 4V 1/12', 'Unit-re - 4V 1/12', 'fs - 4V 1/12', 'MinLimit-fs - 4V 1/12', 'MaxLimit-fs - 4V 1/12', 'Unit-fs - 4V 1/12', 'qts - 4V 1/12', 'MinLimit-qts - 4V 1/12', 'MaxLimit-qts - 4V 1/12', 'Unit-qts - 4V 1/12', 'impPt - 4V 1/12', 'MinLimit-impPt - 4V 1/12', 'MaxLimit-impPt - 4V 1/12', 'Unit-impPt - 4V 1/12', 'rmseZ - 4V 1/12', 'MinLimit-rmseZ - 4V 1/12', 'MaxLimit-rmseZ - 4V 1/12', 'Unit-rmseZ - 4V 1/12'].join('\t');

  // Deterministic pseudo-random helper
  function prnd(seed) {
    var x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }
  function gaussRnd(seed) {
    var u1 = Math.max(0.0001, prnd(seed));
    var u2 = Math.max(0.0001, prnd(seed + 17.3));
    return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  }
  stations.forEach(function (st, stIdx) {
    var lines = ["KLIPPEL QC - Summary Log File", "Station Name: ".concat(st.station), "Operator: OP_LINE_".concat(stIdx + 1), headerCols];
    var baseHour = stIdx === 0 ? 7 : stIdx === 1 ? 14 : 21;
    for (var i = 1; i <= st.count; i++) {
      var seed = (stIdx + 1) * 1000 + i * 13;
      // Share some serials across stations to demonstrate Multi-Run Matrix & Retest!
      var serialNum = stIdx === 1 && i <= 25 ? "SIEV261531B".concat(String(1000 + i).padStart(4, '0')) : stIdx === 0 ? "SIEV261531B".concat(String(1000 + i).padStart(4, '0')) : "WFR261016C".concat(String(2000 + i).padStart(4, '0'));
      var fullSN = "".concat(st.model, "_").concat(serialNum);
      var minOffset = i * 4;
      var hh = (baseHour + Math.floor(minOffset / 60)) % 24;
      var mm = minOffset % 60;
      var ss = i * 7 % 60;
      var timeStr = "".concat(String(hh).padStart(2, '0'), ":").concat(String(mm).padStart(2, '0'), ":").concat(String(ss).padStart(2, '0'), ":0");
      var rFail = prnd(seed + 3);
      var isFail = rFail < st.baseFailRate;
      var vResp = 1,
        vThd = 1,
        vRbz = 1,
        vPol = 1,
        vImp = 1;
      if (isFail) {
        var errType = i % 5;
        if (errType === 0) {
          vRbz = 0;
        } else if (errType === 1) {
          vResp = 0;
          vThd = 0;
        } else if (errType === 2) {
          vThd = 0;
        } else if (errType === 3) {
          vImp = 0;
        } else {
          vPol = 0;
        }
      }
      var vOverall = vResp && vThd && vRbz && vPol && vImp ? 1 : 0;
      var g = gaussRnd(seed + 9);
      var spl = isFail && !vResp ? 103.10 - Math.abs(g) * 0.6 : 104.82 + g * 0.24;
      var re = isFail && !vImp ? 18.65 + Math.abs(g) * 0.3 : 16.62 + gaussRnd(seed + 21) * 0.36;
      var fs = 110.2 + gaussRnd(seed + 33) * 3.8;
      var qts = 0.685 + gaussRnd(seed + 45) * 0.024;
      var imp = 19.40 + gaussRnd(seed + 57) * 0.42;
      var rmse = Math.abs(1.15 + gaussRnd(seed + 69) * 0.28);
      var grade = vOverall === 1 ? Math.abs(g) < 1.0 ? '1' : '2' : '3';
      var dbPath = "D:\\".concat(st.station, "\\2026\\").concat(st.model, "\\").concat(vOverall ? 'pass' : 'fail', "\\DUT ").concat(fullSN, ".kdbx");
      lines.push(['2026-10-16', timeStr, 'UTC+07:00', fullSN, "OP_".concat(stIdx + 1), dbPath, vOverall, vResp, vThd, vRbz, vPol, vImp, grade, spl.toFixed(3), '103.79', '105.79', 'dB', re.toFixed(3), '14.90', '18.30', 'Ohm', fs.toFixed(2), '93.50', '126.50', 'Hz', qts.toFixed(3), '0.58', '0.80', '', imp.toFixed(2), '17.50', '21.50', 'Ohm', rmse.toFixed(2), '0.00', '2.50', '%'].join('\t'));

      // Add retest record for failed units on station 1
      if (isFail && stIdx === 0 && i % 2 === 0) {
        var rtTime = "".concat(String(hh).padStart(2, '0'), ":").concat(String((mm + 2) % 60).padStart(2, '0'), ":").concat(String((ss + 15) % 60).padStart(2, '0'), ":0");
        lines.push(['2026-10-16', rtTime, 'UTC+07:00', fullSN, "OP_".concat(stIdx + 1), dbPath.replace('\\fail\\', '\\pass\\'), 1, 1, 1, 1, 1, 1, '1', (104.78 + gaussRnd(seed + 99) * 0.18).toFixed(3), '103.79', '105.79', 'dB', (16.58 + gaussRnd(seed + 105) * 0.25).toFixed(3), '14.90', '18.30', 'Ohm', (109.8 + gaussRnd(seed + 111) * 2.5).toFixed(2), '93.50', '126.50', 'Hz', (0.682 + gaussRnd(seed + 117) * 0.018).toFixed(3), '0.58', '0.80', '', (19.35 + gaussRnd(seed + 123) * 0.30).toFixed(2), '17.50', '21.50', 'Ohm', '1.04', '0.00', '2.50', '%'].join('\t'));
      }
    }
    QIT.processSingleLogFile(lines.join('\n'), st.fileName, st.id);
  });
  var setupScr = document.getElementById('setup-screen');
  var mainScr = document.getElementById('main-app-screen');
  if (setupScr) setupScr.classList.add('hidden');
  if (mainScr) mainScr.classList.remove('hidden');
  QIT.applyFileFiltersAndRecalculate();

  // Seed sample Multi-Group Audit list if empty so user can test Multi-Group Audit immediately
  if (typeof QIT.loadDemoMultiGroupAudit === 'function' && (!QIT.auditState.groups || QIT.auditState.groups.length === 0)) {
    QIT.loadDemoMultiGroupAudit(true);
  } else if (typeof QIT.syncAuditWithKlippelLogs === 'function') {
    QIT.syncAuditWithKlippelLogs();
  }
  if (!silent) {
    QIT.showToast(QIT._t(' Đã nạp Bộ Dữ Liệu Mẫu Klippel QC (3 Trạm · 3 Ca · Đầy đủ Cpk & Multi-Group Audit)!'), 'success');
  }
};
})(window.QIT);
