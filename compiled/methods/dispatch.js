"use strict";

var _bus = _interopRequireDefault(require("../bus"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
module.exports = function (event, payload) {
  this.$parent.$emit(event, payload);
  _bus.default.emit(`vue-tables.${event}`, payload);
  if (this.name) {
    _bus.default.emit(`vue-tables.${this.name}.${event}`, payload);
  }
};