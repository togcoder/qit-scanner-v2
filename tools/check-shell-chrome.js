const assert = require('assert/strict');
const { withChrome, fileUrl, output } = require('./chrome');
withChrome(async browser => {
    for (const file of ['index.html', 'scanner-v2-standalone.html']) {
        const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
        await page.goto(fileUrl(file));
        await page.waitForFunction(() => typeof QIT !== 'undefined' && QIT.actions);
        assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
        assert.equal(await page.locator('[onclick],[onchange],[oninput]').count(), 0);
        await page.locator('.header-workflow-group [data-qit-click="a9"]').click();
        await page.waitForFunction(() => QIT.loadedFilesMap.size > 0 && QIT.analysisData.uniqueUnitsCount > 0);
        for (const tab of ['scan','audit','analysis','parametric','files']) {
            await page.locator('#tab-btn-'+tab).click();
            await page.locator('#pane-'+tab).waitFor({ state: 'visible' });
        }
        for (const lang of ['en','ja','zh','vi']) await page.locator('#lang-select').selectOption(lang);
        await page.locator('#theme-toggle-btn').click();
        assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
        await page.keyboard.press('Control+k');
        await page.locator('#command-palette').waitFor({ state: 'visible' });
        await page.waitForTimeout(200);
        assert.equal(await page.locator('#command-search').evaluate(el=>document.activeElement===el), true, 'Focus guard must preserve palette input');
        await page.keyboard.press('Escape');
        await page.keyboard.press('Alt+s');
        assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('shop-floor')), true);
        await page.keyboard.press('Alt+s');
        assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('shop-floor')), false);
        await page.locator('[data-qit-click="a8"]').click();
        await page.locator('#settings-modal').waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        await page.locator('#settings-modal').waitFor({ state: 'hidden' });
        await page.waitForTimeout(300);
        await page.screenshot({path:output(file.replace('.html','')+'-shell.png')});
        assert.deepEqual(errors, [], file+' browser errors');
        console.log('PASS '+file+': delegated demo, five tabs, four languages, theme, CSP.');
        await page.close();
    }
}).catch(e => { console.error(e); process.exitCode=1; });
