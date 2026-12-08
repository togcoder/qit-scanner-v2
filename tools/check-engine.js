/* Keep the original nine business suites as the primary engine regression proof. */
const cp=require('child_process'),path=require('path'),assert=require('assert/strict');
const run=cp.spawnSync(process.execPath,[path.resolve(__dirname,'../test_parser.js')],{encoding:'utf8',windowsHide:true});
process.stdout.write(run.stdout||'');process.stderr.write(run.stderr||'');assert.equal(run.status,0,'Business engine suites failed');
