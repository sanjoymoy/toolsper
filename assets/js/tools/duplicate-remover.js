(function () {
  var inp = document.getElementById("dlr-input");
  var out = document.getElementById("dlr-output");
  var stats = document.getElementById("dlr-stats");
  var cCase = document.getElementById("dlr-case");
  var cTrim = document.getElementById("dlr-trim");
  var cEmpty = document.getElementById("dlr-empty");
  var sortSel = document.getElementById("dlr-sort");

  function run() {
    var lines = inp.value.split(/\r\n|\r|\n/);
    var origCount = inp.value ? lines.length : 0;
    if (cTrim.checked) lines = lines.map(function (l) { return l.trim(); });
    if (cEmpty.checked) lines = lines.filter(function (l) { return l.trim().length > 0; });

    var seen = {};
    var unique = [];
    lines.forEach(function (l) {
      var key = cCase.checked ? l : l.toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(seen, key)) {
        seen[key] = true;
        unique.push(l);
      }
    });

    if (sortSel.value === "az") unique.sort(function (a, b) { return a.localeCompare(b); });
    else if (sortSel.value === "za") unique.sort(function (a, b) { return b.localeCompare(a); });
    else if (sortSel.value === "short") unique.sort(function (a, b) { return a.length - b.length; });
    else if (sortSel.value === "long") unique.sort(function (a, b) { return b.length - a.length; });

    out.value = unique.join("\n");
    var removed = Math.max(0, origCount - (out.value ? unique.length : 0));
    stats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + origCount + '</span><span class="stat-lbl">Original Lines</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + (out.value ? unique.length : 0) + '</span><span class="stat-lbl">Unique Lines</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + removed + '</span><span class="stat-lbl">Duplicates Removed</span></div>';
  }

  inp.addEventListener("input", run);
  [cCase, cTrim, cEmpty, sortSel].forEach(function (el) { el.addEventListener("change", run); });
  document.getElementById("dlr-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("dlr-download").addEventListener("click", function () {
    if (out.value) TF.downloadText("unique-lines.txt", out.value);
  });
  document.getElementById("dlr-clear").addEventListener("click", function () { inp.value = ""; run(); inp.focus(); });
  run();
})();
