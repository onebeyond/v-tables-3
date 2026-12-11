import { mount } from '@vue/test-utils'
import install from '../../lib/v-server-table.js'

global.suite = 'Server';
global.source = 'server';
global.axios = require('axios');
global.moxios = require('moxios');

import data from './example-data';

const run = function(cb, done, timeout = 0) {
	moxios.wait(()=>{
		cb();
		done();
	}, timeout);
}

beforeEach(()=>{
	// mocha resets global.run every time it loads a spec file, so (re)define it
	// here, once all the files are loaded and the tests are about to execute
	global.run = run;

	moxios.install(axios);

	moxios.stubRequest(/get\-data.*/, {
		status:200,
		response:{
			data:data.slice(0,10),
			count:data.length
		}
	});

	createWrapper();

});

afterEach(()=>{
	moxios.uninstall(axios);
	// a table that failed to render can fail to unmount; don't let that abort the whole run
	try { wrapper.unmount(); } catch (e) {}
});

global.requestHas = function(key, value) {
	var request = moxios.requests.mostRecent();
	expect(request.config.params[key]).toEqual(value);
}

// capture the component the install function registers on the app
let component;
install({component(name, comp) { component = comp }}, {});

global.createWrapper = function(options = {}, columns = null, slots = {}) {

	global.wrapper = mount(component, {
		props: {
			name:'server',
			columns:columns?columns:['code','name','uri'],
			url:'get-data',
			options
		},
		slots
	});

}
