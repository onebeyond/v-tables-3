"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _vue = require("vue");
var _RLRowSelector = _interopRequireDefault(require("./renderless/RLRowSelector"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  name: 'VtRowSelector',
  components: {
    RLRowSelector: _RLRowSelector.default
  },
  render() {
    return (0, _vue.h)(_RLRowSelector.default, {}, {
      default: function (props) {
        return props.override ? (0, _vue.h)(props.override, {
          props: (0, _omit.default)(props)
        }) : (0, _vue.createVNode)("td", {
          "class": `VueTables__select-row VueTables__select-single ${props.tdClass}`,
          "onClick": e => props.toggleRow(e, props.row, props.index, props.disabled)
        }, [(0, _vue.createVNode)("input", {
          "type": props.type,
          "name": "selected_row[]",
          "class": "vt-select-row",
          "disabled": props.disabled,
          "checked": props.selected
        }, null)]);
      }
    });
  }
};