"use strict";

var _bus = _interopRequireDefault(require("../bus"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// Vue 3 warns (in dev builds) when a component `$emit`s an event that isn't in its `emits` option.
// The `filter::<column>` events have a name per column, so they can't be declared there.
// Instead of `$emit`, call the listener the parent passed (`@filter::name`) directly.
const COLUMN_EVENT = /^filter::/;
const camelize = str => str.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const listenerKey = event => 'on' + event.charAt(0).toUpperCase() + event.slice(1);

// Finds the listener the same way Vue's `emit` does: `onFilter::first-name`, then `onFilter::firstName`
// (which is what templates compile `@filter::first-name` to)
function emitWithoutDeclaration(vm, event, payload) {
  const attrs = vm.$attrs;
  const listener = attrs[listenerKey(event)] || attrs[listenerKey(camelize(event))];
  if (listener) {
    [].concat(listener).forEach(fn => fn(payload));
  }
}
module.exports = function (event, payload) {
  if (COLUMN_EVENT.test(event)) {
    emitWithoutDeclaration(this.$parent, event, payload);
  } else {
    this.$parent.$emit(event, payload);
  }
  _bus.default.emit(`vue-tables.${event}`, payload);
  if (this.name) {
    _bus.default.emit(`vue-tables.${this.name}.${event}`, payload);
  }
};