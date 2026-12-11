"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = exports.default = {
  name: 'RLChildRowToggler',
  props: ['rowId'],
  inject: ['toggleChildRow', 'opts', 'childRowTogglerClass', 'componentsOverride', 'tabIndex', 'row'],
  render() {
    var toggleable = this.isToggleable(this.opts().disabledChildRows);
    return this.$slots.default({
      opts: this.opts(),
      class: this.childRowTogglerClass.bind(this, this.rowId),
      toggle: toggleable ? this.toggleChildRow.bind(this, this.rowId) : function () {},
      override: this.componentsOverride.childRowToggler,
      tabIndex: this.tabIndex(),
      toggleable: toggleable
    });
  },
  methods: {
    // `disabledChildRows` is a function that is given the row and returns true when it can't be expanded
    isToggleable(callback) {
      if (!callback) {
        return true;
      }
      return !callback(this.row());
    }
  }
};