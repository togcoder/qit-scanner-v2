/* ════════════ COMPREHENSIVE AUTOMATED AUDIT SUITE FOR SCANNER V2 ════════════ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Mock browser globals
global.localStorage = {
    _data: {},
    getItem: function(k) { return this._data[k] || null; },
    setItem: function(k, v) { this._data[k] = String(v); },
    removeItem: function(k) { delete this._data[k]; },
    clear: function() { this._data = {}; }
};
global.window = global;
global.AudioContext = class {
    createOscillator() { return { type: '', frequency: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }; }
    createGain() { return { gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {} }; }
    get currentTime() { return 0; }
    get destination() { return {}; }
};
global.webkitAudioContext = global.AudioContext;

global.document = {
    body: {
        classList: {
            contains: () => false,
            add: () => {},
            remove: () => {}
        }
    },
    documentElement: {
        style: {},
        setAttribute: () => {},
        getAttribute: () => 'vi'
    },
    addEventListener: () => {},
    querySelector: () => null,
    querySelectorAll: () => [],
    _elemCache: {},
    getElementById: function(id) {
        if (!this._elemCache[id]) {
            this._elemCache[id] = {
                id,
                value: '',
                textContent: '',
                innerHTML: '',
                style: {},
                classList: { add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false },
                setAttribute: () => {},
                removeAttribute: () => {},
                addEventListener: () => {},
                appendChild: () => {},
                querySelector: () => null,
                querySelectorAll: () => [],
                focus: () => {}
            };
        }
        return this._elemCache[id];
    },
    createElement: (tag) => {
        return {
            tagName: tag.toUpperCase(),
            style: {},
            classList: { add: () => {}, remove: () => {} },
            setAttribute: () => {},
            appendChild: () => {},
            addEventListener: () => {},
            remove: () => {}
        };
    }
};
global.navigator = {
    clipboard: {
        writeText: () => Promise.resolve()
    }
};
global.confirm = () => true;

const modules = [...fs.readFileSync(path.join(__dirname,'index.html'),'utf8').matchAll(/<script src="(src\/[^"]+)"><\/script>/g)].map(m=>m[1]);
const combinedCode = modules.map(file => fs.readFileSync(path.join(__dirname,file),'utf8')).join('\n');

const auditRunnerCode = fs.readFileSync(path.join(__dirname, 'tools/legacy-audit-runner.js'), 'utf8');

const context = vm.createContext(Object.assign({}, global, {
    require,
    __dirname,
    fs,
    path,
    console
}));

context.window = context;
vm.runInContext(combinedCode + '\n' + auditRunnerCode, context);
