/* Sequential gates isolate Chrome/WebView2 profiles and report every failed suite. */
const cp=require('child_process'),path=require('path'),fs=require('fs');
const root=path.resolve(__dirname,'..');
const suites=['build-bundle.js','tools/check-architecture.js','tools/check-engine.js','tools/check-i18n.js','tools/check-xss.js','tools/check-shell-chrome.js','tools/check-nut-chet-chrome.js','tools/check-layout-chrome.js','tools/check-visual-chrome.js','tools/check-perf-chrome.js','tools/check-watch-chrome.js','tools/check-exe.js'];
let failed=0;const results=[];
for(const suite of suites) {
    const start=Date.now();console.log('\nRUN '+suite);
    const run=cp.spawnSync(process.execPath,[path.join(root,suite)],{cwd:root,encoding:'utf8',windowsHide:true,timeout:180000,maxBuffer:10*1024*1024});
    process.stdout.write(run.stdout||'');process.stderr.write(run.stderr||'');
    const ok=run.status===0;results.push({suite,ok,ms:Date.now()-start,error:run.error&&run.error.message});if(!ok)failed++;
}
fs.mkdirSync(path.join(root,'.test-output'),{recursive:true});fs.writeFileSync(path.join(root,'.test-output/acceptance.json'),JSON.stringify({date:new Date().toISOString(),failed,results},null,2));
console.log('\nTOTAL '+suites.length+' | PASS '+(suites.length-failed)+' | HỎNG='+failed);
process.exitCode=failed?1:0;
