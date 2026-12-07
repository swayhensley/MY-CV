// The page works fully without JavaScript. This only keeps the footer year current.
(function () {
  'use strict';
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
