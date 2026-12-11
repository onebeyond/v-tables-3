"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _RLPagination = _interopRequireDefault(require("./renderless/RLPagination"));
var _Pagination = _interopRequireDefault(require("./pagination/Pagination"));
var _vue = require("vue");
var _omit = _interopRequireDefault(require("../helpers/omit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var _default2 = exports["default"] = {
  name: 'VtPagination',
  components: {
    RLPagination: _RLPagination["default"],
    Pagination: _Pagination["default"]
  },
  render: function render() {
    return (0, _vue.h)(_RLPagination["default"], {}, {
      "default": function _default(props) {
        return props.override ? (0, _vue.h)(props.override, {
          props: (0, _omit["default"])(props)
        }) : (0, _vue.h)(_Pagination["default"], {
          options: props.optionsObj,
          records: props.records,
          perPage: props.perPage,
          modelValue: props.page,
          "onUpdate:modelValue": function onUpdateModelValue(page) {
            return props.setPage(page);
          }
        });
      }
    });
  }
};