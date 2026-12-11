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
var _Observer = _interopRequireDefault(require("./Observer"));
var _VtPaginationCount = _interopRequireDefault(require("./VtPaginationCount"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
var _emittedEvents = _interopRequireDefault(require("../helpers/emitted-events"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _default(RLServerTable) {
  return {
    name: 'VtServerTable',
    emits: _emittedEvents.default,
    components: {
      VtPerPageSelector: _VtPerPageSelector.default,
      VtTable: _VtTable.default,
      VtPagination: _VtPagination.default,
      VtDropdownPagination: _VtDropdownPagination.default,
      VtColumnsDropdown: _VtColumnsDropdown.default,
      VtGenericFilter: _VtGenericFilter.default,
      VtPaginationCount: _VtPaginationCount.default,
      Observer: _Observer.default
    },
    props: {
      columns: {
        type: Array,
        required: true
      },
      url: {
        type: String,
        required: false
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
    computed: {
      customQueries: {
        get() {
          return this.$refs.table.customQueries;
        },
        set(val) {
          this.$refs.table.customQueries = val;
        }
      },
      data() {
        return this.$refs.table.tableData;
      },
      selectedRows() {
        return this.$refs.table.selectedRows;
      }
    },
    methods: {
      refresh() {
        this.$refs.table.refresh();
      },
      getData() {
        return this.$refs.table.getData();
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
      getResponseData(response) {
        return this.$refs.table.getResponseData(response);
      },
      resetQuery() {
        this.$refs.table.resetQuery();
      },
      resetSelectedRows() {
        this.$refs.table.resetSelectedRows();
      },
      selectRow(id) {
        return this.$refs.table.selectRow(id);
      },
      unselectRow(id) {
        return this.$refs.table.unselectRow(id);
      },
      selectRows(ids) {
        return this.$refs.table.selectRows(ids);
      },
      unselectRows(ids) {
        return this.$refs.table.unselectRows(ids);
      },
      toggleRow(id) {
        return this.$refs.table.toggleRow(id);
      },
      selectAllRows() {
        return this.$refs.table.selectAllRows();
      },
      getRequestParams() {
        return this.$refs.table.getRequestParams();
      },
      setRequestParams(params) {
        let sendRequest = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
        return this.$refs.table.setRequestParams(params, sendRequest);
      },
      setCustomFilters(params) {
        let sendRequest = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
        return this.$refs.table.setCustomFilters(params, sendRequest);
      },
      resetCustomFilters: require('../methods/reset-custom-filters')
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
      return (0, _vue.h)(RLServerTable, {
        url: this.url,
        columns: this.columns,
        name: this.name,
        options: this.options,
        ref: 'table'
      }, {
        default: function (props) {
          return props.override ? (0, _vue.h)(props.override, {
            props: (0, _omit.default)(props)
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
            "ref": "tablewrapper",
            "style": props.styles()
          }, [(0, _vue.h)(_VtTable.default), props.opts.pagination.virtual && !props.loading ? (0, _vue.h)(_Observer.default, {
            onIntersect: () => {
              props.setPage(props.page + 1);
            }
          }) : '']), props.slots.afterTable ? props.slots.afterTable() : '', props.opts.pagination.virtual || !props.opts.pagination.show ? '' : (0, _vue.h)(_VtPagination.default), props.opts.pagination.virtual || props.opts.pagination.dropdown ? (0, _vue.h)(_VtPaginationCount.default) : '']);
        }
      });
    }
  };
}