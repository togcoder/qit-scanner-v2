/* Contrast and active scan verdicts must survive theme/language/shop-floor changes. */
const assert=require('assert/strict');
const {withChrome,fileUrl,output}=require('./chrome');
withChrome(async browser=>{
    const failures=[];
    for(const file of ['index.html','scanner-v2-standalone.html']) {
        const page=await browser.newPage({viewport:{width:1097,height:617},reducedMotion:'reduce'}),errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        await page.goto(fileUrl(file));await page.locator('[data-qit-click="a9"]').first().click();
        await page.waitForFunction(()=>QIT.loadedFilesMap.size>0);await page.evaluate(()=>document.fonts.ready);
        await page.locator('#tab-btn-scan').click();await page.keyboard.press('Alt+s');
        for(const width of [1097,1366]) {
            await page.setViewportSize({width,height:width===1097?617:768});
            for(const theme of ['light','dark']) {
                await page.evaluate(theme=>QIT.setTheme(theme),theme);
                for(const status of ['PASS','FAIL','DUP','NOT_FOUND']) {
                    await page.evaluate(status=>{
                        QIT.currentScannedSerialsSet.clear();
                        const record=QIT.timelineData.find(r=>QIT.isRecordPass(r)===(status!=='FAIL')&&QIT.dictLookupClean.get(r.cleanSN)===r);
                        const code=status==='NOT_FOUND'?'MISSING_VISUAL_CHECK_123':record.displayID;
                        QIT.handleScanBarcode(code);if(status==='DUP')QIT.handleScanBarcode(code);
                    },status);
                    for(const lang of ['vi','en','ja','zh']) {
                        const result=await page.evaluate(({lang,status})=>{
                            const count=QIT.liveScanSession.totalScans;QIT.i18n.setLang(lang);
                            function luminance(rgb){return rgb.map(c=>{c/=255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);}).reduce((v,c,i)=>v+c*[0.2126,0.7152,0.0722][i],0);}
                            function contrast(fg,bg){const a=luminance(fg),b=luminance(bg);return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);}
                            function rgb(color){return color.match(/[\d.]+/g).slice(0,3).map(Number);}
                            function background(el){const color=getComputedStyle(el).backgroundColor,parts=color.match(/[\d.]+/g).map(Number),alpha=parts.length===4?parts[3]:1;if(alpha===1)return parts.slice(0,3);const below=el.parentElement?background(el.parentElement):[255,255,255];return parts.slice(0,3).map((c,i)=>c*alpha+below[i]*(1-alpha));}
                            const band=document.getElementById('verdict-band'),bg=rgb(getComputedStyle(band).backgroundColor);
                            const lowContrast=Array.from(band.querySelectorAll('.verdict-meta-grid span,.verdict-meta-grid strong')).map(el=>({text:el.textContent,ratio:contrast(rgb(getComputedStyle(el).color),bg)})).filter(x=>x.ratio<4.5);
                            Array.from(document.querySelectorAll('#verdict-details .meta-chip:not(.meta-chip-warn),.snapshot-status-tag')).forEach(el=>{const ratio=contrast(rgb(getComputedStyle(el).color),background(el));if(ratio<4.5)lowContrast.push({text:el.textContent,ratio});});
                            const btn=document.querySelector('.usb-btn-submit'),style=getComputedStyle(btn);
                            const title=document.getElementById('verdict-title'),key=status==='FAIL'?'FAIL · SẢN PHẨM LỖI':status==='NOT_FOUND'?'KHÔNG TÌM THẤY DỮ LIỆU':'PASS · ĐẠT CHUẨN';
                            const slogan=document.querySelector('.foster-slogan').getBoundingClientRect(),brand=document.querySelector('.header-brand').getBoundingClientRect();
                            const inspector=getComputedStyle(document.getElementById('dut-inspector-container')).display;
                            const history=getComputedStyle(document.querySelector('.scan-bottom-grid')).display;
                            const tier=band.querySelector('.meta-chip-cyan');
                            return {title:title.textContent,expected:QIT._t(key),tierTranslated:!tier||tier.textContent===QIT.MATCH_TIER_NAME[100],duplicate:!!title.querySelector('.badge-dup'),countUnchanged:count===QIT.liveScanSession.totalScans,lowContrast,buttonContrast:contrast(rgb(style.color),rgb(style.backgroundColor)),clippedSlogan:slogan.right>brand.right+1,inspector,history,heroFont:parseFloat(getComputedStyle(title).fontSize)};
                        },{lang,status});
                        if(!result.title.startsWith(result.expected)||!result.tierTranslated||result.duplicate!==(status==='DUP')||!result.countUnchanged||result.lowContrast.length||result.buttonContrast<4.5||result.clippedSlogan||result.inspector!=='none'||result.history!=='none'||result.heroFont<36)failures.push({file,width,theme,status,lang,...result});
                    }
                }
                await page.screenshot({path:output(`visual-${file}-${width}-${theme}.png`),animations:'disabled'});
            }
        }
        assert.deepEqual(errors,[]);await page.close();
    }
    assert.deepEqual(failures,[],'Verdict contrast/language/shop-floor failures');
    console.log('PASS visual: both builds, 1097/1366, light/dark, four languages, PASS/FAIL/DUP/NOT_FOUND retained, >=4.5 contrast, Foster lockup and shop-floor focus.');
}).catch(error=>{console.error(error);process.exitCode=1;});
