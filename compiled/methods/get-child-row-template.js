"use strict";

var _vue = require("vue");
var childRowRegistry = require('../helpers/child-row-registry');
module.exports = function (row, index, scopedSlot) {
  // scoped slot
  if (scopedSlot) return scopedSlot({
    row,
    index
  });
  let childRow = this.opts.childRow;

  // function
  if (typeof childRow === 'function') return childRow.apply(this, [_vue.h, row]);

  // component
  var registry = childRowRegistry(this);
  var id = row[this.opts.uniqueKey];
  return (0, _vue.h)(childRow, {
    data: row,
    // register the instance so it can be returned by `getOpenChildRows`.
    // Vue calls the ref with null when the component is unmounted
    ref: instance => {
      if (instance) {
        registry[id] = instance;
      } else {
        delete registry[id];
      }
    }
  });
};