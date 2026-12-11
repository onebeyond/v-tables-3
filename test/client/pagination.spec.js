import {reactive} from 'vue'
import exampleData from '../setup/example-data'

describe(suite + ': Pagination', ()=>{

	it('Changes the page in response to a user click', (done)=>{

		gotoPage(2);

		run(()=>{
			see('United States Virgin Islands','tbody tr:first-child td:nth-child(2)');
		},done);

	});

	it('Changes the page in response to a method call', (done)=>{

		vm().setPage(2);

		run(()=>{
			see('United States Virgin Islands','tbody tr:first-child td:nth-child(2)');
		},done);
	});

	it('allows for setting an initial page', (done)=>{

		createWrapper({
			initialPage:3
		});

		run(()=>{
			see('Tunisia','tbody tr:first-child td:nth-child(2)');
		}, done)
	});

	it('can use dropdown pagination', (done)=>{
		setOptions({
			pagination:{
				dropdown: true
			}
		});

		setTimeout(()=>{
		select('.dropdown-pagination', 2);
		})

		run(()=>{
			see('United States Virgin Islands','tbody tr:first-child td:nth-child(2)');
		},done,200);
	});

	it('navigates to the last page if the current page no longer has data due to dynamically removing rows (regression test for #442)', (done)=> {
		// props are not deeply reactive in Vue 3: the table only reacts to rows being removed
		// in place when the consumer's array is reactive (e.g. created with ref/reactive)
		global.wrapper.unmount();
		const rows = reactive(JSON.parse(JSON.stringify(exampleData)));
		createWrapper(undefined, null, {}, rows);

		vm().setPage(5);
		rows.splice(-25);

		run(()=>{
			see('3','.VuePagination__pagination li.active');
			count('tbody tr',5);
		},done,1000);
	});
});
