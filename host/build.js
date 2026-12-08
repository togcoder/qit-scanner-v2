/* Build one portable C# 5 / WebView2 executable from the same standalone UI. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), zlib = require('zlib'), crypto = require('crypto'), os = require('os');
const root = path.resolve(__dirname, '..'), lib = path.join(__dirname, 'lib');
const csc = path.join(process.env.WINDIR || 'C:/Windows', 'Microsoft.NET/Framework/v4.0.30319/csc.exe');
if (!fs.existsSync(csc)) throw new Error('The Windows .NET Framework C# compiler was not found: ' + csc);
const build = cp.spawnSync(process.execPath, [path.join(root, 'build-bundle.js')], { cwd: root, encoding: 'utf8' });
process.stdout.write(build.stdout || '');
if (build.status !== 0) throw new Error(build.stderr || 'Standalone build failed');
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'qit-build-'));
try {
    const ui = fs.readFileSync(path.join(root, 'scanner-v2-standalone.html'));
    fs.writeFileSync(path.join(temporary, 'ui.gz'), zlib.gzipSync(ui, { level: 9 }));
    const manifest = { version: '3.0.0', uiSha256: crypto.createHash('sha256').update(ui).digest('hex'), uiBytes: ui.length };
    fs.writeFileSync(path.join(temporary, 'build.json'), JSON.stringify(manifest));
    const resources = [[path.join(temporary, 'ui.gz'), 'ui.gz'], [path.join(temporary, 'build.json'), 'build.json'],
        [path.join(__dirname, 'smoke.js'), 'smoke.js'], [path.join(root, 'THIRD-PARTY-NOTICES.txt'), 'THIRD-PARTY-NOTICES.txt']];
    for (const name of ['Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll', 'LICENSE-WebView2.txt']) {
        resources.push([path.join(lib, name), 'lib/' + name]);
    }
    const args = ['/nologo', '/langversion:5', '/platform:x86', '/target:winexe', '/optimize+', '/codepage:65001', '/utf8output',
        '/r:System.Windows.Forms.dll', '/r:System.Drawing.dll', '/r:System.Core.dll', '/r:System.Web.Extensions.dll', '/r:System.IO.Compression.dll',
        '/r:' + path.join(lib, 'Microsoft.Web.WebView2.Core.dll'), '/r:' + path.join(lib, 'Microsoft.Web.WebView2.WinForms.dll'),
        '/out:' + path.join(__dirname, 'QIT-Scanner.exe')];
    resources.forEach(([file, name]) => {
        if (!fs.existsSync(file)) throw new Error('Required offline resource is missing: ' + file);
        args.push('/resource:' + file + ',' + name);
    });
    fs.readdirSync(path.join(__dirname, 'src')).filter(f=>f.endsWith('.cs')).sort().forEach(f=>args.push(path.join(__dirname, 'src', f)));
    // Response file quoting preserves spaces and avoids shell interpretation.
    const response = path.join(temporary, 'compile.rsp');
    fs.writeFileSync(response, args.map(a=>'"' + a.replace(/"/g, '') + '"').join('\r\n'), 'utf8');
    const result = cp.spawnSync(csc, ['@' + response], { encoding: 'utf8', windowsHide: true });
    if (result.status !== 0) throw new Error((result.stdout || '') + (result.stderr || ''));
    console.log('Built host/QIT-Scanner.exe (' + (fs.statSync(path.join(__dirname, 'QIT-Scanner.exe')).size / 1048576).toFixed(2) + ' MiB), C# 5, embedded offline UI and WebView2 libraries.');
} finally { fs.rmSync(temporary, { recursive: true, force: true }); }
