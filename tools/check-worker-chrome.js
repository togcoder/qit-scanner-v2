const assert = require('assert/strict');
const { withChrome, fileUrl } = require('./chrome');
withChrome(async browser => {
    for (const file of ['index.html', 'scanner-v2-standalone.html']) {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', e=>errors.push(e.message));
        page.on('console', msg=>{if(msg.type()==='error')errors.push(msg.text());});
        await page.goto(fileUrl(file));
        const outcome = await page.evaluate(async () => {
            const header = 'Date\tTime\tSerialNumber\tDatabase\tVerdict-Overal\tVerdict-resp\tlevel - 4V\tMinLimit-level - 4V\tMaxLimit-level - 4V';
            const rows = Array.from({length:50000},(_,i)=>'2026-10-16\t08:00:00:0\tMODEL_SN'+String(i).padStart(7,'0')+'\tD:\\SAS208-01\\DUT.kdbx\t'+(i%7?1:0)+'\t'+(i%7?1:0)+'\t104.8\t103.7\t105.7');
            const raw = [header,...rows].join('\n');
            let beats=0, progress=0;
            const tick=setInterval(()=>beats++,20);
            const off=QIT.bus.on('parse:progress',()=>progress++);
            const start=performance.now();
            const parsed=await QIT.worker.parse(raw,'Summary Benchmark.log','PERF');
            const elapsed=performance.now()-start;
            clearInterval(tick);off();
            const small=[header,...rows.slice(0,35)].join('\n');
            const a=await QIT.worker.parse(small,'Summary Parity.log','PARITY');
            const b=await QIT.worker.parse(small,'Summary Parity.log','PARITY',{fallback:true});
            const parity=JSON.stringify(a)===JSON.stringify(b);
            QIT.adoptParsedFile(a);
            QIT.applyFileFiltersAndRecalculate();
            QIT.auditState.groups=[];
            QIT.scanHistory=[];
            const text=QIT.workspace.encode(QIT.workspace.snapshot());
            QIT.resetAllData();
            QIT.workspace.restore(text);
            const count=QIT.timelineData.length;
            const date=QIT.timelineData[0].timestamp instanceof Date;
            const mean=QIT.parametricAnalysisMap.values().next().value.mean;
            let rejected=false;
            try{QIT.workspace.restore('{"format":"QITWORK","version":99,"files":[]}');}catch(e){rejected=true;}
            const intact=QIT.timelineData.length===count;
            await QIT.workspace.saveLocal();
            return { elapsed, beats, progress, parity, records:parsed.file.recordCount, count,date,mean,rejected,intact };
        });
        assert.equal(outcome.records,50000);
        assert.ok(outcome.elapsed<3000, JSON.stringify(outcome));
        assert.ok(outcome.beats>0 && outcome.progress>0, 'Worker must yield to UI and emit progress');
        assert.equal(outcome.parity,true);
        assert.equal(outcome.count,35);
        assert.equal(outcome.date,true);
        assert.ok(Math.abs(outcome.mean-104.8)<1e-6);
        assert.ok(outcome.rejected && outcome.intact);
        assert.deepEqual(errors,[]);
        console.log('PASS '+file+': worker 50k '+outcome.elapsed.toFixed(0)+'ms, '+outcome.beats+' UI heartbeats, parity, workspace dates/stats, malformed restore atomicity, IndexedDB.');
        await page.reload();
        await page.waitForFunction(()=>QIT.timelineData.length===35);
        console.log('PASS '+file+': full IndexedDB workspace restored after reload.');
        await page.close();
    }
}).catch(error=>{console.error(error);process.exitCode=1;});
