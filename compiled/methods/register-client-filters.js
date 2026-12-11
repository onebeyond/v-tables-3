"use strict";

var _bus = _interopRequireDefault(require("../bus"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
module.exports = function () {
  var event = 'vue-tables';
  if (this.name) event += '.' + this.name;
  this.opts.customFilters.forEach(filter => {
    _bus.default.on(`${event}.filter::${filter.name}`, value => {
      this.setPage(1);
      this.customQueries[filter.name] = value;
      this.updateState('customQueries', this.customQueries);
    });
  });
};