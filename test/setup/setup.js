global.moment = require('moment');
// setup JSDOM
require('jsdom-global')()
// vue captures `document` when it is first loaded, so it has to be required after JSDOM is set up
const { nextTick } = require('vue');
global.nextTick = nextTick;
// window.localStorage = require('mock-local-storage');
// make expect available globally
global.expect = require('expect')

global.vm = function() {
	return wrapper.vm;
}

global.see = function(text, selector) {
	var el = selector?wrapper.find(selector):wrapper;

	if (!text) {
		expect(el.text()).toEqual(text);
	}

	expect(el.text()).toContain(text);

}

global.not_see = function(text, selector) {
	var el = selector?wrapper.find(selector):wrapper;

	expect(el.text()).not.toContain(text);
}

global.getHeading = function(cellIndex) {
	return wrapper.find('table thead tr:first-child th:nth-child(' + cellIndex + ')')
}

global.seeInHeadings = function(text, cellIndex) {
	see(text, 'table thead tr:first-child th:nth-child(' + cellIndex + ')');
}

global.exists = function(selector, scope = null) {
	var w = scope?wrapper.find(scope):wrapper;
	expect(w.find(selector).exists()).toBe(true);
}

global.not_exists = function(selector, scope = null) {
	var w = scope?wrapper.find(scope):wrapper;
	expect(w.find(selector).exists()).toBe(false);
}

global.count = function(selector, count) {
	var wrappers = wrapper.findAll(selector).length;
	expect(wrappers).toEqual(count);
}

global.setOptions = function(options) {
	return wrapper.setProps({options});
}

// Vue 3 renders asynchronously (the old synchronous test mode is gone), so a
// `setOptions()` that has not been awaited is only applied on the next tick.
// The interaction helpers below first wait for any pending render, so a spec can
// still do `setOptions(...); click(...); run(...)`. They return a promise, so
// specs that assert straight after an interaction must `await` it.
global.click = async function(selector) {
	await nextTick();
	return wrapper.find(selector).trigger('click');
}

global.type = async function(selector, text) {
	await nextTick();
	var w = wrapper.find(selector);
	w.element.value = text;
	return w.trigger('keyup');
}

global.select = async function(selector, option) {
	await nextTick();
	var w = wrapper.find(selector);
	w.element.value = option;
	return w.trigger('change');
}

global.withVuex = function() {
	return typeof useVuex!='undefined';
}

global.getEventData = function(event) {

	return wrapper.emitted()[event][0][0];

}

global.eventEmitted = function(event, payload) {

	var emitted = wrapper.emitted();

	expect(emitted[event]).toBeTruthy();

	if (payload) expect(emitted[event][0][0]).toEqual(payload);
}

global.enterQuery = function(key, selector, query, method, fieldType='input') {
	if (method==='UI') {
		return fieldType==='input'?type(selector,query):select(selector, query);
	} else {
		var value = key?{[key]:query}:query;
		vm().setFilter(value);
	}
}

global.gotoPage = function(page) {
	return click('.VuePagination ul li:nth-child('  + (page+2) + ') button');
}


