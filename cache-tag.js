window.CACHE_TAG = "2027-01-01pm";
// The one place the cache tag lives. tools/ship.sh and the Bump cache tag
// workflow rewrite only the line above. Pages load this file first, with no
// ?v= of its own, and write their own scripts and styles through it.
(function () {
  var q = "?v=" + window.CACHE_TAG;
  function attrs(a) {
    var s = "";
    for (var k in a) s += " " + k + (a[k] === true ? "" : '="' + a[k] + '"');
    return s;
  }
  window.cacheTag = {
    css: function (href) {
      document.write('<link rel="stylesheet" href="' + href + q + '">');
    },
    script: function (src, a) {
      document.write("<script" + attrs(a || {}) + ' src="' + src + q + '"><\/script>');
    },
    // map: { "./js/x.js": "./js/x.js" }: the import path, and the file to load.
    importMap: function (map) {
      var imports = {};
      for (var k in map) imports[k] = map[k] + q;
      document.write('<script type="importmap">' + JSON.stringify({ imports: imports }) + "<\/script>");
    },
  };
})();
