"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _default = exports["default"] = function _default() {
  return {
    format: true,
    chunk: 10,
    chunksNavigation: 'fixed',
    edgeNavigation: false,
    theme: 'bootstrap3',
    template: null,
    hideCount: false,
    texts: {
      count: 'Showing {from} to {to} of {count} records|{count} records|One record',
      first: 'First',
      last: 'Last',
      nextPage: '>',
      nextChunk: '>>',
      prevPage: '<',
      prevChunk: '<<'
    }
  };
};