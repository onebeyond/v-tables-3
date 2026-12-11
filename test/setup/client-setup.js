import { mount } from '@vue/test-utils'
import install from '../../lib/v-client-table'
import {EventBus} from '../../lib/index.js';
import data from './example-data'
import clone from 'lodash.clonedeep'

global.VueEvent = EventBus;
global.suite = 'Client';
global.source = 'client';

const run = function(cb, done, timeout = 0) {
	setTimeout(()=>{
		cb();
		done();
	},timeout);
}

beforeEach(function() {
	// mocha resets global.run every time it loads a spec file, so (re)define it
	// here, once all the files are loaded and the tests are about to execute
	global.run = run;
	createWrapper();
});

afterEach(function() {
	// a table that failed to render can fail to unmount; don't let that abort the whole run
	try { wrapper.unmount(); } catch (e) {}
	global.wrapper = null;
})

// capture the component the install function registers on the app
let component;
install({component(name, comp) { component = comp }}, {});

// `foo` => `onFoo`
const toListeners = events => Object.keys(events).reduce((listeners, event) => {
	listeners['on' + event.charAt(0).toUpperCase() + event.slice(1)] = events[event];
	return listeners;
}, {});

global.createWrapper = function(options = {debounce:0, resizableColumns:false}, columns = null, slots = {}, dataOverride = null, scopedSlots = {}, events = {}) {

	var d = clone(data);

	global.wrapper = mount(component, {
		props: {
			name:'client',
			columns:columns?columns:['code','name','uri'],
			data: dataOverride?dataOverride:d,
			options,
			...toListeners(events)
		},
		// Vue 3 has a single slots API (scoped slots are just functions)
		slots: {...slots, ...scopedSlots}
	});

	return wrapper;
}
