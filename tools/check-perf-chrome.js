const cp=require('child_process'),path=require('path'),assert=require('assert/strict');
for(const file of ['check-worker-chrome.js','check-virtual-chrome.js']) {
    const run=cp.spawnSync(process.execPath,[path.join(__dirname,file)],{encoding:'utf8',windowsHide:true,timeout:90000});
    process.stdout.write(run.stdout||'');process.stderr.write(run.stderr||'');assert.equal(run.status,0,file+' failed');
}
