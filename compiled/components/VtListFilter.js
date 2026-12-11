"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _vue = require("vue");
var _RLListFilter = _interopRequireDefault(require("./renderless/RLListFilter"));
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  name: 'VtListFilter',
  inject: ['setFilterRef'],
  props: ['column'],
  components: {
    RLListFilter: _RLListFilter.default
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
    return (0, _vue.h)(_RLListFilter.default, {
      column: this.column
    }, {
      default: props => {
        var options = [];
        let selected;
        props.items.map(option => {
          selected = String(option.id) === String(props.query[this.column]) && props.query[this.column] !== '';
          options.push((0, _vue.createVNode)("option", {
            "value": option.id,
            "selected": selected
          }, [option.text]));
        });
        return props.override ? (0, _vue.h)(props.override, {
          props: (0, _omit.default)(props)
        }) : (0, _vue.createVNode)("div", {
          "class": "VueTables__list-filter",
          "ref": "filter",
          "id": 'VueTables__' + this.column + '-filter'
        }, [(0, _vue.createVNode)("select", {
          "class": props.theme.select,
          "onChange": props.search(false),
          "name": props.name,
          "value": props.value
        }, [(0, _vue.createVNode)("option", {
          "value": ""
        }, [props.defaultOption]), options])]);
      }
    });
  }
};