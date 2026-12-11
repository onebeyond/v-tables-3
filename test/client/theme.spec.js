import {mount} from '@vue/test-utils'
import install from '../../lib/v-client-table'
import data from '../setup/example-data'
import clone from 'lodash.clonedeep'

describe('Client: theme override', () => {
	let table

	const mountThemed = themeOverride => {
		let component
		install({component(name, comp) { component = comp }}, {}, 'bootstrap3', {}, themeOverride)
		table = mount(component, {props: {name: 'themed', columns: ['code', 'name'], data: clone(data), options: {debounce: 0}}})
	}

	afterEach(() => table.unmount())

	it('puts the tbody class on the tbody', () => {
		mountThemed({tbody: 'my-tbody'})
		expect(table.find('tbody').classes()).toContain('my-tbody')
	})

	it('puts the pagination nav class on the pagination nav', () => {
		mountThemed({pagination: {nav: 'my-nav'}})
		expect(table.find('.VuePagination nav').classes()).toContain('my-nav')
	})

	// the override used to be merged into the shared built-in theme, so it leaked into every table installed after it
	it('does not change the built-in theme for other tables', () => {
		mountThemed({})
		expect(table.find('.VuePagination nav').classes()).toContain('text-center')
	})
})
