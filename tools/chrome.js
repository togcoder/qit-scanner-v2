/* Real installed Chrome, normal file:// permissions; every run closes its profile. */
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const root = path.resolve(__dirname, '..');
async function withChrome(run) {
    const browser = await chromium.launch({
        executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
        headless: true,
        args: ['--no-first-run', '--disable-extensions']
    });
    try { return await run(browser); }
    finally { await browser.close(); }
}
function fileUrl(file) { return pathToFileURL(path.join(root, file)).href; }
function output(file) {
    fs.mkdirSync(path.join(root, '.test-output'), { recursive: true });
    return path.join(root, '.test-output', file);
}
module.exports = { withChrome, fileUrl, output, root };
