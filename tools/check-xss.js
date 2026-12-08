const assert = require('assert/strict');
const fs=require('fs');
const { withChrome, fileUrl, output } = require('./chrome');
withChrome(async browser => {
    for (const file of ['index.html','scanner-v2-standalone.html']) {
        const page=await browser.newPage(); const errors=[]; page.on('pageerror',e=>errors.push(e.message)); page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
        await page.goto(fileUrl(file)); await page.waitForFunction(()=>QIT&&QIT.actions);
        const outcome=await page.evaluate(async()=>{
            const payload='\"><img src=x onerror=window.__xss=1><script>window.__xss=2</script><svg onload=window.__xss=3>'; window.__xss=0;
            const header='Date\tTime\tSerialNumber\tDatabase\tVerdict-Overal\tVerdict-bad\n';
            const raw=header+'2026-12-08\t08:00:00:0\t'+payload+'\tD:\\'+payload+'\t0\t'+payload+'\n';
            const parsed=await QIT.worker.parse(raw,payload+'.log','XSS'); QIT.adoptParsedFile(parsed,'xss:'+payload); QIT.applyFileFiltersAndRecalculate();
            for(const tab of ['scan','audit','analysis','parametric','files']) QIT.switchTab(tab);
            const html=document.body.innerHTML, images=document.querySelectorAll('img[src="x"]');
            const text=Array.from(document.querySelectorAll('body *')).map(el=>el.textContent).join(' ');
            const exports=[];QIT.downloadBlobFile=(content,name)=>exports.push({content,name});
            QIT.auditState.groups=[QIT.createAuditGroupObject(payload,[payload])];QIT.syncAuditFlatState();
            QIT.exportAuditHTML();QIT.exportMatrixStandaloneHTML();QIT.exportKPIStandaloneHTML();
            return {xss:window.__xss,htmlHasTag:html.includes('<script>window.__xss'),images:images.length,textHasPayload:text.includes(payload),fileCount:QIT.loadedFilesMap.size,rows:QIT.timelineData.length,exports};
        });
        assert.equal(outcome.xss,0,`${file} payload executed`); assert.equal(outcome.htmlHasTag,false); assert.equal(outcome.images,0); assert.equal(outcome.textHasPayload,true); assert.equal(outcome.fileCount,1); assert.equal(outcome.rows,1); assert.deepEqual(errors,[]);
        assert.equal(outcome.exports.length,3,'Audit, matrix, KPI exports generated');
        for(const [i,report] of outcome.exports.entries()) {
            const name=`xss-${file}-${i}.html`;fs.writeFileSync(output(name),report.content);
            const reportPage=await browser.newPage(),reportErrors=[];reportPage.on('pageerror',e=>reportErrors.push(e.message));
            await reportPage.goto(fileUrl('.test-output/'+name));await reportPage.waitForTimeout(50);
            assert.equal(await reportPage.evaluate(()=>window.__xss||0),0,report.name+' executed payload');
            assert.equal(await reportPage.locator('img[src="x"]').count(),0,report.name+' inserted injected DOM');assert.deepEqual(reportErrors,[]);
            if(i<2)assert.ok((await reportPage.locator('tbody').innerText()).includes('<img src=x'),report.name+' preserves literal payload');
            await reportPage.close();
        }
        console.log(`PASS ${file}: malicious log/file/serial values + exported audit/matrix/KPI reports escaped and inert.`); await page.close();
    }
}).catch(error=>{console.error(error);process.exitCode=1;});
