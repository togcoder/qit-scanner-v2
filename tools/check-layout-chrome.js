const assert=require('assert/strict');
const {withChrome,fileUrl,output}=require('./chrome');
withChrome(async browser=>{
    const failures=[];
    for(const [width,height] of [[1366,768],[1920,1080],[1097,617],[1280,720]]) {
        const page=await browser.newPage({viewport:{width,height}}),errors=[];
        page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
        await page.goto(fileUrl('index.html'));await page.locator('[data-qit-click="a9"]').first().click();await page.waitForFunction(()=>QIT.loadedFilesMap.size>0);await page.evaluate(()=>document.fonts.ready);
        for(const theme of ['light','dark']) {
            await page.evaluate(theme=>QIT.setTheme(theme),theme);
            for(const tab of ['scan','audit','analysis','parametric','files']) {
                await page.locator('#tab-btn-'+tab).click();
                const result=await page.evaluate(()=>{
                    const pane=document.querySelector('.tab-pane.active'),root=document.documentElement;
                    const visible=el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none';};
                    const tooSmall=Array.from(document.querySelectorAll('button,select,input:not([type=file]),[role=button]')).filter(visible).filter(el=>{const r=el.getBoundingClientRect();return r.width<27.9||r.height<27.9;}).map(el=>({id:el.id,tag:el.tagName,action:el.getAttribute('data-qit-click'),w:el.getBoundingClientRect().width,h:el.getBoundingClientRect().height}));
                    const shell=document.querySelector('.app-container').getBoundingClientRect(),logo=document.querySelector('.foster-logo-svg').getBoundingClientRect();
                    const clippedHeader=Array.from(document.querySelectorAll('.header-workflow-group .btn')).filter(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&s.display!=='none'&&el.scrollWidth>el.clientWidth+2;}).map(el=>el.title||el.textContent.trim());
                    return {overflow:root.scrollWidth>innerWidth+1,shellRight:shell.right,logo:{x:logo.x,y:logo.y,width:logo.width,height:logo.height},paneRight:pane.getBoundingClientRect().right,tooSmall,clippedHeader};
                });
                if(result.overflow||result.shellRight>width+1||result.paneRight>width+1||result.logo.width<50||result.tooSmall.length||result.clippedHeader.length)failures.push({width,height,theme,tab,...result});
            }
            await page.locator('[data-qit-click="a8"]').click();await page.locator('#settings-modal').waitFor({state:'visible'});
            for(const settings of ['display','matcher','audio','shifts','cpk','aliases','backup']) {
                await page.evaluate(s=>QIT.switchSettingsSubTab(s),settings);
                const modal=await page.evaluate(()=>{const r=document.querySelector('#settings-modal .modal-card').getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom};});
                if(modal.left<0||modal.top<0||modal.right>width+1||modal.bottom>height+1)failures.push({width,height,theme,settings,modal});
            }
            await page.keyboard.press('Escape');
        }
        await page.locator('#tab-btn-scan').click();await page.keyboard.press('Alt+s');
        await page.screenshot({path:output(`layout-shop-${width}x${height}.png`),animations:'disabled'});
        assert.deepEqual(errors,[]);await page.close();
    }
    assert.deepEqual(failures,[],'Responsive/hit/modal failures');
    console.log('PASS layout: 4 Windows viewports × light/dark × 5 tabs, 7 settings sections, >=28px controls and Foster logo.');
}).catch(error=>{console.error(error);process.exitCode=1;});
