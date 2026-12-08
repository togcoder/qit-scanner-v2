(async function () {
    try {
        function assert(value, message) { if (!value) throw new Error(message); }
        for (let i=0;i<100 && (!window.QIT || !QIT.watch);i++) await new Promise(r=>setTimeout(r,100));
        let notifications=0;
        QIT.bus.on('watch:native-change',()=>notifications++);
        assert(QIT.host.available(), 'qitHost missing');
        assert(await QIT.host.call('Version')==='3.0.0', 'Native bridge version');
        let denied=false;
        try { await QIT.host.call('ReadWatchFile',['../../startup-error.log',0]); } catch(e) { denied=true; }
        assert(denied,'Native read escaped folder');
        const initial=JSON.parse(await QIT.host.call('ListWatchFiles'));
        assert(initial.length===1 && initial[0].name==='Summary.log','Native folder listing');
        await QIT.watch.start(QIT.host.watchProvider('Native smoke logs'));
        assert(QIT.timelineData.length===1,'Native initial import');
        for(let i=0;i<150 && QIT.timelineData.length<2;i++) await new Promise(r=>setTimeout(r,100));
        assert(QIT.timelineData.length===2 && notifications>0,'FileSystemWatcher append event/import');
        assert(QIT.findRecordByBarcode('NATIVE002').record.verdictOverall===0,'Appended native matcher verdict');
        const serials=QIT.timelineData.map(r=>r.cleanSN);
        const workspace=QIT.workspace.encode(QIT.workspace.snapshot());
        QIT.workspace.restore(workspace);
        assert(QIT.timelineData.length===2,'Workspace roundtrip');
        for(const tab of ['scan','audit','analysis','parametric','files']) QIT.switchTab(tab);
        assert(document.querySelector('.foster-logo-svg').getBoundingClientRect().width>0,'Foster logo missing');
        chrome.webview.postMessage({type:'smoke:result',ok:true,webview:true,version:QIT.version,records:serials.length,watchNotifications:notifications,nativeScope:true,workspace:true,tabs:5});
    } catch(error) { chrome.webview.postMessage({type:'smoke:result',ok:false,error:error.stack||error.message}); }
})();
