import {h} from 'vue';

describe(suite + ': Templates',()=>{

	it('allows for using a component as a column template', done => {

		setOptions({
			templates:{
				uri: {
					props: ['data', 'column', 'index'],
					render() {
						return h('a', {class: 'country-link-component'}, [this.data.name + '|' + this.column + '|' + this.index]);
					}
				}
			}
		});

		run(function() {
			see('Zimbabwe|uri|1', 'a.country-link-component');
		},done);
	});

	it('allows for using jsx column templates', done => {

		setOptions({
			templates:{
				uri(h, row) {
					return <a class='country-link' href='{row.uri}'>{row.name}</a>
				}
			}
		});

		run(function() {
			exists('a.country-link');
		},done);
	});
});
