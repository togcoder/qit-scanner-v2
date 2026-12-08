/* Build and boot the actual C# 5 executable with a real embedded WebView2 runtime. */
const assert = require('assert/strict'), fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const root = path.resolve(__dirname, '..');
const build = cp.spawnSync(process.execPath, [path.join(root,'host/build.js')], {cwd:root,encoding:'utf8',windowsHide:true});
process.stdout.write(build.stdout||'');
assert.equal(build.status,0,build.stderr||'C# build failed');
const profile = fs.mkdtempSync(path.join(os.tmpdir(),'qit-exe-')), report=path.join(profile,'result.json');
try {
    // Windows CLR may classify a relay worktree as remote. Exercise the exact built
    // bytes in a local portable folder, as users do after copying/downloading the exe.
    const executable=path.join(profile,'QIT-Scanner.exe');
    fs.copyFileSync(path.join(root,'host/QIT-Scanner.exe'),executable);
    const run = cp.spawnSync(executable, ['--kiem-tra',report], {cwd:profile,encoding:'utf8',windowsHide:true,timeout:60000,env:{...process.env,QIT_TEST_DATA:profile}});
    const result = fs.existsSync(report) ? JSON.parse(fs.readFileSync(report,'utf8')) : {error:run.error?.message || run.stderr || 'No smoke report',startup:fs.existsSync(path.join(profile,'startup-error.log'))?fs.readFileSync(path.join(profile,'startup-error.log'),'utf8'):''};
    assert.equal(run.status,0,JSON.stringify(result));
    assert.equal(result.ok,true,JSON.stringify(result));
    assert.equal(result.webview,true);assert.equal(result.records,2);assert.ok(result.watchNotifications>0);
    assert.equal(result.nativeScope,true);assert.equal(result.workspace,true);assert.equal(result.tabs,5);
    assert.ok(fs.existsSync(path.join(profile,'THIRD-PARTY-NOTICES.txt')));
    console.log('PASS C#5 exe: real WebView2 boot, embedded offline UI, scoped native bridge, FileSystemWatcher append ('+result.watchNotifications+' events), workspace, five tabs.');
} finally {
    // WebView2 child handles may outlive the form for a moment.
    for(let attempt=0;attempt<5;attempt++) {
        try { fs.rmSync(profile,{recursive:true,force:true,maxRetries:10,retryDelay:200});break; }
        catch(error) { if(attempt===4)throw error; }
    }
}
