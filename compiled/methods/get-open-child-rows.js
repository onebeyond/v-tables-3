"use strict";

var childRowRegistry = require('../helpers/child-row-registry');
module.exports = function () {
  var rows = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
  if (!this.opts.childRow || typeof this.opts.childRow === 'function') {
    throw new Error('vue-tables-3: Child row undefined or not a component');
  }
  var Rows = rows ? this.openChildRows.filter(function (row) {
    return rows.includes(row);
  }) : this.openChildRows;
  if (!Rows.length) return [];
  var registry = childRowRegistry(this);

  // return the components in the order they appear in the table
  return Rows.filter(function (id) {
    return registry[id];
  }).map(function (id) {
    return registry[id];
  }).sort(function (a, b) {
    return a.$el.compareDocumentPosition(b.$el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
};