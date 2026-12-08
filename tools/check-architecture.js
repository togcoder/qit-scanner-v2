const fs = require('fs'), path = require('path'), assert = require('assert/strict');
const acorn = require('acorn');
const root = path.resolve(__dirname, '..');
function walk(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e =>
        e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
}
const sources = walk(path.join(root, 'src')).filter(f=>f.endsWith('.js'));
for (const file of sources) {
    const text = fs.readFileSync(file,'utf8');
    const ast = acorn.parse(text, { ecmaVersion: 5 });
    assert.ok(text.split(/\r?\n/).length <= 800, file+' exceeds 800 lines');
    assert.ok(ast.body.every(n=>n.type==='ExpressionStatement'), file+' leaks global declarations');
    assert.doesNotMatch(text, /\son(?:click|change|input)\s*=/i, file+' inline event handler');
}
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.doesNotMatch(html, /\son(?:click|change|input)\s*=/i);
assert.doesNotMatch(html, /<script\b[^>]*type="module"/i);
assert.ok(html.includes("script-src-attr 'none'"));
console.log('PASS architecture: '+sources.length+' ES5 IIFE sources, <=800 lines, no global declarations or inline handlers.');
