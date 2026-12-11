"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _vue = require("vue");
var _RLTextFilter = _interopRequireDefault(require("./renderless/RLTextFilter"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  name: 'VtTextFilter',
  inject: ['setFilterRef'],
  props: {
    column: {
      required: true,
      type: String
    }
  },
  components: {
    RLTextFilter: _RLTextFilter.default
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
    return (0, _vue.h)(_RLTextFilter.default, {
      column: this.column
    }, {
      default: props => {
        return props.override ? (0, _vue.h)(props.override, {
          props: (0, _omit.default)(props)
        }) : (0, _vue.createVNode)("input", {
          "ref": "filter",
          "onKeyup": props.search(props.debounce),
          "class": props.theme.input,
          "name": props.name,
          "type": "text",
          "placeholder": props.display('filterBy', {
            column: props.getHeading(this.column)
          }),
          "autocomplete": "off"
        }, null);
      }
    });
  }
};