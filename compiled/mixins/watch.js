"use strict";

var _resizeableColumns = _interopRequireDefault(require("../helpers/resizeable-columns"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
module.exports = {
  // a heading added later needs its resize handle
  columns() {
    if (this.opts.resizableColumns) {
      this.$nextTick(() => {
        (0, _resizeableColumns.default)(this.refs.table, this.hasChildRow, this.opts.childRowTogglerFirst, this.resizableColumns, this.opts.stickyHeader);
      });
    }
  }
};