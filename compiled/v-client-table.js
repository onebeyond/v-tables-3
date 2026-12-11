"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = install;
var _vuex = _interopRequireDefault(require("./state/vuex"));
var _normal = _interopRequireDefault(require("./state/normal"));
var _vue = require("vue");
var _merge = _interopRequireDefault(require("merge"));
var _data = _interopRequireDefault(require("./state/data"));
var _resizeableColumns = _interopRequireDefault(require("./helpers/resizeable-columns"));
var _VtClientTable = _interopRequireDefault(require("./components/VtClientTable"));
var _table = _interopRequireDefault(require("./table"));
var _themes = _interopRequireDefault(require("./themes/themes"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var data = require("./mixins/data");
var created = require("./mixins/created");
var provide = require("./mixins/provide");
function install(app, globalOptions) {
  let theme = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "bootstrap3";
  let componentsOverride = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  let themeOverride = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
  var useVuex = false;
  var client = _merge.default.recursive(true, (0, _table.default)(), {
    name: "r-l-client-table",
    render: require('./components/renderless/RLDataTable'),
    provide,
    props: {
      columns: {
        type: Array,
        required: true
      },
      data: {
        type: Array,
        required: true
      },
      name: {
        type: String,
        required: false
      },
      options: {
        type: Object,
        required: false,
        default: function () {
          return {};
        }
      }
    },
    created: function () {
      created(this);
      if (this.opts.toMomentFormat) this.transformDateStringsToMoment();
      if (!this.vuex) {
        this.initOrderBy();
        this.query = this.initQuery();
        this.customQueries = this.initCustomFilters();
      }
    },
    mounted: function () {
      this._setFiltersDOM(this.query);
      if (this.opts.resizableColumns) {
        (0, _resizeableColumns.default)(this.refs.table, this.hasChildRow, this.opts.childRowTogglerFirst, this.resizableColumns, this.opts.stickyHeader);
      }
      if (this.groupBy && this.groupBy.length > 1) {
        this.options.multiSorting = {};
        this.options.multiSorting[this.groupBy[0]] = [{
          column: this.groupBy[1],
          matchDir: true
        }];
      }
      if (!this.vuex) {
        this.registerClientFilters();
        if (this.options.initialPage) this.setPage(this.options.initialPage);
      }
      if (this.groupBy && !this.orderBy) {
        this.orderBy.column = this.groupBy[0];
      }
      this.loadState();
      if (this.hasDateFilters()) {
        this.initDateFilters();
      }

      // listen for data being removed
      // and nav to last page if current page is greater than total pages
      // (watch the length, not `data` itself: a Vue 3 watcher on an array only fires when the
      // array is replaced, not when rows are removed in place, and a deep watch would walk every row).
      // `count` (and so `totalPages`) is only refreshed when `filteredData` is evaluated during
      // render, so run after the render to see the new total
      this.$watch(() => this.data.length, () => {
        if (this.page > this.totalPages) {
          this.setPage(this.totalPages);
        }
      }, {
        flush: 'post'
      });
    },
    model: {
      prop: "data"
    },
    data: function () {
      var Theme = typeof theme === 'string' ? _themes.default[theme] : theme();
      return _merge.default.recursive(data(), {
        source: "client",
        loading: false,
        theme: _merge.default.recursive(Theme, themeOverride),
        globalOptions,
        // the override components are plain objects: Vue warns if they're made reactive
        componentsOverride: (0, _vue.markRaw)(componentsOverride),
        currentlySorting: {},
        time: Date.now()
      }, (0, _data.default)(useVuex, "client", this.options.initialPage));
    },
    computed: {
      q: require("./computed/q"),
      customQ: require("./computed/custom-q"),
      totalPages: require("./computed/total-pages"),
      filteredData: require("./computed/filtered-data"),
      groupBy() {
        return typeof this.opts.groupBy === 'string' ? [this.opts.groupBy] : this.opts.groupBy;
      },
      hasMultiSort() {
        return this.opts.clientMultiSorting;
      }
    },
    methods: {
      transformDateStringsToMoment: require("./methods/transform-date-strings-to-moment"),
      registerClientFilters: require("./methods/register-client-filters"),
      search: require("./methods/client-search"),
      defaultSort: require("./methods/default-sort"),
      getGroupSlot: require("./methods/get-group-slot"),
      toggleGroup(group, e) {
        e.stopPropagation();
        var i = this.collapsedGroups.indexOf(group);
        if (i >= 0) {
          this.collapsedGroups.splice(i, 1);
        } else {
          this.collapsedGroups.push(group);
        }
      },
      groupToggleIcon(group) {
        var cls = this.opts.sortIcon.base + " ";
        cls += this.collapsedGroups.indexOf(group) > -1 ? this.opts.sortIcon.down : this.opts.sortIcon.up;
        return cls;
      },
      downloadCsv() {
        let filename = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'table.csv';
        let r;
        let rows = [this.columns].concat(this.allFilteredData.map(row => {
          r = {};
          this.columns.forEach(column => {
            r[column] = row[column];
          });
          return Object.values(r);
        }));
        let csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
        let encodedUri = encodeURI(csvContent);
        let link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", filename);
        document.body.appendChild(link); // Required for FF

        link.click(); // This will download the data file
        link.remove();
      },
      loadState() {
        if (!this.opts.saveState) return;
        if (!this.storage.getItem(this.stateKey)) {
          this.initState();
          this.activeState = true;
          return;
        }
        var state = JSON.parse(this.storage.getItem(this.stateKey));
        if (this.opts.filterable) this.setFilter(state.query);
        this.setOrder(state.orderBy.column, state.orderBy.ascending);
        if (this.vuex) {
          this.commit("SET_LIMIT", state.perPage);
        } else {
          this.limit = state.perPage;
        }
        this.setPage(state.page);
        this.activeState = true;
        if (state.userControlsColumns) {
          this.userColumnsDisplay = state.userColumnsDisplay;
          this.userControlsColumns = state.userControlsColumns;
        }

        // TODO: Custom Queries
      }
    }
  });
  let state = useVuex ? (0, _vuex.default)() : (0, _normal.default)();
  client = _merge.default.recursive(client, state);
  const comp = (0, _VtClientTable.default)(client);
  app.component("v-client-table", comp);
  return comp;
}
;