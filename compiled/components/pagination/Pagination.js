"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _template = _interopRequireDefault(require("./template"));
var _RenderlessPagination = _interopRequireDefault(require("./RenderlessPagination"));
var _vue = require("vue");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  name: 'Pagination',
  emits: ['update:modelValue', 'paginate'],
  components: {
    RenderlessPagination: _RenderlessPagination.default
  },
  provide() {
    return {
      Page: () => this.modelValue,
      perPage: () => this.perPage,
      records: () => this.records
    };
  },
  render() {
    return (0, _vue.h)(_RenderlessPagination.default, {
      ref: 'pg'
    }, {
      default: function (props) {
        return props.override ? (0, _vue.h)(props.override, {
          props
        }) : (0, _template.default)(props)(_vue.h);
      }
    });
  },
  methods: {
    setPage(page) {
      this.$refs.pg.setPage(page);
    }
  },
  props: {
    modelValue: {
      type: Number,
      required: true,
      validator(val) {
        return val > 0;
      }
    },
    records: {
      type: Number,
      required: true
    },
    perPage: {
      type: Number,
      required: true
    },
    options: {
      type: Object
    }
  }
};