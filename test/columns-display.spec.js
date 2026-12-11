describe(suite + ': Columns Display', () => {

    var dropdown = '.VueTables__columns-dropdown';

    beforeEach(async ()=>{
        await setOptions({
            columnsDropdown: true
        });
    });

    it('can optionally add a columns display dropdown', async () => {

        await setOptions({
            columnsDropdown: false
        });

        not_exists(dropdown);

        await setOptions({
            columnsDropdown: true
        });

        exists(dropdown);
    });

    it('Toggles the dropdown', async ()=>{

        expect(vm().$refs.table.displayColumnsDropdown).toBe(false);

        await click('.dropdown-toggle');

        expect(vm().$refs.table.displayColumnsDropdown).toBe(true);

    });


    it('Checks all columns by default', ()=>{
        var els = getCheckboxes();

        els.forEach(el => {
            expect(el.element.checked).toBe(true);
        });

    });

    it('can toggle columns', async ()=>{
        var els = getCheckboxes();

        see('Code','table thead tr:first-child th:first-child');
        count('table thead tr:first-child th',3);

        await toggleColumn(1);

        var first = els.shift();

        expect(first.element.checked).toBe(false);

        els.forEach(el => {
            expect(el.element.checked).toBe(true);
        });

        not_see('Code','table thead tr:first-child th:first-child');
        see('Name','table thead tr:first-child th:first-child');
        count('table thead tr:first-child th',2);

        await toggleColumn(1);

        see('Code','table thead tr:first-child th:first-child');
        count('table thead tr:first-child th',3);

    });

    it('When a column is hidden it does NOT pass the filter value to the next column (Regression test for #529)', async ()=>{
        createWrapper({
            filterByColumn:true,
            debounce:0,
            columnsDropdown:true
        });

        await enterQuery('code','[name=vf__code]', 'ZW','UI');
        see('Code','table thead tr:first-child th:first-child');
        expect(wrapper.find('table thead tr:nth-child(2) th:first-child input').element.value).toEqual('ZW');
        await toggleColumn(1);
        // the filter values are refreshed in the tick after the columns change
        await nextTick();
        expect(wrapper.find('table thead tr:nth-child(2) th:first-child input').element.name).toEqual('vf__name');
        expect(wrapper.find('table thead tr:nth-child(2) th:first-child input').element.value).not.toEqual('ZW');
    })

    it('disables the checked checkbox when only one column remains', async () => {
        await toggleColumn(1);
        await toggleColumn(2);

        var els = getCheckboxes();

        expect(els[2].element.disabled).toBe(true);

        els[2].element.disabled = false;

        await toggleColumn(3);

        count('table thead tr:first-child th',1);

    });

    it('can hide some columns on init: whitelist', (done)=>{
        setOptions({
            visibleColumns:['code','name']
        });

        run(function() {
            count('table tbody tr:first-child td', 2);
        }, done);

    });


    it('can hide some columns on init: blacklist', (done)=>{
        setOptions({
            hiddenColumns:['code','name']
        });

        run(function() {
            count('table tbody tr:first-child td', 1);
        }, done);

    });

});

function getCheckboxes() {
    return wrapper.find('ul.dropdown-menu').findAll('input');
}

function toggleColumn(num) {
    return click(`ul.dropdown-menu li:nth-child(${num}) a`);
}
