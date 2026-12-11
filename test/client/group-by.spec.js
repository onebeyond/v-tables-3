describe(suite + ': Row grouping', () => {


    it('can group the dataset by a specific column', (done) => {
        createWrapper({groupBy:'continent'});
        run(()=>{
            see('Africa','tbody tr:first-child');
        }, done);
    });

    it('renders the group meta slot beside the group title', (done) => {
        createWrapper({
            groupBy: 'continent',
            groupMeta: [{value: 'Africa', data: 'meta for Africa'}]
        }, null, {
            __group_meta: props => 'Meta: ' + props.data
        });

        run(() => {
            see('Meta: meta for Africa', 'tbody tr:first-child');
        }, done);
    });

    it('can sort by group when clicking on a group title', (done) => {
        createWrapper({groupBy:'continent'});

        see('Africa','tbody tr:first-child');

        click('tbody tr:first-child');

        run(()=>{
            see('Africa','tbody tr:first-child');
        }, done);

    });

    it('can make groups collapsible', async ()=>{
        createWrapper({groupBy:'continent',toggleGroups:true});
        await click('tbody tr:first-child .btn');
        see('Africa','tbody tr:first-child');
        exists('tbody tr:first-child span.glyphicon');
        not_exists('tbody tr:nth-child(2) td:nth-child(2)');
    });
});
