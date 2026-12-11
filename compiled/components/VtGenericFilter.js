"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _vue = require("vue");
var _RLGenericFilter = _interopRequireDefault(require("./renderless/RLGenericFilter"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  name: 'VtGenericFilter',
  inject: ['setRef'],
  components: {
    RLGenericFilter: _RLGenericFilter.default
  },
  setup() {
    const filter = (0, _vue.ref)(null);
    return {
      filter
    };
  },
  mounted() {
    this.setRef('genericFilter', this.$refs.filter);
  },
  render() {
    return (0, _vue.h)(_RLGenericFilter.default, {}, {
      default: function (props) {
        return props.override ? (0, _vue.h)(props.override, {
          props: (0, _omit.default)(props)
        }) : (0, _vue.createVNode)("div", {
          "class": "VueTables__search-field"
        }, [(0, _vue.createVNode)("label", {
          "for": `VueTables__search_${props.id}`,
          "class": props.theme.label
        }, [props.display("filter")]), (0, _vue.createVNode)("input", {
          "class": `VueTables__search__input ${props.theme.input} ${props.theme.small}`,
          "ref": "filter",
          "type": "text",
          "placeholder": props.display('filterPlaceholder'),
          "onKeyup": props.search(props.opts.debounce),
          "id": `VueTables__search_${props.id}`,
          "autocomplete": "off"
        }, null)]);
      }
    });
  },
  methods: {
    focus() {
      this.$refs.filter.focus();
    },
    blur() {
      this.$refs.filter.blur();
    }
  }
};