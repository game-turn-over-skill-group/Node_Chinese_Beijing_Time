// E:\nodejs\node-global-time-hook.js
console.log('全局时间 Hook 已加载（北京时间）');

// 获取北京时间字符串（格式：YYYY-MM-DD HH:mm:ss.SSS）
function getBeijingTime() {
    return new Date().toLocaleString('zh-CN', {
        timeZone: 'Asia/Shanghai',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        fractionalSecondDigits: 3
    }).replace(/\//g, '-'); // 将日期中的斜杠替换为短横
}

// ---------- 劫持 console 家族 ----------
const originalConsole = {
    log: console.log,
    info: console.info,
    warn: console.warn,
    error: console.error
};

function consoleWrapper(originalFunc, args) {
    if (args.length > 0 && typeof args[0] === 'string') {
        // 替换 ISO 时间字符串为北京时间
        args[0] = args[0].replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/g, getBeijingTime());
    }
    originalFunc.apply(console, args);
}

console.log = function(...args) { consoleWrapper(originalConsole.log, args); };
console.info = function(...args) { consoleWrapper(originalConsole.info, args); };
console.warn = function(...args) { consoleWrapper(originalConsole.warn, args); };
console.error = function(...args) { consoleWrapper(originalConsole.error, args); };

// ---------- 劫持 debug 模块 ----------
const Module = require('module');
const originalRequire = Module.prototype.require;

Module.prototype.require = function(id) {
    const mod = originalRequire.call(this, id);
    if (id === 'debug' || id === 'debug/src/index') {
        if (mod && mod.log) {
            const originalDebugLog = mod.log;
            mod.log = function(...args) {
                if (args.length > 0 && typeof args[0] === 'string') {
                    args[0] = args[0].replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/g, getBeijingTime());
                }
                return originalDebugLog.apply(this, args);
            };
        }
    }
    return mod;
};