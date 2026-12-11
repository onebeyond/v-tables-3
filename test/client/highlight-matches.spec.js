describe(source + ': Highlight matches', () => {

	it('highlights the filtered text in the cells', async () => {
		createWrapper({highlightMatches: true, debounce: 0});

		await type('.VueTables__search input', 'zimb');
		await nextTick();

		see('Zimb', 'tbody tr:first-child td:nth-child(2) .VueTables__highlight b');
	});
});
