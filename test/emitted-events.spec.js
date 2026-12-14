// Vue 3 warns (in dev builds) when a component emits an event that its `emits` option doesn't declare.
// This fires every event the tables dispatch and checks that none of them triggers that warning.
const dispatch = require('../lib/methods/dispatch');
const {EventBus} = require('../lib/index.js');

describe(suite + ': Emitted events', () => {

    const isClient = source === 'client';
    const wait = () => isClient ? nextTick() : new Promise(resolve => moxios.wait(resolve));

    let warn;
    let warnings;
    const undeclaredWarnings = () => warnings.filter(message => /emitted event/.test(message));

    beforeEach(() => {
        warnings = [];
        warn = console.warn;
        console.warn = (...args) => warnings.push(String(args[0]));
    });

    afterEach(() => {
        console.warn = warn;
    });

    // the tables are mounted by the global `beforeEach`, before the warnings are being collected
    const mountTable = options => {
        try { wrapper.unmount(); } catch (e) {}
        createWrapper({debounce: 0, resizableColumns: false, ...options});
    };

    it('does warn about an event that is not declared (guards this spec against passing vacuously)', async () => {
        mountTable({});
        await wait();
        vm().$emit('some-undeclared-event');

        expect(undeclaredWarnings().length).toBe(1);
    });

    it('declares every event the table dispatches', async () => {
        const childRow = require('./setup/ChildRow.js').default;

        mountTable({filterByColumn: true, selectable: {mode: 'multiple'}, childRow});
        await wait(); // loading, loaded

        const columnListener = [];
        await wrapper.setProps({'onFilter::name': value => columnListener.push(value)});

        // pagination
        vm().setPage(2);
        await wait();

        // limit
        vm().setLimit(25);
        await wait();

        // sorted
        await wrapper.find('th.VueTables__sortable').trigger('click');
        await wait();

        // filter, and filter::name
        await type('[name="vf__name"]', 'a');
        await wait();

        // select
        await wrapper.find('tbody tr:first-child td.VueTables__select-row').trigger('click');
        await wait();

        // row-click
        await wrapper.find('tbody tr:first-child').trigger('click');
        await wait();

        // mounted_child_row (emitted by the child row component)
        await wrapper.find('tbody tr:first-child .VueTables__child-row-toggler').trigger('click');
        await wait();

        // input and update (editable cells)
        const table = vm().$refs.table;
        const row = isClient ? table.data[0] : table.tableData[0];
        table._updateValue(row, 'name')('edited');

        if (!isClient) {
            // error
            moxios.stubs.reset();
            moxios.stubRequest(/get\-data.*/, {status: 500});
            vm().refresh();
            await wait();
        }

        const emitted = Object.keys(wrapper.emitted());
        const expected = ['loading', 'loaded', 'pagination', 'limit', 'sorted', 'filter', 'select', 'row-click', 'mounted_child_row', 'input', 'update'];
        if (!isClient) expected.push('error');

        // every event was really fired...
        expected.forEach(event => expect(emitted).toContain(event));
        expect(columnListener.length).toBeGreaterThan(0);

        // ...and none of them was reported as undeclared
        expect(undeclaredWarnings()).toEqual([]);
    });

    describe('filter::<column> events', () => {

        it('reach the listener of the parent, the same way $emit would deliver them', async () => {
            mountTable({filterByColumn: true});
            await wait();

            const calls = [];
            await wrapper.setProps({'onFilter::name': value => calls.push(value)});
            await type('[name="vf__name"]', 'ab');
            await wait();

            expect(calls).toEqual(['ab']);
            expect(undeclaredWarnings()).toEqual([]);
        });

        it('are also sent over the event bus', async () => {
            mountTable({filterByColumn: true});
            await wait();

            const calls = [];
            const listener = value => calls.push(value);
            EventBus.on(`vue-tables.${source}.filter::name`, listener);

            try {
                await type('[name="vf__name"]', 'ab');
                await wait();
            } finally {
                EventBus.off(`vue-tables.${source}.filter::name`, listener);
            }

            expect(calls).toEqual(['ab']);
        });

        it('find a listener for a hyphenated column the way templates compile it', () => {
            const calls = [];
            const parent = {$attrs: {'onFilter::firstName': value => calls.push(value)}, $emit() { throw new Error('must not use $emit') }};

            dispatch.call({$parent: parent}, 'filter::first-name', 'x');

            expect(calls).toEqual(['x']);
        });

        it('call every listener when there are several', () => {
            const calls = [];
            const parent = {$attrs: {'onFilter::name': [() => calls.push(1), () => calls.push(2)]}};

            dispatch.call({$parent: parent}, 'filter::name', 'x');

            expect(calls).toEqual([1, 2]);
        });

        it('do nothing when nobody listens', () => {
            dispatch.call({$parent: {$attrs: {}}}, 'filter::name', 'x');
        });

    });

    it('still delivers the declared events with $emit', () => {
        const emitted = [];
        const parent = {$attrs: {}, $emit: (event, payload) => emitted.push([event, payload])};

        dispatch.call({$parent: parent}, 'filter', 'x');

        expect(emitted).toEqual([['filter', 'x']]);
    });

});
