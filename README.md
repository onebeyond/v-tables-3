# v-tables-3

Data table components for Vue 3, with a client table (the data is in memory) and a server table (the data is
fetched from a URL). Both support sorting, filtering (global and per column), pagination, child rows, row
grouping, row selection, editable cells and more, and come with Bootstrap 3, Bootstrap 4, Bulma and Tailwind themes.

This is a port of [vue-tables-2](https://github.com/matfish2/vue-tables-2) by Matanya Fishaimer to Vue 3.

## Installation

The package isn't published to the npm registry under its own name yet, so install it from this repository:

```shell
npm install github:onebeyond/v-tables-3#vue3
```

It needs Vue 3 and is compiled for Chrome 87, Edge 88, Firefox 78 and Safari 14 or newer.

## Usage

```js
import {createApp} from 'vue'
import {ClientTable, ServerTable} from 'v-tables-3'

const app = createApp(App)

// install(app, globalOptions, theme = 'bootstrap3', componentsOverride = {}, themeOverride = {})
app.use(ClientTable, {}, 'bootstrap4')
app.use(ServerTable, {}, 'bootstrap4')
```

This registers the `v-client-table` and `v-server-table` components:

```vue
<v-client-table :columns="columns" :data="rows" :options="options"/>

<v-server-table :columns="columns" url="/people" :options="options"/>
```

```js
const columns = ['id', 'name']
const rows = [{id: 1, name: 'Ada'}, {id: 2, name: 'Grace'}]
const options = {perPage: 10, sortable: ['name']}
```

The themes are `bootstrap3`, `bootstrap4`, `bulma` and `tailwind`. `globalOptions` apply to every table, and each
table's `options` prop is merged over them.

### Optional dependencies

These aren't bundled. The table looks for them as globals when it needs them:

- **Server table requests:** the server table fetches with a global `axios`, `$http` (vue-resource) or jQuery,
  whichever it finds, or with your own function passed as the `requestFunction` option.
- **Dates:** date columns use a global `moment`, and date filters also need jQuery and daterangepicker.

## Customising

### Components

Every part of the table can be replaced by passing your own component under `componentsOverride`, keyed by the
component's name: `dataTable`, `table`, `tableHead`, `headingsRow`, `tableHeading`, `sortControl`, `filtersRow`,
`textFilter`, `listFilter`, `dateFilter`, `genericFilter`, `tableBody`, `tableRow`, `tableCell`, `groupRow`,
`childRow`, `childRowToggler`, `noResultsRow`, `rowSelector`, `perPageSelector`, `pagination`,
`dropdownPagination` and `columnsDropdown`.

```js
import MyPagination from './MyPagination.vue'

app.use(ClientTable, {}, 'bootstrap4', {pagination: MyPagination})
```

An override declares a single prop, `props: ['props']`, which holds what the default component would have used:
the theme, the options, the table's methods and the like.

The [`templates/`](templates) folder has a working single file component for each one, which you can copy and
change. They're covered by the test suite, so they are kept in step with the library.

### Theme

The fourth argument to `install` is merged over the theme's CSS classes, for example
`{pagination: {...}}` or `{input: 'my-input'}`. The theme files in [`lib/themes`](lib/themes) show every key.

### Child row toggler

The toggler is an empty `span`, so the table ships no stylesheet for it. This is a minimal one to start from:

```css
.VueTables__child-row-toggler {
  width: 16px;
  height: 16px;
  line-height: 16px;
  display: block;
  margin: auto;
  text-align: center;
}

.VueTables__child-row-toggler--closed::before {
  content: "+";
}

.VueTables__child-row-toggler--open::before {
  content: "-";
}
```

## Documentation

The options, events and slots are described in the [vue-tables-2 documentation](https://matanya.gitbook.io/vue-tables-2/).
That documentation was written for Vue 2, so where it disagrees with this package, the source in
[`lib`](lib) and the specs in [`test`](test) are authoritative.

## Development

This repository pins Node with [Volta](https://volta.sh) (`package.json` has the version) and requires Node 26 or newer.

```shell
npm ci
npm test          # client and server specs
npm run compile   # regenerates compiled/ from lib/
```

`compiled/` is the published entry point and is committed, so run `compile` and commit its output after changing `lib/`.

## License

[MIT](LICENSE)
