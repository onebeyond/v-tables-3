import fs from 'fs';
import path from 'path';
import {transformSync} from '@babel/core';
import {parse, compileTemplate} from 'vue/compiler-sfc';

const templatesDir = path.resolve(__dirname, '../../templates');
const libDir = path.resolve(__dirname, '../../lib').replace(/\\/g, '/');

export const templateFiles = () => fs.readdirSync(templatesDir).filter(file => file.endsWith('.vue'));

// the `componentsOverride` key a template is meant for: VtPerPageSelector.vue => perPageSelector
export const overrideKey = file => {
	const name = file.replace(/^Vt/, '').replace(/\.vue$/, '');
	return name.charAt(0).toLowerCase() + name.slice(1);
};

// Compiles one of the single file components in templates/ into a component object.
// The templates are examples for consumers, who import the library by its package name, so
// those imports are pointed at lib/ (what the specs test) instead of at compiled/.
export default function loadTemplate(file) {
	const filename = path.join(templatesDir, file);
	const {descriptor, errors} = parse(fs.readFileSync(filename, 'utf8'), {filename});

	if (errors.length) throw errors[0];

	const template = compileTemplate({source: descriptor.template.content, filename, id: file});

	if (template.errors.length) throw new Error(`${file}: ${template.errors[0].message || template.errors[0]}`);

	const script = descriptor.script ? descriptor.script.content : 'export default {}';

	const source = script.replace('export default', 'const __component =')
		+ '\n' + template.code
		+ '\n__component.render = render;\nexport default __component;'

	const {code} = transformSync(source.replace(/(['"])@onebeyond\/v-tables-3\/compiled\//g, `$1${libDir}/`), {
		filename,
		babelrc: false,
		configFile: false,
		presets: [['@babel/preset-env', {targets: {node: 'current'}, modules: 'commonjs'}]]
	});

	const module = {exports: {}};

	new Function('require', 'module', 'exports', code)(require, module, module.exports);

	return module.exports.default;
}
