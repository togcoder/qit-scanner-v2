const assert = require('assert/strict');
const { withChrome, fileUrl } = require('./chrome');
withChrome(async browser => {
    for (const file of ['index.html', 'scanner-v2-standalone.html']) {
        const page = await browser.newPage({viewport:{width:1097,height:617}}), errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
        await page.goto(fileUrl(file));
        await page.locator('#tab-btn-files').click();
        assert.equal(await page.locator('#watch-panel').isVisible(),true);
        const result = await page.evaluate(async () => {
            const header='Date\tTime\tSerialNumber\tVerdict-Overal\tVerdict-resp\tlevel - 4V\tMinLimit-level - 4V\tMaxLimit-level - 4V\n';
            const row=(sn,v=1)=>'2026-12-08\t08:00:00:0\tMODEL_'+sn+'\t'+v+'\t'+v+'\t4.2\t3\t5\n';
            const content={'station-A/Summary.log':header+row('SERIAL001'),'station-B/Summary.log':header+row('SERIAL002',0),'other.wav':'ignored','Other.log':header+row('IGNORED')};
            let stamp=1, bytesRead=[];
            function directory(name, prefix='') {
                const items=[];
                for(const path of Object.keys(content)) {
                    if(!path.startsWith(prefix))continue;
                    const remaining=path.slice(prefix.length), slash=remaining.indexOf('/');
                    const child=slash<0?remaining:remaining.slice(0,slash);
                    if(items.some(([n])=>n===child))continue;
                    items.push([child,slash<0?{kind:'file',getFile:async()=>{
                        const f=new File([content[path]],child,{lastModified:stamp});
                        const slice=f.slice.bind(f); f.slice=(offset)=>{bytesRead.push({path,offset});return slice(offset);};return f;
                    }}:directory(child,prefix+child+'/')]);
                }
                let i=0;return {name,kind:'directory',entries:()=>({next:async()=>i<items.length?{value:items[i++],done:false}:{done:true}})};
            }
            const provider={name:'Factory logs',identity:'test:factory',list:()=>QIT.watch.webProvider(directory('Factory logs')).list()};
            await QIT.watch.start(provider);
            const initial=QIT.timelineData.length, sameNames=QIT.loadedFilesMap.size;
            const first=Array.from(QIT.loadedFilesMap.values()).find(f=>f.sourceIdentity.endsWith('station-A/Summary.log'));
            first.active=false;QIT.currentActiveFileFilter=first.fileId;
            const initialLength=new TextEncoder().encode(content['station-A/Summary.log']).length;
            content['station-A/Summary.log']+=row('SERIAL003').trimEnd();stamp++;
            await QIT.watch.refresh(); const partial=QIT.timelineData.length;
            content['station-A/Summary.log']+='\n';stamp++;
            await QIT.watch.refresh();const appended=QIT.timelineData.length;
            const stable=QIT.loadedFilesMap.get(first.fileId).active===false && QIT.currentActiveFileFilter===first.fileId;
            const incremental=bytesRead.some(r=>r.path==='station-A/Summary.log'&&r.offset===initialLength-64);
            await QIT.watch.refresh();const repeated=QIT.timelineData.length;
            content['station-A/Summary.log']=header+row('REPLACED1');stamp++;
            await QIT.watch.refresh();const truncated=QIT.timelineData.length;
            const newSerial=!!QIT.findRecordByBarcode('MODEL_REPLACED1');
            const oldGone=!QIT.findRecordByBarcode('MODEL_SERIAL001');
            content['station-A/Summary.log']='not a valid summary\n';stamp++;
            await QIT.watch.refresh();const retained=QIT.timelineData.length===truncated && QIT.watch.status().message.includes('1');
            content['station-A/Summary.log']=header+row('RECOVERED1');stamp++;
            await QIT.watch.refresh();const recovered=!!QIT.findRecordByBarcode('MODEL_RECOVERED1');
            await QIT.watch.setSummaryOnly(false);const filterAll=QIT.timelineData.length;
            QIT.watch.stop();const stopped=!QIT.watch.status().running&&QIT.timelineData.length===filterAll;
            for(const lang of ['vi','en','ja','zh']) {
                QIT.i18n.setLang(lang);
                if(!document.getElementById('watch-state').textContent || document.getElementById('watch-title').textContent==='watch.title')throw new Error('Missing watcher translation '+lang);
            }
            // A stopped in-flight parse cannot add stale results to the next workspace.
            let release;const gate=new Promise(resolve=>release=resolve);
            const pending=QIT.watch.start({name:'delayed',identity:'delayed',list:()=>gate});
            await Promise.resolve();QIT.watch.stop();release([]);await pending;
            return {initial,sameNames,partial,appended,repeated,stable,incremental,truncated,newSerial,oldGone,retained,recovered,filterAll,stopped};
        });
        assert.deepEqual(result,{initial:2,sameNames:2,partial:2,appended:3,repeated:3,stable:true,incremental:true,truncated:2,newSerial:true,oldGone:true,retained:true,recovered:true,filterAll:3,stopped:true});
        assert.deepEqual(errors,[]);
        assert.equal(await page.locator('#watch-stop').isDisabled(),true);
        console.log('PASS '+file+': recursive Auto-Watch, duplicate names, byte append/partial rows, id/filter preservation, rotation, retry, stop races, four languages.');
        await page.close();
    }
}).catch(e=>{console.error(e);process.exitCode=1;});
