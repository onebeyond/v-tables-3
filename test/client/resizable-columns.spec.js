describe('Client: resizable columns', () => {
	const handlesPerHeading = () => wrapper.findAll('thead tr:first-child th').map(th => th.findAll('.resize-handle').length)

	it('adds a handle to every heading', async () => {
		createWrapper({resizableColumns: true, debounce: 0})
		await nextTick()
		expect(handlesPerHeading()).toEqual([1, 1, 1])
	})

	it('adds a handle to a heading added later, and none twice', async () => {
		createWrapper({resizableColumns: true, debounce: 0})
		await nextTick()
		await wrapper.setProps({columns: ['code', 'name', 'uri', 'id']})
		await nextTick()
		await nextTick()
		expect(handlesPerHeading()).toEqual([1, 1, 1, 1])
	})
})
