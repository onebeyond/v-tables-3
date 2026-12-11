"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = _default;
var _merge = _interopRequireDefault(require("merge"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _default(self) {
  let extra = self.source == 'server' ? {
    [`${self.name}/SET_DATA`](state, response) {
      var data = self.opts.responseAdapter.call(self, response);
      state.data = self.opts.pagination.virtual && state.page !== 1 ? state.data.concat(data.data) : data.data;
      state.count = parseInt(data.count);
    },
    [`${self.name}/ERROR`](state, payload) {},
    [`${self.name}/SET_COUNT`](state, count) {
      state.count = count;
    }
  } : {
    [`${self.name}/SET_COUNT`](state, count) {
      state.count = count;
    }
  };
  return _merge.default.recursive(true, {
    [`${self.name}/PAGINATE`](state, page) {
      state.page = page;
      self.updateState('page', page);
      if (self.source == 'server') self.getData();
      self.commit('PAGINATION', page);
    },
    [`${self.name}/SET_FILTER`](state, filter) {
      state.page = 1;
      self.updateState('page', 1);
      state.query = filter;
      if (self.source == 'server') {
        self.getData();
      }
    },
    [`${self.name}/PAGINATION`](state, page) {},
    [`${self.name}/SET_CUSTOM_FILTER`](state, _ref) {
      let filter = _ref.filter,
        value = _ref.value;
      state.customQueries[filter] = value;
      state.page = 1;
      self.updateState('page', 1);
      self.updateState('customQueries', state.customQueries);
      if (self.source == 'server') {
        self.getData();
      }
    },
    [`${self.name}/SET_STATE`](state, _ref2) {
      let page = _ref2.page,
        query = _ref2.query,
        customQueries = _ref2.customQueries,
        limit = _ref2.limit,
        orderBy = _ref2.orderBy;
      state.customQueries = customQueries;
      state.query = query;
      state.page = page;
      state.limit = limit;
      state.ascending = orderBy.ascending;
      state.sortBy = orderBy.column;
    },
    [`${self.name}/SET_LIMIT`](state, limit) {
      state.page = 1;
      self.updateState('page', 1);
      state.limit = limit;
      if (self.source == 'server') self.getData();
    },
    [`${self.name}/SORT`](state, _ref3) {
      let column = _ref3.column,
        ascending = _ref3.ascending;
      state.ascending = ascending;
      state.sortBy = column;
      if (self.source == 'server') self.getData();
    },
    [`${self.name}/SORTED`](state, data) {},
    [`${self.name}/ROW_CLICK`](state, row) {},
    [`${self.name}/FILTER`](state, row) {},
    [`${self.name}/LIMIT`](state, limit) {},
    [`${self.name}/INPUT`](state, payload) {},
    [`${self.name}/UPDATE`](state, payload) {},
    [`${self.name}/LOADING`](state, payload) {},
    [`${self.name}/LOADED`](state, payload) {},
    [`${self.name}/SELECT`](state, payload) {}
  }, extra);
}