/* Declarative actions. Values arrive through HTML attributes, never executable strings. */
(function (QIT) {
  'use strict';

  QIT.actions = {
    watchChoose: function () { QIT.watch.choose(); },
    watchRefresh: function () { QIT.watch.refresh(); },
    watchStop: function () { QIT.watch.stop(); },
    watchFilter: function (el) { QIT.watch.setSummaryOnly(el.checked); },
    workspaceOpen: function () { document.getElementById("workspace-file-input").click(); },
    workspaceSave: function () { QIT.workspace.saveFile(); },
    a0: function a0(el, event, arg) {
      QIT.switchTab('scan');
    },
    a1: function a1(el, event, arg) {
      QIT.switchTab('audit');
    },
    a2: function a2(el, event, arg) {
      QIT.switchTab('analysis');
    },
    a3: function a3(el, event, arg) {
      QIT.switchTab('parametric');
    },
    a4: function a4(el, event, arg) {
      QIT.switchTab('files');
    },
    a5: function a5(el, event, arg) {
      QIT.i18n.setLang(el.value);
    },
    a6: function a6(el, event, arg) {
      QIT.toggleAudioMute();
    },
    a7: function a7(el, event, arg) {
      QIT.toggleTheme();
    },
    a8: function a8(el, event, arg) {
      QIT.openSettingsModal();
    },
    a9: function a9(el, event, arg) {
      QIT.loadBuiltInDemoKlippelLogs();
    },
    a10: function a10(el, event, arg) {
      QIT.exportFullExcelReport();
    },
    a11: function a11(el, event, arg) {
      QIT.resetApp();
    },
    a12: function a12(el, event, arg) {
      event.stopPropagation();
      QIT.startFastDirectoryScan();
    },
    a13: function a13(el, event, arg) {
      event.stopPropagation();
      document.getElementById('file-input').click();
    },
    a14: function a14(el, event, arg) {
      event.stopPropagation();
      QIT.loadBuiltInDemoKlippelLogs();
    },
    a15: function a15(el, event, arg) {
      event.stopPropagation();
      QIT.switchTab('audit');
    },
    a16: function a16(el, event, arg) {
      event.stopPropagation();
      QIT.switchTab('scan');
    },
    a17: function a17(el, event, arg) {
      event.stopPropagation();
    },
    a18: function a18(el, event, arg) {
      QIT.CFG.AUTO_FILTER_SUMMARY_ONLY = el.checked;
    },
    a19: function a19(el, event, arg) {
      QIT.processFiles();
    },
    a20: function a20(el, event, arg) {
      document.getElementById('file-input').click();
    },
    a21: function a21(el, event, arg) {
      QIT.setLiveScanStationFilter(el.value);
    },
    a22: function a22(el, event, arg) {
      QIT.setLiveScanMatchMode(el.value);
    },
    a23: function a23(el, event, arg) {
      QIT.toggleScanClearBtn(el.value);
    },
    a24: function a24(el, event, arg) {
      QIT.clearScanInput();
    },
    a25: function a25(el, event, arg) {
      QIT.onScanManualSubmit();
    },
    a26: function a26(el, event, arg) {
      QIT.triggerQuickSampleScan('PASS');
    },
    a27: function a27(el, event, arg) {
      QIT.triggerQuickSampleScan('FAIL');
    },
    a28: function a28(el, event, arg) {
      QIT.triggerQuickSampleScan('PURE_SERIAL');
    },
    a29: function a29(el, event, arg) {
      QIT.setScanHistoryFilter(el.value);
    },
    a30: function a30(el, event, arg) {
      QIT.onScanHistorySearch(el.value);
    },
    a31: function a31(el, event, arg) {
      QIT.exportScanHistoryExcel();
    },
    a32: function a32(el, event, arg) {
      QIT.clearScanHistoryData();
    },
    a33: function a33(el, event, arg) {
      QIT.resetLiveScanSessionStats();
    },
    a34: function a34(el, event, arg) {
      QIT.onAuditManualSubmit();
    },
    a35: function a35(el, event, arg) {
      QIT.toggleAuditCameraDock();
    },
    a36: function a36(el, event, arg) {
      QIT.toggleAuditScanScope();
    },
    a37: function a37(el, event, arg) {
      QIT.toggleAuditEngineeringDrawer();
    },
    a38: function a38(el, event, arg) {
      QIT.setCameraZoom(1.0);
    },
    a39: function a39(el, event, arg) {
      QIT.setCameraZoom(2.0);
    },
    a40: function a40(el, event, arg) {
      QIT.setCameraZoom(3.0);
    },
    a41: function a41(el, event, arg) {
      QIT.toggleCameraTorch();
    },
    a42: function a42(el, event, arg) {
      QIT.toggleCameraInvert();
    },
    a43: function a43(el, event, arg) {
      QIT.stopAuditCamera();
    },
    a44: function a44(el, event, arg) {
      QIT.setAuditFilterStatus(el.value);
    },
    a45: function a45(el, event, arg) {
      QIT.onAuditTableSearch(el.value);
    },
    a46: function a46(el, event, arg) {
      document.getElementById('audit-file-input').click();
    },
    a47: function a47(el, event, arg) {
      QIT.handleAuditFileUpload(el);
    },
    a48: function a48(el, event, arg) {
      QIT.loadAuditTargetList(false);
    },
    a49: function a49(el, event, arg) {
      QIT.loadAuditTargetList(true);
    },
    a50: function a50(el, event, arg) {
      QIT.loadDemoMultiGroupAudit();
    },
    a51: function a51(el, event, arg) {
      QIT.resetAuditList();
    },
    a52: function a52(el, event, arg) {
      QIT.splitAuditIntoGroups('BATCH_SIZE');
    },
    a53: function a53(el, event, arg) {
      QIT.splitAuditIntoGroups('MODEL_PREFIX');
    },
    a54: function a54(el, event, arg) {
      QIT.splitAuditIntoGroups('KLIPPEL_STATUS');
    },
    a55: function a55(el, event, arg) {
      QIT.copyMissingAuditTargets();
    },
    a56: function a56(el, event, arg) {
      QIT.exportAuditHTML();
    },
    a57: function a57(el, event, arg) {
      QIT.exportAuditReport();
    },
    a58: function a58(el, event, arg) {
      QIT.onParametricMetricChange(el.value);
    },
    a59: function a59(el, event, arg) {
      QIT.exportCpkHTML();
    },
    a60: function a60(el, event, arg) {
      QIT.exportCpkExcel();
    },
    a61: function a61(el, event, arg) {
      QIT.closeSettingsModal();
    },
    a62: function a62(el, event, arg) {
      QIT.switchSettingsSubTab('display');
    },
    a63: function a63(el, event, arg) {
      QIT.switchSettingsSubTab('shifts');
    },
    a64: function a64(el, event, arg) {
      QIT.switchSettingsSubTab('matcher');
    },
    a65: function a65(el, event, arg) {
      QIT.switchSettingsSubTab('audio');
    },
    a66: function a66(el, event, arg) {
      QIT.switchSettingsSubTab('cpk');
    },
    a67: function a67(el, event, arg) {
      QIT.switchSettingsSubTab('aliases');
    },
    a68: function a68(el, event, arg) {
      QIT.switchSettingsSubTab('backup');
    },
    a69: function a69(el, event, arg) {
      QIT.closeDrilldownModal();
    },
    a70: function a70(el, event, arg) {
      QIT.copyAllDefectSNs();
    },
    a71: function a71(el, event, arg) {
      QIT.closeRobotLifetimeModal();
    },
    a72: function a72(el, event, arg) {
      QIT.closeAppDialog();
    },
    a73: function a73(el, event, arg) {
      QIT.confirmAppDialog();
    },
    a74: function a74(el, event, arg) {
      QIT.copyTextSafe(arg(0), arg(1));
    },
    a75: function a75(el, event, arg) {
      QIT.inspectRecordInModal(arg(0));
    },
    a76: function a76(el, event, arg) {
      QIT.selectScanHistoryItem(Number(arg(0)));
    },
    a77: function a77(el, event, arg) {
      QIT.selectAuditGroup('ALL');
    },
    a78: function a78(el, event, arg) {
      QIT.selectAuditGroup(arg(0));
    },
    a79: function a79(el, event, arg) {
      event.stopPropagation();
    },
    a80: function a80(el, event, arg) {
      QIT.toggleLockAuditGroup(arg(0), event);
    },
    a81: function a81(el, event, arg) {
      QIT.renameAuditGroup(arg(0), event);
    },
    a82: function a82(el, event, arg) {
      QIT.exportAuditReport(arg(0));
    },
    a83: function a83(el, event, arg) {
      QIT.resetSingleAuditGroup(arg(0), event);
    },
    a84: function a84(el, event, arg) {
      QIT.deleteSingleAuditGroup(arg(0), event);
    },
    a85: function a85(el, event, arg) {
      event.stopPropagation();
      QIT.inspectRecordInModal(arg(0));
    },
    a86: function a86(el, event, arg) {
      QIT.toggleAuditRowAccordion(Number(arg(0)));
    },
    a87: function a87(el, event, arg) {
      event.stopPropagation();
      QIT.selectAuditGroup(arg(0));
    },
    a88: function a88(el, event, arg) {
      event.stopPropagation();
      QIT.toggleManualAuditItemScan(arg(0), Number(arg(1)));
    },
    a89: function a89(el, event, arg) {
      applyFilters();
    },
    a90: function a90(el, event, arg) {
      applyFilters();
    },
    a91: function a91(el, event, arg) {
      QIT.switchAnalysisWorkspace('pareto');
    },
    a92: function a92(el, event, arg) {
      QIT.switchAnalysisWorkspace('matrix');
    },
    a93: function a93(el, event, arg) {
      QIT.switchAnalysisWorkspace('timeline');
    },
    a94: function a94(el, event, arg) {
      QIT.startFastDirectoryScan();
    },
    a95: function a95(el, event, arg) {
      QIT.exportKPIStandaloneHTML();
    },
    a96: function a96(el, event, arg) {
      QIT.exportParetoExcel();
    },
    a97: function a97(el, event, arg) {
      QIT.openDrilldownModal(arg(0));
    },
    a98: function a98(el, event, arg) {
      QIT.openDrilldownModal('ALL_FAIL');
    },
    a99: function a99(el, event, arg) {
      QIT.removeFlagZone(Number(arg(0)));
    },
    a100: function a100(el, event, arg) {
      QIT.openMatrixDetailModal(arg(0), arg(1));
    },
    a101: function a101(el, event, arg) {
      QIT.onMatrixEvalModeChange(el.value);
    },
    a102: function a102(el, event, arg) {
      QIT.onMatrixFilterChange(el.value);
    },
    a103: function a103(el, event, arg) {
      QIT.onMatrixSearchInput(el.value);
    },
    a104: function a104(el, event, arg) {
      QIT.exportMatrixStandaloneHTML();
    },
    a105: function a105(el, event, arg) {
      QIT.exportMatrixExcel();
    },
    a106: function a106(el, event, arg) {
      QIT.setProductionTimelineInterval(arg(0));
    },
    a107: function a107(el, event, arg) {
      QIT.exportProductionTimelineExcel();
    },
    a108: function a108(el, event, arg) {
      QIT.openShiftSettingsModal();
    },
    a109: function a109(el, event, arg) {
      QIT.setProductionTimelineDefectFilter(el.value);
    },
    a110: function a110(el, event, arg) {
      QIT.setProductionTimelineDefectFilter('ALL');
    },
    a111: function a111(el, event, arg) {
      QIT.promptAddNewFlagZone();
    },
    a112: function a112(el, event, arg) {
      QIT.filterTimelineBySpecificError(arg(0));
    },
    a113: function a113(el, event, arg) {
      QIT.openBucketDrilldown(arg(0));
    },
    a114: function a114(el, event, arg) {
      QIT.copySingleSN(arg(0));
    },
    a115: function a115(el, event, arg) {
      QIT.openCustomRecordsModal(Number(arg(0)));
    },
    a116: function a116(el, event, arg) {
      QIT.openMatrixDetailModal(arg(0), arg(1), true);
    },
    a117: function a117(el, event, arg) {
      QIT.openMatrixDetailModal(arg(0), arg(1), false);
    },
    a118: function a118(el, event, arg) {
      toggleReportTheme();
    },
    a119: function a119(el, event, arg) {
      QIT.onParametricMetricChange(arg(0));
    },
    a120: function a120(el, event, arg) {
      QIT.setParametricFilterMode('PASS_ONLY');
    },
    a121: function a121(el, event, arg) {
      QIT.setParametricFilterMode('ALL');
    },
    a122: function a122(el, event, arg) {
      QIT.setParametricFilterMode('TRIMMED_3SIGMA');
    },
    a123: function a123(el, event, arg) {
      QIT.copyNearFailSerials();
    },
    a124: function a124(el, event, arg) {
      QIT.setAllFilesActive(true);
    },
    a125: function a125(el, event, arg) {
      QIT.setAllFilesActive(false);
    },
    a126: function a126(el, event, arg) {
      QIT.toggleFileActive(arg(0));
    },
    a127: function a127(el, event, arg) {
      QIT.filterSoloFile(arg(0));
    },
    a128: function a128(el, event, arg) {
      QIT.filterSoloFile('ALL');
    },
    a129: function a129(el, event, arg) {
      QIT.removeLoadedFile(arg(0));
    },
    a130: function a130(el, event, arg) {
      QIT.setTheme('dark');
      QIT.renderSettingsModalContent();
    },
    a131: function a131(el, event, arg) {
      QIT.setTheme('light');
      QIT.renderSettingsModalContent();
    },
    a132: function a132(el, event, arg) {
      QIT.onZoomSliderChange(el.value);
    },
    a133: function a133(el, event, arg) {
      QIT.applyTableDensity(el.value);
    },
    a134: function a134(el, event, arg) {
      QIT.onShiftModeChange(el.value);
    },
    a135: function a135(el, event, arg) {
      QIT.updateCfgStr('SHIFT_1_NAME', el.value);
    },
    a136: function a136(el, event, arg) {
      QIT.updateShiftHours('SHIFT_1_START', el.value);
    },
    a137: function a137(el, event, arg) {
      QIT.updateShiftHours('SHIFT_1_END', el.value);
    },
    a138: function a138(el, event, arg) {
      QIT.updateCfgStr('SHIFT_2_NAME', el.value);
    },
    a139: function a139(el, event, arg) {
      QIT.updateShiftHours('SHIFT_2_START', el.value);
    },
    a140: function a140(el, event, arg) {
      QIT.updateShiftHours('SHIFT_2_END', el.value);
    },
    a141: function a141(el, event, arg) {
      QIT.updateCfgStr('SHIFT_3_NAME', el.value);
    },
    a142: function a142(el, event, arg) {
      QIT.updateShiftHours('SHIFT_3_START', el.value);
    },
    a143: function a143(el, event, arg) {
      QIT.updateShiftHours('SHIFT_3_END', el.value);
    },
    a144: function a144(el, event, arg) {
      QIT.updateCfgNum('MIN_SCAN_LEN', el.value);
    },
    a145: function a145(el, event, arg) {
      QIT.setAuditScanScope(el.value);
    },
    a146: function a146(el, event, arg) {
      QIT.auditState.warnOnKlippelFail = el.checked;
      QIT.updateCfgBool('AUDIT_WARN_KLIPPEL_FAIL', el.checked);
    },
    a147: function a147(el, event, arg) {
      QIT.updateCfgBool('TRIM_SCAN_WHITESPACE', el.checked);
    },
    a148: function a148(el, event, arg) {
      QIT.updateCfgBool('ALLOW_REVERSE_MATCH', el.checked);
    },
    a149: function a149(el, event, arg) {
      QIT.updateCfgStr('AUTO_TRIM_PREFIX', el.value);
    },
    a150: function a150(el, event, arg) {
      QIT.updateCfgStr('AUTO_TRIM_SUFFIX', el.value);
    },
    a151: function a151(el, event, arg) {
      QIT.onVolumeSliderInput(el.value);
    },
    a152: function a152(el, event, arg) {
      QIT.updateCfgBool('VOICE_ALERTS_ENABLED', el.checked);
    },
    a153: function a153(el, event, arg) {
      QIT.playScanSound('PASS');
    },
    a154: function a154(el, event, arg) {
      QIT.playScanSound('FAIL');
    },
    a155: function a155(el, event, arg) {
      QIT.playScanSound('NOT_FOUND');
    },
    a156: function a156(el, event, arg) {
      QIT.playScanSound('DUPLICATE');
    },
    a157: function a157(el, event, arg) {
      QIT.setParametricFilterMode(el.value);
    },
    a158: function a158(el, event, arg) {
      QIT.updateGapThreshold(el.value);
    },
    a159: function a159(el, event, arg) {
      QIT.updateCfgNum('CPK_CAPABLE', el.value);
    },
    a160: function a160(el, event, arg) {
      QIT.updateCfgNum('CPK_EXCELLENT', el.value);
    },
    a161: function a161(el, event, arg) {
      QIT.updateCfgNum('NEAR_FAIL_MARGIN_PCT', el.value);
    },
    a162: function a162(el, event, arg) {
      QIT.toggleComboMode(el.checked);
    },
    a163: function a163(el, event, arg) {
      QIT.updateCfgBool('AUTO_FILTER_SUMMARY_ONLY', el.checked);
    },
    a164: function a164(el, event, arg) {
      QIT.exportAliasesJSON();
    },
    a165: function a165(el, event, arg) {
      document.getElementById('import-alias-file').click();
    },
    a166: function a166(el, event, arg) {
      QIT.importAliasesJSON(event);
    },
    a167: function a167(el, event, arg) {
      QIT.resetAllAliases();
    },
    a168: function a168(el, event, arg) {
      QIT.onAliasSearchInput(el.value);
    },
    a169: function a169(el, event, arg) {
      QIT.exportFullConfigJSON();
    },
    a170: function a170(el, event, arg) {
      document.getElementById('import-config-file').click();
    },
    a171: function a171(el, event, arg) {
      QIT.importFullConfigJSON(event);
    },
    a172: function a172(el, event, arg) {
      QIT.factoryResetApp();
    },
    a173: function a173(el, event, arg) {
      QIT.saveErrorAlias(arg(0), el.value);
    },
    a174: function a174(el, event, arg) {
      QIT.toggleHideError(arg(0), el.checked);
    },
    a175: function a175(el, event, arg) {
      QIT.abortFastScan(true);
    },
    a176: function a176(el, event, arg) {
      QIT.finishFastScanImmediately();
    },
    a177: function a177(el, event, arg) {
      QIT.closeNetworkShareGuideModal();
    },
    a178: function a178(el, event, arg) {
      QIT.copyPowerShellCommand();
    }
  };
})(window.QIT);
