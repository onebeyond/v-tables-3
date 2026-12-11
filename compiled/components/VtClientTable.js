"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = _default;
var _vue = require("vue");
var _VtPerPageSelector = _interopRequireDefault(require("./VtPerPageSelector"));
var _VtTable = _interopRequireDefault(require("./VtTable"));
var _VtPagination = _interopRequireDefault(require("./VtPagination"));
var _VtDropdownPagination = _interopRequireDefault(require("./VtDropdownPagination"));
var _VtGenericFilter = _interopRequireDefault(require("./VtGenericFilter"));
var _VtColumnsDropdown = _interopRequireDefault(require("./VtColumnsDropdown"));
var _VtPaginationCount = _interopRequireDefault(require("./VtPaginationCount"));
var _Observer = _interopRequireDefault(require("./Observer"));
var _emittedEvents = _interopRequireDefault(require("../helpers/emitted-events"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _default(RLClientTable) {
  return {
    name: 'VtClientTable',
    emits: _emittedEvents.default.concat(['update', 'input']),
    components: {
      VtPerPageSelector: _VtPerPageSelector.default,
      VtTable: _VtTable.default,
      VtPagination: _VtPagination.default,
      VtDropdownPagination: _VtDropdownPagination.default,
      VtColumnsDropdown: _VtColumnsDropdown.default,
      VtGenericFilter: _VtGenericFilter.default,
      RLClientTable,
      VtPaginationCount: _VtPaginationCount.default
    },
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
    methods: {
      setLoadingState(isLoading) {
        this.$refs.table.loading = isLoading;
      },
      setFilter(val) {
        this.$refs.table.setFilter(val);
      },
      setPage(val) {
        this.$refs.table.setPage(val);
      },
      setOrder(column, asc) {
        this.$refs.table.setOrder(column, asc);
      },
      setLimit(limit) {
        this.$refs.table.setLimit(limit);
      },
      toggleChildRow(rowId) {
        this.$refs.table.toggleChildRow(rowId);
      },
      getOpenChildRows() {
        let rows = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
        return this.$refs.table.getOpenChildRows(rows);
      },
      resetQuery() {
        this.$refs.table.resetQuery();
      },
      setCustomFilters(params) {
        let sendRequest = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        return this.$refs.table.setCustomFilters(params, sendRequest);
      },
      downloadCsv() {
        let filename = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'table.csv';
        return this.$refs.table.downloadCsv(filename);
      }
    },
    computed: {
      filteredData() {
        return this.$refs.table.filteredData;
      },
      allFilteredData() {
        return this.$refs.table.allFilteredData;
      },
      filtersCount() {
        return this.$refs.table.filtersCount;
      }
    },
    provide() {
      return {
        slots: () => this.$slots
      };
    },
    model: {
      prop: "data"
    },
    setup() {
      const tablewrapper = (0, _vue.ref)(null);
      return {
        tablewrapper
      };
    },
    render() {
      return (0, _vue.h)(RLClientTable, {
        data: this.data,
        columns: this.columns,
        name: this.name,
        options: this.options,
        ref: 'table'
      }, {
        default: function (props) {
          return props.override ? (0, _vue.h)(props.override, {
            props: (0, _omit.default)(props, 'override')
          }) : (0, _vue.createVNode)("div", {
            "class": "VueTables VueTables--" + props.source
          }, [(0, _vue.createVNode)("div", {
            "class": props.theme.row
          }, [(0, _vue.createVNode)("div", {
            "class": props.theme.column
          }, [!props.opts.filterByColumn && props.opts.filterable ? (0, _vue.createVNode)("div", {
            "class": `${props.theme.field} ${props.theme.inline} ${props.theme.left} VueTables__search`
          }, [props.slots.beforeFilter ? props.slots.beforeFilter() : '', (0, _vue.h)(_VtGenericFilter.default), props.slots.afterFilter ? props.slots.afterFilter() : '']) : '', props.slots.afterFilterWrapper ? props.slots.afterFilterWrapper() : '', (props.perPageValues.length > 1 || props.opts.alwaysShowPerPageSelect) && !props.opts.pagination.virtual ? (0, _vue.createVNode)("div", {
            "class": `${props.theme.field} ${props.theme.inline} ${props.theme.right} VueTables__limit`
          }, [props.slots.beforeLimit ? props.slots.beforeLimit() : '', (0, _vue.h)(_VtPerPageSelector.default), props.slots.afterLimit ? props.slots.afterLimit() : '']) : '', props.opts.pagination.dropdown && props.totalPages > 1 ? (0, _vue.createVNode)("div", {
            "class": "VueTables__pagination-wrapper"
          }, [(0, _vue.createVNode)("div", {
            "class": `${props.theme.field} ${props.theme.inline} ${props.theme.right} VueTables__dropdown-pagination`
          }, [(0, _vue.h)(_VtDropdownPagination.default)])]) : '', props.opts.columnsDropdown ? (0, _vue.createVNode)("div", {
            "class": `VueTables__columns-dropdown-wrapper ${props.theme.right} ${props.theme.dropdown.container}`
          }, [(0, _vue.h)(_VtColumnsDropdown.default)]) : ''])]), props.slots.beforeTable ? props.slots.beforeTable() : '', (0, _vue.createVNode)("div", {
            "class": "table-responsive VueTables__wrapper",
            "ref": "tablewrapper"
          }, [(0, _vue.h)(_VtTable.default), props.opts.pagination.virtual ? (0, _vue.h)(_Observer.default, {
            onIntersect: () => {
              props.setPage(props.page + 1);
            }
          }) : '']), props.slots.afterTable ? props.slots.afterTable() : '', props.opts.pagination.virtual || !props.opts.pagination.show ? '' : (0, _vue.h)(_VtPagination.default), props.opts.pagination.virtual || props.opts.pagination.dropdown ? (0, _vue.h)(_VtPaginationCount.default) : '']);
        }
      });
    }
  };
}