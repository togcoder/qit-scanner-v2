const assert = require('assert/strict');
const { withChrome, fileUrl } = require('./chrome');
withChrome(async browser => {
    for (const file of ['index.html', 'scanner-v2-standalone.html']) {
        const page = await browser.newPage();
        const errors=[]; page.on('pageerror',e=>errors.push(e.message)); page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
        await page.goto(fileUrl(file)); await page.waitForFunction(()=>QIT && QIT.actions);
        await page.locator('[data-qit-click="a9"]').first().click();
        await page.waitForFunction(()=>QIT.loadedFilesMap.size>0);
        for (const tab of ['scan','audit','analysis','parametric','files']) { await page.locator('#tab-btn-'+tab).click(); await page.waitForTimeout(20); }
        await page.locator('[data-qit-click="a8"]').click(); await page.locator('#settings-modal').waitFor({state:'visible'});
        const report=await page.evaluate(()=>{
            const dict=QIT.I18N_DICT, missing={}; Object.keys(dict).forEach(lang=>{
                missing[lang]=Object.keys(dict.vi).filter(key=>!Object.prototype.hasOwnProperty.call(dict[lang],key));
            });
            const nodes=Array.from(document.querySelectorAll('[data-i18n],[data-i18n-title],[data-i18n-placeholder],[data-i18n-aria]'));
            const keys=[];nodes.forEach(node=>['i18n','i18n-title','i18n-placeholder','i18n-aria'].forEach(attr=>{const value=node.getAttribute('data-'+attr);if(value&&keys.indexOf(value)<0)keys.push(value);}));
            const domMissing={}; Object.keys(dict).forEach(lang=>{domMissing[lang]=keys.filter(key=>!dict[lang][key]);});
            const rendered={}; ['vi','en','ja','zh'].forEach(lang=>{QIT.i18n.setLang(lang);rendered[lang]={title:document.getElementById('watch-title').textContent,state:document.getElementById('watch-state').textContent};});
            return {dictKeys:Object.keys(dict.vi).length,missing,domKeys:keys.length,domMissing,rendered};
        });
        for (const lang of ['vi','en','ja','zh']) assert.deepEqual(report.missing[lang],[],`${file} missing dictionary keys ${lang}`);
        for (const lang of ['vi','en','ja','zh']) assert.deepEqual(report.domMissing[lang],[],`${file} missing DOM keys ${lang}`);
        for (const lang of ['vi','en','ja','zh']) { assert.ok(report.rendered[lang].title && report.rendered[lang].title!=='watch.title'); assert.ok(report.rendered[lang].state); }
        assert.deepEqual(errors,[]); console.log(`PASS ${file}: ${report.dictKeys} dictionary keys, ${report.domKeys} rendered keys, VI/EN/JA/ZH.`);
        await page.close();
    }
}).catch(error=>{console.error(error);process.exitCode=1;});
