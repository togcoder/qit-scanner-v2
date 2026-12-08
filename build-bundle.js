/* Bundle the precise stylesheet/script order declared in index.html. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = __dirname;
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const hashes = [];
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (tag, href) => {
    const file = path.join(root, href);
    let css = fs.readFileSync(file, 'utf8');
    css = css.replace(/url\(['"]?([^'"\)]+\.woff2)['"]?\)/g, (match, font) => {
        const bytes = fs.readFileSync(path.resolve(path.dirname(file), font));
        return 'url("data:font/woff2;base64,' + bytes.toString('base64') + '")';
    });
    return '<style>\n' + css.replace(/<\/style/gi, '<\\/style') + '\n</style>';
});
html = html.replace(/<script src="([^"]+)"><\/script>/g, (tag, src) => {
    const code = '\n' + fs.readFileSync(path.join(root, src), 'utf8').replace(/\r\n?/g, '\n').replace(/<\/script/gi, '<\\/script') + '\n';
    hashes.push("'sha256-" + crypto.createHash('sha256').update(code).digest('base64') + "'");
    return '<script>' + code + '</script>';
});
html = html.replace("script-src 'self';", "script-src 'self' " + hashes.join(' ') + ';');
fs.writeFileSync(path.join(root, 'scanner-v2-standalone.html'), html, 'utf8');
console.log('Standalone built: ' + (Buffer.byteLength(html) / 1024).toFixed(1) + ' KiB; ' + hashes.length + ' hashed scripts; fonts embedded.');
