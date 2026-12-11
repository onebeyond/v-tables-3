// The files in templates/ are examples that consumers copy and pass to `componentsOverride`.
// They aren't compiled with the library, so these specs are what keeps them working: every one must
// compile, and the ones a table can render here are installed as overrides and exercised.
import {mount} from '@vue/test-utils';
import {h, nextTick} from 'vue';
import clone from 'lodash.clonedeep';
import install from '../../lib/v-client-table';
import data from '../setup/example-data';
import loadTemplate, {templateFiles, overrideKey} from '../setup/load-template';

const childRow = {
	props: ['data'],
	render() {
		return h('div', 'Child ' + this.data.code);
	}
};

describe('Client: component override templates', () => {

	templateFiles().forEach(file => {
		it(`${file} compiles`, () => {
			expect(typeof loadTemplate(file).render).toBe('function');
		});
	});

	it('has a template for every component that can be overridden', () => {
		const keys = templateFiles().map(overrideKey).sort();

		expect(keys).toEqual(['childRow', 'childRowToggler', 'columnsDropdown', 'dataTable', 'dateFilter', 'dropdownPagination',
			'filtersRow', 'genericFilter', 'groupRow', 'headingsRow', 'listFilter', 'noResultsRow', 'pagination', 'perPageSelector',
			'rowSelector', 'sortControl', 'table', 'tableBody', 'tableCell', 'tableHead', 'tableHeading', 'tableRow', 'textFilter'].sort());
	});

	// Mounts a table with just the given templates installed as overrides, so that a broken template
	// can't take the others down with it, and records which of them rendered
	const mountTable = ({options = {}, columns = ['code', 'name', 'uri'], rows = clone(data), slots = {}} = {}, keys) => {
		const used = new Set();
		const warnings = [];
		const overrides = {};

		templateFiles().filter(file => keys.includes(overrideKey(file))).forEach(file => {
			const component = loadTemplate(file);

			overrides[overrideKey(file)] = {
				...component,
				mixins: [...(component.mixins || []), {mounted() { used.add(overrideKey(file)); }}]
			};
		});

		let component;
		install({component(name, comp) { component = comp; }}, {}, 'bootstrap3', overrides);

		const table = mount(component, {
			props: {
				name: 'client',
				columns,
				data: rows,
				options: {debounce: 0, resizableColumns: false, ...options}
			},
			slots,
			global: {
				config: {
					warnHandler: message => {
						// the per column `filter::<column>` events can't be declared in `emits`
						if (!/emitted event/.test(message)) warnings.push(message.split('\n')[0]);
					}
				}
			}
		});

		return {table, used, warnings};
	};

	const firstRow = table => table.find('tbody tr').text();
	const rowCount = table => table.findAll('tbody tr').length;

	// Each override is tried on its own in a table set up so that it renders: it must render,
	// do its job when used, and not log a Vue warning
	const scenario = (title, config, keys, run) => {
		keys.forEach(key => {
			it(`${key}: ${title}`, async () => {
				const {table, used, warnings} = mountTable(config, [key]);

				try {
					await nextTick();

					if (run) await run(table);

					expect(used.has(key)).toBe(true);
					expect(warnings).toEqual([]);
				} finally {
					table.unmount();
				}
			});
		});
	};

	scenario('renders the basic table, pages and changes the page size',
		{}, ['dataTable', 'table', 'tableHead', 'headingsRow', 'tableHeading', 'tableBody', 'tableRow', 'tableCell',
			'genericFilter', 'perPageSelector', 'pagination', 'sortControl'],
		async table => {
			expect(rowCount(table)).toBe(10);
			expect(table.find('thead th').text()).toContain('Code');
			expect(table.find('tbody tr td').text()).toBe('ZW');

			const before = firstRow(table);

			await table.find('.VuePagination ul li:nth-child(4) button').trigger('click');
			expect(firstRow(table)).not.toBe(before);

			const select = table.find('.VueTables__limit-field select');
			select.element.value = '25';
			await select.trigger('change');
			expect(rowCount(table)).toBe(25);
		});

	const marker = name => () => h('div', {class: 'slot-' + name});
	const slotNames = ['beforeFilter', 'afterFilter', 'afterFilterWrapper', 'beforeLimit', 'afterLimit', 'beforeTable', 'afterTable',
		'beforeBody', 'afterBody', 'prependHead', 'prependBody', 'appendBody'];

	scenario('renders the slots it is given',
		{slots: slotNames.reduce((slots, name) => ({...slots, [name]: marker(name)}), {})},
		['dataTable', 'table', 'tableHead', 'tableBody'],
		async table => {
			slotNames.forEach(name => expect([name, table.find('.slot-' + name).exists()]).toEqual([name, true]));
		});

	scenario('filters by column',
		{
			columns: ['id', 'name', 'code', 'uri'],
			options: {
				filterByColumn: true,
				listColumns: {id: [{id: 242, text: 'Western Sahara'}, {id: 245, text: 'Zimbabwe'}]}
			}
		},
		['filtersRow', 'textFilter', 'listFilter'],
		async table => {
			const text = table.find('.VueTables__filters-row input[name="vf__name"]');
			text.element.value = 'Zimb';
			await text.trigger('keyup');
			expect(rowCount(table)).toBe(1);
			expect(firstRow(table)).toContain('Zimbabwe');

			text.element.value = '';
			await text.trigger('keyup');

			const list = table.find('.VueTables__filters-row select[name="vf__id"]');
			list.element.value = '242';
			await list.trigger('change');
			expect(rowCount(table)).toBe(1);
			expect(firstRow(table)).toContain('Western Sahara');
		});

	scenario('pages through the dropdown',
		{options: {pagination: {dropdown: true}}},
		['dropdownPagination'],
		async table => {
			const before = firstRow(table);
			const select = table.find('select.dropdown-pagination');
			select.element.value = '2';
			await select.trigger('change');
			expect(firstRow(table)).not.toBe(before);
		});

	scenario('toggles columns',
		{options: {columnsDropdown: true}},
		['columnsDropdown'],
		async table => {
			expect(table.findAll('thead tr:first-child th').length).toBe(3);

			await table.find('.VueTables__columns-dropdown button').trigger('click');
			await table.find('.VueTables__columns-dropdown li:last-child a').trigger('click');

			expect(table.findAll('thead tr:first-child th').length).toBe(2);
		});

	scenario('opens a child row',
		{options: {childRow}},
		['childRowToggler', 'childRow'],
		async table => {
			await table.find('tbody tr td:first-child span').trigger('click');
			expect(table.find('tbody tr:nth-child(2)').text()).toContain('Child ZW');
		});

	scenario('groups rows',
		{options: {groupBy: 'continent'}},
		['groupRow']);

	scenario('shows the no results row when there is no data',
		{rows: []},
		['noResultsRow']);

	scenario('selects a row',
		{options: {selectable: {mode: 'single'}}},
		['rowSelector'],
		async table => {
			const radio = table.find('tbody tr td.VueTables__select-row input');
			await table.find('tbody tr td.VueTables__select-row').trigger('click');
			expect(radio.element.checked).toBe(true);
		});
});
