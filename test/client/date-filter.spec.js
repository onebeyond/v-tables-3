// The date filters are jQuery daterangepicker widgets, so these specs install jQuery (a dev dependency)
// as the global the table looks for. The table is attached to the document, as the picker needs real layout nodes.
import {mount} from '@vue/test-utils'
import install from '../../lib/v-client-table'
import {h} from 'vue'

describe('Client: date filters', () => {
	let $, component, table

	before(() => {
		// the pinned daterangepicker calls moment's add/subtract with the arguments inverted
		moment.suppressDeprecationWarnings = true
		global.jQuery = global.$ = $ = require('jquery')
		require('daterangepicker')
		install({component(name, comp) { component = comp }}, {})
	})

	after(() => {
		delete global.$
		delete global.jQuery
	})

	const rows = [
		{id: 1, name: 'Ada', born: '2020-01-10'},
		{id: 2, name: 'Grace', born: '2020-02-15'},
		{id: 3, name: 'Edsger', born: '2020-03-20'}
	]

	const mountTable = (options = {}, globalConfig = {}) => {
		const host = document.createElement('div')
		document.body.appendChild(host)

		table = mount(component, {
			attachTo: host,
			props: {
				name: 'dates',
				columns: ['id', 'name', 'born'],
				data: JSON.parse(JSON.stringify(rows)),
				options: {debounce: 0, filterByColumn: true, dateColumns: ['born'], toMomentFormat: 'YYYY-MM-DD', dateFormat: 'YYYY-MM-DD', ...options}
			},
			global: globalConfig
		})
		return table
	}

	afterEach(() => {
		if (table) table.unmount()
		table = null
		$('.daterangepicker').remove()
	})

	const names = () => table.findAll('tbody tr').map(tr => tr.findAll('td')[1].text())

	const pick = (start, end) => {
		const el = $(table.element).find('#VueTables__born-filter')
		const picker = el.data('daterangepicker')
		picker.setStartDate(moment(start))
		picker.setEndDate(moment(end))
		el.trigger('apply.daterangepicker', picker)
	}

	it('turns the date filter into a date range picker', async () => {
		mountTable()
		await nextTick()
		expect($(table.element).find('#VueTables__born-filter').data('daterangepicker')).toBeTruthy()
		expect(table.find('.VueTables__date-filter').text()).toContain('Filter by Born')
	})

	it('filters the rows by the picked range', async () => {
		mountTable()
		await nextTick()
		expect(names()).toEqual(['Ada', 'Grace', 'Edsger'])

		pick('2020-02-01', '2020-03-31')
		await nextTick()
		expect(names()).toEqual(['Grace', 'Edsger'])
	})

	it('clears the filter when the picker is cancelled', async () => {
		mountTable()
		await nextTick()
		pick('2020-02-01', '2020-03-31')
		await nextTick()

		const el = $(table.element).find('#VueTables__born-filter')
		el.trigger('cancel.daterangepicker', el.data('daterangepicker'))
		await nextTick()
		expect(names()).toEqual(['Ada', 'Grace', 'Edsger'])
	})

	it('uses a dateFilter override component', async () => {
		let used = false
		const DateFilter = {
			props: ['props'],
			mounted() { used = true },
			render() { return h('div', {class: 'my-date-filter', id: 'VueTables__born-filter'}, 'custom ' + this.props.column) }
		}

		// the override is passed to install(), so install a table with it
		const host = document.createElement('div')
		document.body.appendChild(host)
		let overridden
		install({component(name, comp) { overridden = comp }}, {}, 'bootstrap3', {dateFilter: DateFilter})
		table = mount(overridden, {
			attachTo: host,
			props: {name: 'dates', columns: ['id', 'name', 'born'], data: JSON.parse(JSON.stringify(rows)), options: {debounce: 0, filterByColumn: true, dateColumns: ['born']}}
		})
		await nextTick()
		expect(used).toBe(true)
		expect(table.find('.my-date-filter').text()).toBe('custom born')
	})

	it('puts the picker back when a hidden date column is shown again', async () => {
		mountTable({columnsDropdown: true})
		await nextTick()
		const pickers = () => $('.daterangepicker').length

		const before = pickers()
		expect(before).toBeGreaterThan(0)

		table.vm.$refs.table.toggleColumn('born')
		await nextTick()
		table.vm.$refs.table.toggleColumn('born')
		await nextTick()
		await new Promise(resolve => setTimeout(resolve, 0))

		expect($(table.element).find('#VueTables__born-filter').data('daterangepicker')).toBeTruthy()
		// the old picker's markup was removed rather than left behind
		expect(pickers()).toBe(before)
	})
})
