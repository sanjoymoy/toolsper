(function () {
  var src = document.getElementById("fr-input");
  var findEl = document.getElementById("fr-find");
  var repEl = document.getElementById("fr-replace");
  var out = document.getElementById("fr-output");
  var status = document.getElementById("fr-status");
  var cCase = document.getElementById("fr-case");
  var cWhole = document.getElementById("fr-whole");
  var cRegex = document.getElementById("fr-regex");

  function run() {
    var f = findEl.value;
    if (!f) {
      out.value = src.value;
      status.className = "status-msg";
      return;
    }
    try {
      var pattern = cRegex.checked ? f : f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (cWhole.checked) pattern = "\\b" + pattern + "\\b";
      var flags = cCase.checked ? "g" : "gi";
      var re = new RegExp(pattern, flags);
      var matches = src.value.match(re);
      var count = matches ? matches.length : 0;
      out.value = src.value.replace(re, repEl.value);
      status.className = "status-msg show ok";
      status.textContent = count + (count === 1 ? " match replaced." : " matches replaced.");
    } catch (e) {
      status.className = "status-msg show err";
      status.textContent = "Invalid regex: " + e.message;
    }
  }

  [src, findEl, repEl].forEach(function (el) { el.addEventListener("input", run); });
  [cCase, cWhole, cRegex].forEach(function (el) { el.addEventListener("change", run); });
  document.getElementById("fr-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("fr-clear").addEventListener("click", function () {
    src.value = ""; findEl.value = ""; repEl.value = ""; out.value = "";
    status.className = "status-msg"; src.focus();
  });
})();
