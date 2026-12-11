"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = _default;
var _merge = _interopRequireDefault(require("merge"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _default(source) {
  let page = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  let data = {
    activeState: false,
    userColumnsDisplay: [],
    userControlsColumns: false,
    displayColumnsDropdown: false,
    selectedRows: [],
    collapsedGroups: []
  };
  data = (0, _merge.default)(data, {
    count: 0,
    customQueries: {},
    query: null,
    page,
    limit: 10,
    windowWidth: typeof window !== 'undefined' ? window.innerWidth : null,
    orderBy: {
      column: false,
      ascending: true
    }
  });
  if (source == 'server') data.data = [];
  return data;
}