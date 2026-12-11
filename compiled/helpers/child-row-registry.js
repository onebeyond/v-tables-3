"use strict";

// Keeps track of the mounted child row components of each table (keyed by row unique id).
// Vue 3 has no `$children`, so the components register themselves through a `ref` callback
// (see get-child-row-template.js) and `getOpenChildRows` reads them back from here.
var registries = new WeakMap();
module.exports = function (table) {
  if (!registries.has(table)) {
    registries.set(table, {});
  }
  return registries.get(table);
};