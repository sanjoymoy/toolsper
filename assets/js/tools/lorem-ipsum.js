(function () {
  var POOL = ("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum").split(" ");
  var countEl = document.getElementById("li-count");
  var unitEl = document.getElementById("li-unit");
  var htmlEl = document.getElementById("li-html");
  var startEl = document.getElementById("li-start");
  var out = document.getElementById("li-output");

  function makeSentence(wordsCount, first) {
    var arr = [];
    for (var i = 0; i < wordsCount; i++) {
      if (first && i < 5) arr.push(POOL[i]);
      else arr.push(POOL[Math.floor(Math.random() * POOL.length)]);
    }
    var s = arr.join(" ");
    return s.charAt(0).toUpperCase() + s.slice(1) + ".";
  }

  function generate() {
    var n = Math.max(1, Math.min(100, parseInt(countEl.value, 10) || 3));
    var unit = unitEl.value;
    var wrap = htmlEl.checked;
    var result = "";

    if (unit === "words") {
      var ws = [];
      for (var i = 0; i < n; i++) ws.push(startEl.checked && i < 5 ? POOL[i] : POOL[Math.floor(Math.random() * POOL.length)]);
      result = ws.join(" ");
      if (wrap) result = "<p>" + result + "</p>";
    } else if (unit === "sentences") {
      var ss = [];
      for (var j = 0; j < n; j++) ss.push(makeSentence(10 + Math.floor(Math.random() * 8), startEl.checked && j === 0));
      result = wrap ? ss.map(function (s) { return "<p>" + s + "</p>"; }).join("\n") : ss.join(" ");
    } else {
      var ps = [];
      for (var p = 0; p < n; p++) {
        var sc = 4 + Math.floor(Math.random() * 3);
        var sen = [];
        for (var k = 0; k < sc; k++) sen.push(makeSentence(9 + Math.floor(Math.random() * 8), startEl.checked && p === 0 && k === 0));
        ps.push(wrap ? "<p>" + sen.join(" ") + "</p>" : sen.join(" "));
      }
      result = ps.join("\n\n");
    }
    out.value = result;
  }

  document.getElementById("li-gen").addEventListener("click", generate);
  document.getElementById("li-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("li-download").addEventListener("click", function () {
    if (out.value) TF.downloadText("lorem-ipsum.txt", out.value);
  });
  generate();
})();
