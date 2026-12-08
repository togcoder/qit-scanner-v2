/* Exercise real controls and exports; inspect every control rendered by each workspace. */
const assert=require('assert/strict'),fs=require('fs');
const {withChrome,fileUrl,output}=require('./chrome');
withChrome(async browser=>{
    for(const file of ['index.html','scanner-v2-standalone.html']) {
        const page=await browser.newPage({viewport:{width:1366,height:768},acceptDownloads:true}),errors=[],seen=new Set(),bad=[];
        page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
        await page.goto(fileUrl(file));await page.waitForFunction(()=>QIT&&QIT.actions);
        async function inspect() {
            const controls=await page.evaluate(()=>Array.from(document.querySelectorAll('[data-qit-click],[data-qit-input],[data-qit-change]')).flatMap(el=>['click','input','change'].map(event=>{
                const id=el.getAttribute('data-qit-'+event);if(!id)return null;
                const fn=QIT.actions[id];if(typeof fn!=='function')return {id,error:'Missing delegated handler'};
                const paths=Array.from(fn.toString().matchAll(/QIT(?:\.[A-Za-z_$][\w$]*)+\s*\(/g)).map(m=>m[0].replace(/\s*\($/,'').split('.').slice(1));
                const missing=paths.filter(parts=>{let value=QIT;for(const part of parts)value=value&&value[part];return typeof value!=='function';});
                return {id,error:missing.length?missing.map(x=>x.join('.')).join(','):null};
            }).filter(Boolean)));
            for(const c of controls){seen.add(c.id);if(c.error)bad.push(c);}
        }
        await inspect();
        // Standalone audit without any log files is a supported operator workflow.
        await page.locator('#tab-btn-audit').click();await page.locator('#audit-drawer-toggle-btn').click();
        await page.locator('[data-qit-click="a50"]').click();await page.waitForFunction(()=>QIT.auditState.groups.length>0);
        const auditBefore=await page.evaluate(()=>QIT.auditState.scannedCount);
        const auditCode=await page.evaluate(()=>QIT.auditState.targetList.find(item=>!item.scanCount).rawId);
        await page.locator('#audit-scanner-input').fill(auditCode);await page.locator('#audit-scanner-input').press('Enter');
        assert.equal(await page.evaluate(()=>QIT.auditState.scannedCount),auditBefore+1,'Standalone audit scan');
        await inspect();
        await page.locator('.header-workflow-group [data-qit-click="a9"]').click();await page.waitForFunction(()=>QIT.loadedFilesMap.size>0);
        await page.locator('#tab-btn-scan').click();
        await page.locator('[data-qit-click="a26"]').click();
        assert.equal(await page.evaluate(()=>QIT.scanHistory[0].status),'PASS');
        const fail=await page.evaluate(()=>QIT.timelineData.find(r=>!QIT.isRecordPass(r)&&QIT.dictLookupClean.get(r.cleanSN)===r).displayID);
        await page.evaluate(fail=>QIT.handleScanBarcode(fail),fail);
        assert.equal(await page.evaluate(()=>QIT.scanHistory[0].status),'FAIL');
        const pass=await page.evaluate(()=>QIT.timelineData.find(r=>QIT.isRecordPass(r)).displayID);
        await page.evaluate(pass=>QIT.handleScanBarcode(pass),pass);
        await page.evaluate(pass=>QIT.handleScanBarcode(pass),pass);
        assert.equal(await page.evaluate(()=>QIT.scanHistory[0].isDuplicate),true);
        await page.evaluate(()=>QIT.handleScanBarcode('THIS_CODE_DOES_NOT_EXIST'));
        assert.equal(await page.evaluate(()=>QIT.scanHistory[0].status),'NOT_FOUND');
        await inspect();
        for(const tab of ['audit','analysis','parametric','files']){await page.locator('#tab-btn-'+tab).click();await inspect();}
        await page.locator('#tab-btn-analysis').click();
        for(const workspace of ['pareto','matrix','timeline']){
            await page.evaluate(workspace=>QIT.switchAnalysisWorkspace(workspace),workspace);await inspect();
            const charts=await page.evaluate(()=>Array.from(document.querySelectorAll('#pane-analysis .qit-chart')).map(el=>{const c=echarts.getInstanceByDom(el),r=el.getBoundingClientRect();return {visible:r.width>0&&r.height>0,chart:!!c,w:c&&c.getWidth(),h:c&&c.getHeight()};}));
            charts.filter(x=>x.visible).forEach(c=>assert.ok(c.chart&&c.w>0&&c.h>0,'Visible ECharts initialized'));
        }
        await page.locator('#tab-btn-parametric').click();
        const png=await page.evaluate(()=>QIT.histogramChartInstance.png());assert.ok(png.startsWith('data:image/png;base64,'));
        await page.locator('[data-qit-click="a8"]').click();
        for(const section of ['display','matcher','audio','shifts','cpk','aliases','backup']){await page.evaluate(section=>QIT.switchSettingsSubTab(section),section);await inspect();}
        await page.keyboard.press('Escape');
        await page.keyboard.press('Control+k');await page.locator('#command-search').fill('');await inspect();await page.keyboard.press('Escape');
        // Every business export must produce nonempty output. Blob-based exports are
        // intercepted in-page; ExcelJS/legacy direct-anchor exports use downloads.
        const blobExports=['exportScanHistoryExcel','exportAuditHTML','exportMatrixStandaloneHTML','exportMatrixExcel','exportKPIStandaloneHTML','exportParetoExcel','exportCpkHTML','exportCpkExcel'];
        for(const method of blobExports) {
            const result=await page.evaluate(async method=>{const files=[];const old=QIT.downloadBlobFile;QIT.downloadBlobFile=(content,name,mime)=>files.push({content:String(content),name,mime});try{await QIT[method]();}finally{QIT.downloadBlobFile=old;}return files;},method);
            assert.ok(result.length&&result[0].content.length>100,method+' empty file');
        }
        for(const method of ['exportFullExcelReport','exportAuditReport','exportProductionTimelineExcel']) {
            const downloadPromise=page.waitForEvent('download',{timeout:30000});await page.evaluate(method=>QIT[method](),method);const download=await downloadPromise;
            const target=output(file+'-'+method+'-'+download.suggestedFilename());await download.saveAs(target);const data=fs.readFileSync(target);assert.ok(data.length>100,method+' empty file');
            if(download.suggestedFilename().endsWith('.xlsx'))assert.equal(data.subarray(0,2).toString(),'PK',method+' XLSX zip header');
        }
        assert.deepEqual(bad,[],'Dead delegated controls');assert.deepEqual(errors,[]);
        console.log(`PASS ${file}: ${seen.size} rendered action routes, standalone audit, PASS/FAIL/DUP/NOT_FOUND, 5 tabs/settings/palette, ECharts/PNG, 11 real exports.`);
        await page.close();
    }
}).catch(error=>{console.error(error);process.exitCode=1;});
