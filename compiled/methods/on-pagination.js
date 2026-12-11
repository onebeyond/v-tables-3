"use strict";

module.exports = function (page) {
  this.setPage(page);
  this.dispatch('pagination', page);
};