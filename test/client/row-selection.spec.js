describe('Client: row selection and row index', () => {
	const selector = n => `tbody tr:nth-child(${n}) td.VueTables__select-row`
	const checked = () => wrapper.findAll('tbody input.vt-select-row').filter(input => input.element.checked).length
	const click = async (n, eventInit = {}) => {
		await wrapper.find(selector(n)).trigger('click', eventInit)
		await nextTick()
	}
	const selectedRows = () => wrapper.vm.$refs.table.selectedRows

	describe('shift + click', () => {
		beforeEach(() => {
			createWrapper({selectable: {mode: 'multiple'}, debounce: 0})
		})

		it('selects the range between two rows, both included', async () => {
			await click(2)
			await click(5, {shiftKey: true})
			expect(checked()).toBe(4)
			expect(selectedRows().map(row => row.code)).toEqual(wrapper.vm.$refs.table.filteredData.slice(1, 5).map(row => row.code))
			expect(selectedRows().length).toBe(4)
		})

		it('selects the range on a page after the first', async () => {
			wrapper.vm.setPage(2)
			await nextTick()
			await click(2)
			await click(4, {shiftKey: true})
			expect(checked()).toBe(3)
			expect(selectedRows().length).toBe(3)
		})

		it('selects the range on a page that was the first to render', async () => {
			wrapper.unmount()
			createWrapper({selectable: {mode: 'multiple'}, debounce: 0, initialPage: 2})
			await nextTick()
			await click(2)
			await click(4, {shiftKey: true})
			expect(checked()).toBe(3)
			expect(selectedRows().length).toBe(3)
		})
	})

	describe('row index', () => {
		it('is updated for the rows of the next page', async () => {
			createWrapper({debounce: 0}, null, {}, null, {name: props => `${props.row.name}#${props.index}`})
			expect(wrapper.find('tbody tr:first-child td:nth-child(2)').text()).toMatch(/#1$/)

			wrapper.vm.setPage(2)
			await nextTick()
			expect(wrapper.find('tbody tr:first-child td:nth-child(2)').text()).toMatch(/#11$/)
			expect(wrapper.find('tbody tr:nth-child(3) td:nth-child(2)').text()).toMatch(/#13$/)
		})
	})
})
