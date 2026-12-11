// Exposes a JSDOM window as globals so the components can be mounted in node.
// (jsdom-global is unmaintained: it copies a hard-coded list of globals that misses newer
// interfaces such as SVGElement, which Vue needs, and replaces node's atob/btoa with jsdom's, which
// call the global atob and so recurse into themselves.)
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>', {
	url: 'http://localhost/',
	pretendToBeVisual: true
});

const { window } = dom;

// node's own implementations are kept for these: they exist in node already, and jsdom's versions
// delegate to them or are not meant to be shared
const keepNode = ['atob', 'btoa', 'console', 'performance', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval',
	'queueMicrotask', 'structuredClone', 'URL', 'URLSearchParams', 'TextEncoder', 'TextDecoder', 'AbortController', 'AbortSignal',
	'fetch', 'Headers', 'Request', 'Response', 'FormData', 'Blob', 'File'];

Object.getOwnPropertyNames(window).forEach(key => {
	if (keepNode.includes(key) || key === 'undefined') return;

	// jsdom's DOM classes (Event, EventTarget, ...) have to be the ones that jsdom's elements understand,
	// so they replace node's, whereas anything else is only added when node doesn't have it
	if (key in global && !/^[A-Z]/.test(key)) return;

	try {
		Object.defineProperty(global, key, {
			configurable: true,
			writable: true,
			value: window[key]
		});
	} catch (e) {
		// a non configurable global: leave it
	}
});

global.window = window;
global.document = window.document;

// `navigator` is a getter-only global in recent node versions
Object.defineProperty(global, 'navigator', {configurable: true, value: window.navigator});

module.exports = dom;
