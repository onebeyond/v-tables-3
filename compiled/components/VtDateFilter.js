"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _vue = require("vue");
var _RLDateFilter = _interopRequireDefault(require("./renderless/RLDateFilter"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  name: 'VtDateFilter',
  inject: ['setFilterRef'],
  props: ['column'],
  components: {
    RLDateFilter: _RLDateFilter.default
  },
  setup() {
    const filter = (0, _vue.ref)(null);
    return {
      filter
    };
  },
  mounted() {
    this.setFilterRef(this.column, this.$refs.filter);
  },
  render() {
    return (0, _vue.h)(_RLDateFilter.default, {
      column: this.column
    }, {
      default: props => {
        return props.override ? (0, _vue.h)(props.override, {
          props: (0, _omit.default)(props)
        }) : (0, _vue.createVNode)("div", {
          "class": "VueTables__date-filter",
          "ref": "filter",
          "id": 'VueTables__' + this.column + '-filter'
        }, [(0, _vue.createVNode)("span", {
          "class": "VueTables__filter-placeholder"
        }, [props.placeholder])]);
      }
    });
  }
};