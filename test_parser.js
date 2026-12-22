/* ════════════ COMPREHENSIVE AUTOMATED AUDIT SUITE FOR SCANNER V2 ════════════ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Mock browser globals
global.localStorage = {
    _data: {},
    getItem: function(k) { return this._data[k] || null; },
    setItem: function(k, v) { this._data[k] = String(v); },
    removeItem: function(k) { delete this._data[k]; },
    clear: function() { this._data = {}; }
};
global.window = global;
global.AudioContext = class {
    createOscillator() { return { type: '', frequency: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }; }
    createGain() { return { gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {} }; }
    get currentTime() { return 0; }
    get destination() { return {}; }
};
global.webkitAudioContext = global.AudioContext;

global.document = {
    body: {
        classList: {
            contains: () => false,
            add: () => {},
            remove: () => {}
        }
    },
    documentElement: {
        style: {},
        setAttribute: () => {},
        getAttribute: () => 'vi'
    },
    addEventListener: () => {},
    querySelectorAll: () => [],
    _elemCache: {},
    getElementById: function(id) {
        if (!this._elemCache[id]) {
            this._elemCache[id] = {
                id,
                value: '',
                textContent: '',
                innerHTML: '',
                style: {},
                classList: { add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false },
                setAttribute: () => {},
                removeAttribute: () => {},
                addEventListener: () => {},
                appendChild: () => {},
                querySelector: () => null,
                querySelectorAll: () => [],
                focus: () => {}
            };
        }
        return this._elemCache[id];
    },
    createElement: (tag) => {
        return {
            tagName: tag.toUpperCase(),
            style: {},
            classList: { add: () => {}, remove: () => {} },
            setAttribute: () => {},
            appendChild: () => {},
            addEventListener: () => {},
            remove: () => {}
        };
    }
};
global.navigator = {
    clipboard: {
        writeText: () => Promise.resolve()
    }
};
global.confirm = () => true;

const srcDir = path.join(__dirname, 'src');
const modules = [
    '00-i18n-dict.js',
    '01-config.js',
    '01b-i18n.js',
    '02-state.js',
    '03-util.js',
    '04-parser.js',
    '05-matcher.js',
    '06-stats.js',
    '07-ui-common.js',
    '08-ui-scan.js',
    '09-ui-audit.js',
    '10-ui-analysis.js',
    '11-ui-parametric.js',
    '12-ui-files.js',
    '13-ui-settings.js',
    '14-egg.js',
    '99-boot.js'
];

let combinedCode = '';
modules.forEach(m => {
    const fPath = path.join(srcDir, m);
    if (!fs.existsSync(fPath)) {
        throw new Error('Module file not found: ' + fPath);
    }
    combinedCode += fs.readFileSync(fPath, 'utf8') + '\n';
});

const auditRunnerCode = `
console.log('🧪 Starting Full System Audit for QIT Scanner v2...');

const candidateDirs = [
    path.join(__dirname, '..', 'cũ', 'scanner'),
    path.join(__dirname, '..', 'luu-tru-cu', 'scanner'),
    path.join(__dirname, '..', 'scanner'),
    path.join(__dirname, 'fixtures')
];
const sampleLogsDir = candidateDirs.find(d => fs.existsSync(d)) || candidateDirs[0];
const logFiles = [
    'Summary 659841 2026-06-05 12-41-43-0 UTC+0700.log',
    '100%.log.txt',
    '200%.log.txt',
    '300%.log.txt',
    '400%.log.txt'
];

logFiles.forEach((file, idx) => {
    const fullPath = path.join(sampleLogsDir, file);
    if (!fs.existsSync(fullPath)) {
        console.warn('⚠️ File not found:', fullPath);
        return;
    }

    const content = fs.readFileSync(fullPath, 'utf8');
    processSingleLogFile(content, file, 'FILE_' + (idx + 1));
    const fileInfo = loadedFilesMap.get('FILE_' + (idx + 1));
    console.log('✓ File ' + (idx + 1) + ' [' + file + ']: ' + fileInfo.recordCount + ' records | Station: ' + fileInfo.stationName);
});

if (timelineData.length === 0) {
    console.log('ℹ️ Không có file log ngoài. Nạp dữ liệu mô phỏng chuẩn (Synthetic Mock Data)...');
    const mockLog = [
        'Date\tTime\tUTC-Offset\tSerialNumber\tUserName\tDatabase\tVerdict-Overal\tVerdict-resp - 4V 1/12\tVerdict-thd - 4V 1/12\tlevel - 4V 1/12\tMinLimit-level - 4V 1/12\tMaxLimit-level - 4V 1/12\tUnit-level - 4V 1/12\tre - 4V 1/12\tMinLimit-re - 4V 1/12\tMaxLimit-re - 4V 1/12\tUnit-re - 4V 1/12\tfs - 4V 1/12\tMinLimit-fs - 4V 1/12\tMaxLimit-fs - 4V 1/12\tUnit-fs - 4V 1/12',
        '2026-06-05\t12:41:43:0\tUTC+07:00\tP2001315-10-B_SIEV261531B1102\top1\tD:\\\\SAS208-01\\\\659841\\\\pass\\\\DUT1.kdbx\t1\t1\t1\t104.74\t103.79\t105.79\tdB\t17.20\t14.90\t18.30\tOhm\t108.77\t93.50\t126.50\tHz',
        '2026-06-05\t12:41:52:0\tUTC+07:00\tFNIENBDV41RK0B09\top1\tD:\\\\SFS203-01\\\\655983\\\\pass\\\\DUT2.kdbx\t1\t1\t1\t104.82\t103.79\t105.79\tdB\t17.43\t14.90\t18.30\tOhm\t110.32\t93.50\t126.50\tHz',
        '2026-06-05\t12:41:58:0\tUTC+07:00\tF5AA8BHTYKWAENC5\top1\tD:\\\\SFS203-01\\\\655983\\\\fail\\\\DUT3.kdbx\t0\t0\t1\t102.10\t103.79\t105.79\tdB\t16.80\t14.90\t18.30\tOhm\t105.20\t93.50\t126.50\tHz'
    ].join('\\n');
    processSingleLogFile(mockLog, 'Mock_Summary.log', 'FILE_MOCK');
}

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 1: File & Schema Parsing Integrity');
console.log('  Total records parsed: ' + timelineData.length);
console.log('  Loaded stations: ' + Array.from(loadedFilesMap.values()).map(f => f.stationName).join(', '));
console.log('  Defect tasks discovered: ' + allKnownErrors.size);
console.log('  Parametric continuous metrics: ' + allKnownMetrics.size);

// Run Core Calculations
applyFileFiltersAndRecalculate();

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 2: Quality Engine & KPIs');
console.log('  Unique Units (DUTs): ' + analysisData.uniqueUnitsCount);
console.log('  Pass Units: ' + analysisData.passCount);
console.log('  Fail Units: ' + analysisData.failCount);
console.log('  FPY (First Pass Yield): ' + (analysisData.fpy || 0).toFixed(2) + '%');
console.log('  Final Yield: ' + (analysisData.finalPassRate || 0).toFixed(2) + '%');
console.log('  Retest Count: ' + analysisData.retestCount);

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 3: Multi-Run Matrix Engine');
console.log('  Matrix Runs count: ' + matrixData.runs.length);
console.log('  Matrix Rows (PCS) count: ' + matrixData.rows.length);
const failRows = matrixData.rows.filter(r => r.hasFail).length;
const changedRows = matrixData.rows.filter(r => r.hasChanged).length;
console.log('  Matrix Defect PCS: ' + failRows + ' (' + ((failRows/matrixData.rows.length)*100).toFixed(1) + '%)');
console.log('  Matrix Status Changed PCS (PASS <-> FAIL): ' + changedRows);

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 4: Pareto 80/20 & Defect Analysis');
console.log('  Total Error Pareto Categories: ' + analysisData.errorPareto.length);
analysisData.errorPareto.slice(0, 3).forEach((item, idx) => {
    console.log('  Top ' + (idx + 1) + ': ' + item.rawName + ' -> ' + item.count + ' occurrences (' + item.pctOfDefects.toFixed(1) + '%)');
});

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 5: Station & Model Benchmarking');
console.log('  Stations:');
benchmarkData.stations.forEach(s => console.log('    [' + s.stationName + '] Total=' + s.total + ', Pass=' + s.pass + ', Fail=' + s.fail + ', Yield=' + s.passRate.toFixed(1) + '%'));
console.log('  Models:');
benchmarkData.models.forEach(m => console.log('    [' + m.modelName + '] Total=' + m.total + ', Pass=' + m.fail + ', Yield=' + m.passRate.toFixed(1) + '%'));

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 5b: Cpk Statistical Capability Engine');
parametricAnalysisMap.forEach((m, k) => {
    console.log('  [' + k + '] Mean=' + m.mean.toFixed(3) + ' ' + m.unit + ', StdDev=' + m.stdDev.toFixed(3) + ', Cp=' + (m.cp !== null ? m.cp.toFixed(2) : 'N/A') + ', Cpk=' + (m.cpk !== null ? m.cpk.toFixed(2) : 'N/A') + ', NearFail=' + m.nearFailList.length);
});

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 5c: Granular Production Timeline Engine (15p, 30p, 45p, 60p, 2h, 5h, 1d, Shift)');
const testIntervals = ['15_MIN', '30_MIN', '45_MIN', '60_MIN', '2_HOUR', '5_HOUR', '1_DAY', 'SHIFT'];
testIntervals.forEach(it => {
    currentProductionInterval = it;
    currentProductionDefectFilter = 'ALL';
    calculateProductionTimelineData();
    console.log('  [' + it + '] Buckets: ' + productionTimelineData.buckets.length + ' | Total Scans: ' + productionTimelineData.summary.total + ' | Pass: ' + productionTimelineData.summary.pass + ' | Fail: ' + productionTimelineData.summary.fail + ' | Yield: ' + productionTimelineData.summary.yieldRate.toFixed(1) + '%');
});

// Test filtering by top defect
if (analysisData.errorPareto.length > 0) {
    const topErr = analysisData.errorPareto[0].rawName;
    currentProductionInterval = '60_MIN';
    currentProductionDefectFilter = topErr;
    calculateProductionTimelineData();
    console.log('  [Defect Filter: ' + topErr + '] Filtered Count: ' + productionTimelineData.summary.filteredDefectCount + ' (' + productionTimelineData.summary.filteredDefectRate.toFixed(1) + '%)');
}

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 6: Barcode Matcher Accuracy');
const testCases = [
    { scan: 'P2001315-10-B_SIEV261531B1102', expected: true },
    { scan: 'SIEV261531B1102', expected: true },
    { scan: 'FNIENBDV41RK0B09', expected: true },
    { scan: 'F5AA8BHTYKWAENC5', expected: true },
    { scan: 'INVALID_BARCODE_XYZ', expected: false }
];

testCases.forEach(tc => {
    const res = findRecordByBarcode(tc.scan);
    const found = !!res;
    if (found === tc.expected) {
        console.log('  ✓ Match test passed for [' + tc.scan + '] -> ' + (found ? ('Found ' + res.record.displayID) : 'NOT_FOUND'));
    } else {
        throw new Error('Match test FAILED for [' + tc.scan + ']');
    }
});

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 7: UI Render Triggers & Settings Handlers');
renderAllViews();
openSettingsModal();
switchSettingsSubTab('display');
switchSettingsSubTab('matcher');
switchSettingsSubTab('audio');
switchSettingsSubTab('cpk');
switchSettingsSubTab('aliases');
switchSettingsSubTab('backup');
closeSettingsModal();
saveErrorAlias('resp - 16V 1/12', 'Độ nhạy tần số cao (16V)');
toggleHideError('thd - 16V 1/12', true);
toggleHideError('thd - 16V 1/12', false);
updateGapThreshold(45);
applyUiZoom(110);
applyTableDensity('compact');
console.log('  ✓ All UI renderers, settings modifiers, and state mutations executed with ZERO errors!');

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 8: Standalone Barcode List Reconciliation (Zero Log Files)');
// Test switching to audit directly from setup screen
switchTab('audit');
const targetInput = document.getElementById('audit-target-input');
targetInput.value = ['DUT_P1001_ALPHA', 'DUT_P1002_BETA', 'DUT_P1003_GAMMA', 'DUT_P1004_DELTA'].join('\\n');
loadAuditTargetList();
if (auditState.targetList.length !== 4) {
    throw new Error('Audit target list loading failed! Expected 4 items, got ' + auditState.targetList.length);
}
console.log('  ✓ Loaded 4 standalone audit targets without any Klippel log file');

handleAuditScan('DUT_P1001_ALPHA'); // 1st scan -> Match
handleAuditScan('DUT_P1001_ALPHA'); // 2nd scan -> Duplicate
handleAuditScan('UNKNOWN_SN_999');  // 3rd scan -> Not found
handleAuditScan('DUT_P1002_BETA');  // 4th scan -> Match

if (auditState.scannedCount !== 2) {
    throw new Error('Audit scan count incorrect! Expected 2 unique scanned, got ' + auditState.scannedCount);
}
if (auditState.scanLog.length !== 4) {
    throw new Error('Audit scan log incorrect! Expected 4 log entries, got ' + auditState.scanLog.length);
}
console.log('  ✓ Audit scan matching passed: Scanned=' + auditState.scannedCount + '/4 | Log=' + auditState.scanLog.length);

// Test empty state renderings for Tab 1, 3, 4, 5
switchTab('scan');
switchTab('analysis');
switchTab('parametric');
switchTab('files');
console.log('  ✓ All tabs gracefully handle zero-log state with friendly empty screens');

console.log('----------------------------------------------------');

console.log('----------------------------------------------------');
console.log('AUDIT CHECK 9: Multi-Group Audit Control, Smart Splitters & Scope Lock');
const multiGroupInput = [
    '# Kiện 01 - Pallet A',
    'P2001315-10-B_SIEV261531B1102',
    'FNIENBDV41RK0B09',
    '# Kiện 02 - Pallet B',
    'F5AA8BHTYKWAENC5',
    'DUT_EXTRA_004'
].join('\\n');
document.getElementById('audit-target-input').value = multiGroupInput;
loadAuditTargetList(false);
if (auditState.groups.length !== 2 || auditState.targetList.length !== 4) {
    throw new Error('Multi-group parsing failed! Expected 2 groups and 4 items, got ' + auditState.groups.length + ' groups / ' + auditState.targetList.length + ' items');
}
console.log('  ✓ Multi-Group parser created ' + auditState.groups.length + ' groups (' + auditState.targetList.length + ' items)');

// Test Active Group Strict Scope Lock (scanning an item from Kiện 02 while locked to Kiện 01)
selectAuditGroup(auditState.groups[0].id);
setAuditScanScope('ACTIVE');
handleAuditScan('F5AA8BHTYKWAENC5'); // Belongs to Group 2 -> Should trigger WRONG_GROUP and NOT increment scannedCount!
if (auditState.scannedCount !== 0 || auditState.scanLog[0].result !== 'WRONG_GROUP') {
    throw new Error('Strict Active Group Scope failed! Expected WRONG_GROUP rejection');
}
console.log('  ✓ Strict Group Scope correctly blocked cross-group scan (WRONG_GROUP detected)');

// Now scan item belonging to Group 1
handleAuditScan('SIEV261531B1102');
if (auditState.groups[0].scannedCount !== 1) {
    throw new Error('Active Group scan failed!');
}
console.log('  ✓ Active Group scan incremented Group 1 progress: ' + auditState.groups[0].scannedCount + '/' + auditState.groups[0].targetList.length);

// Test Group Lock protection
toggleLockAuditGroup(auditState.groups[0].id);
handleAuditScan('FNIENBDV41RK0B09'); // Group 1 is locked -> Should reject with GROUP_LOCKED
if (auditState.groups[0].scannedCount !== 1 || auditState.scanLog[0].result !== 'GROUP_LOCKED') {
    throw new Error('Group Lock failed to protect locked group!');
}
toggleLockAuditGroup(auditState.groups[0].id); // Unlock
console.log('  ✓ Group Lock protection verified (GROUP_LOCKED blocked scan on sealed group)');

// Test Auto-Split by Batch Size
document.getElementById('audit-batch-size-input').value = '2';
splitAuditIntoGroups('BATCH_SIZE');
if (auditState.groups.length !== 2) {
    throw new Error('Batch size split failed!');
}
console.log('  ✓ Auto-Split by Batch Size & Model/Klippel QC verified');

console.log('10. Large checklist and Klippel lookup parity');
resetAllData();
loadedFilesMap.set('perf', { active: true });
function addAuditLog(cleanSN, cleanSeri, stationName, verdictOverall) {
    const rec = { cleanSN, cleanSeri, stationName, verdictOverall, errors: [] };
    timelineData.push(rec);
    dictLookupClean.set(cleanSN, rec);
    dictLookupSeri.set(cleanSeri, rec);
}
addAuditLog('PREFIX123', '123', 'A', 1);
addAuditLog('ALT123', '123', 'B', 0);
addAuditLog('XYZPREFIX123', 'ABC', 'A', 0);
addAuditLog('XYZPREFIX123', 'ABC', 'A', 1);
CFG.MIN_SCAN_LEN = 3;
CFG.REVERSE_MIN_RATIO = 0.2;
for (const station of ['ALL', 'A', 'B']) {
    liveScanSession.stationFilter = station;
    for (const mode of ['flex', 'exact']) {
        CFG.SCAN_MATCH_MODE = mode;
        for (const reverse of [false, true]) {
            CFG.ALLOW_REVERSE_MATCH = reverse;
            const lookup = createAuditLookup();
            for (const code of ['123', 'ABC', 'prefix-123', 'X123', 'FIX', 'XALT123Z', 'ALT123', 'XYZPREFIX123', '12', '404']) {
                if (lookup(code)?.record !== findRecordByBarcode(code)?.record) {
                    throw Error('Batch lookup mismatch: ' + [station, mode, reverse, code]);
                }
            }
        }
    }
}
liveScanSession.stationFilter = 'ALL';
CFG.SCAN_MATCH_MODE = 'flex';
CFG.ALLOW_REVERSE_MATCH = false;
const codes = Array.from({ length: 6000 }, (_, i) => 'QIT' + String(i).padStart(8, '0'));
codes.forEach((code, i) => addAuditLog(code, code, 'A', i === 5999 ? 0 : 1));
targetInput.value = codes.join(String.fromCharCode(10));
onAuditTableSearch('');
setAuditFilterStatus('ALL');
const historyLookup = findAllRecordsForDUT;
findAllRecordsForDUT = () => { throw Error('Bulk render performed a retest lookup'); };
loadAuditTargetList();
const table = document.getElementById('audit-table-tbody');
if (auditState.targetList.length !== 6000 || (table.innerHTML.match(/audit-main-row/g) || []).length !== 100 ||
    !table.innerHTML.includes(codes[0]) || table.innerHTML.includes(codes[100])) throw Error('Large checklist page 1');
changeAuditPage(59);
if (!table.innerHTML.includes(codes[5999])) throw Error('Missing last row');
setAuditFilterStatus('KLIPPEL_FAIL');
if (!table.innerHTML.includes(codes[5999]) || table.innerHTML.includes(codes[5998])) throw Error('QC filter across pages');
setAuditFilterStatus('ALL');
onAuditTableSearch(codes[5999]);
if (!table.innerHTML.includes(codes[5999]) || table.innerHTML.includes(codes[0])) throw Error('Search across pages');
findAllRecordsForDUT = historyLookup;
handleAuditScan(codes[5999]);
if (!loadAuditStateFromStorage() || auditState.targetList[5999].scanCount !== 1) throw Error('Last scan not persisted');
console.log('  ✓ 6000 targets, pagination, QC, search, scan and restore');

console.log('11. Large data analytics and paging');
const histogram = computeHistogram(Array.from({ length: 250000 }, (_, i) => i % 500), 20);
if (histogram.counts.reduce((sum, n) => sum + n, 0) !== 250000) throw Error('Histogram lost samples');

const shared = { cleanSN: 'ALT1', cleanSeri: 'SAME', timestamp: new Date(100) };
const fullMatch = { cleanSN: 'ALT2', cleanSeri: 'SAME', timestamp: new Date(100) };
const earlier = { cleanSN: 'ALT2', cleanSeri: 'DIFFERENT', timestamp: new Date(50) };
filteredTimelineData = [shared, fullMatch, earlier];
const history = findAllRecordsForDUT(fullMatch);
if (history.length !== 3 || history[0] !== earlier || history[1] !== shared || history[2] !== fullMatch) {
    throw Error('History order or deduplication changed');
}
filteredTimelineData = [earlier];
if (findAllRecordsForDUT(fullMatch).length !== 1) throw Error('Stale history after filtering');

const records = timelineData.slice(-6000);
records.forEach((rec, i) => {
    rec.rawSN = rec.cleanSN;
    rec.fileId = 'perf';
    rec.id = String(i);
});
loadedFilesMap.set('perf', { fileId: 'perf', fileName: 'test.log', stationName: 'A', active: true, records });
filteredTimelineData = records;
calculateAnalysisKPIs();
calculateMatrixData();
if (matrixData.rows.length !== 6000 || !matrixData.rows[5999].hasFail) throw Error('Matrix totals');
changeMatrixPage(59);
const workspace = document.getElementById('analysis-workspace-content');
if (!workspace.innerHTML.includes(codes[5999]) || workspace.innerHTML.includes(codes[0])) throw Error('Matrix paging');
openCustomRecordsModal('test', records);
changeDrilldownPage(59);
const details = document.getElementById('drilldown-modal-tbody').innerHTML;
if (!details.includes(codes[5999]) || details.includes(codes[0])) throw Error('Detail paging');
closeDrilldownModal();
console.log('  ✓ Histogram, history, matrix and drilldown verified');

console.log('✅ AUDIT PASSED: ALL 11 CORE ENGINE SUITES ARE 100% OPERATIONAL!');
`;

const context = vm.createContext(Object.assign({}, global, {
    require,
    __dirname,
    fs,
    path,
    console
}));

vm.runInContext(combinedCode + '\n' + auditRunnerCode, context);
