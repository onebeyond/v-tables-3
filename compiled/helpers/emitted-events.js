"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
// Every event the tables fire through `dispatch` (see methods/dispatch.js), except for the
// per column `filter::<column>` events, which can't be listed here: `emits` is a fixed list, so
// `dispatch` delivers those straight to the listener instead of going through `$emit`.
var _default = exports.default = ['loading', 'loaded', 'intersect', 'pagination', 'filter', 'sorted', 'select', 'row-click', 'limit', 'error',
// editable cells (`input` carries the updated data, `update` the changed cell)
'input', 'update',
// fired by child row components on the table, e.g. `$parent.$emit('mounted_child_row', id)`.
// The tables don't fire it themselves
'mounted_child_row'];