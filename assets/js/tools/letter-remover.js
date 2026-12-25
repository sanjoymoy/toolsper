(function () {
  var inp = document.getElementById("lcr-input");
  var custom = document.getElementById("lcr-custom");
  var out = document.getElementById("lcr-output");
  var stats = document.getElementById("lcr-stats");
  var opts = {
    caseSensitive: document.getElementById("lcr-case"),
    digits: document.getElementById("lcr-digits"),
    punct: document.getElementById("lcr-punct"),
    symbols: document.getElementById("lcr-symbols"),
    spaces: document.getElementById("lcr-spaces"),
    extraSpaces: document.getElementById("lcr-extra-spaces"),
    lines: document.getElementById("lcr-lines"),
    html: document.getElementById("lcr-html"),
    nonAscii: document.getElementById("lcr-nonascii")
  };

  function run() {
    var text = inp.value;
    if (opts.html.checked) text = text.replace(/<[^>]*>/g, "");
    if (opts.digits.checked) text = text.replace(/[0-9]/g, "");
    if (opts.punct.checked) text = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"?[\]\\|<>]/g, "");
    if (opts.symbols.checked) text = text.replace(/[^\p{L}\p{N}\s.,?!'"\-]/gu, "");
    if (opts.nonAscii.checked) text = text.replace(/[^\x00-\x7F]/g, "");

    var toRemove = custom.value;
    if (toRemove) {
      var chars = toRemove.split("");
      var escaped = chars.map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("");
      var flags = opts.caseSensitive.checked ? "g" : "gi";
      text = text.replace(new RegExp("[" + escaped + "]", flags), "");
    }

    if (opts.lines.checked) text = text.replace(/\r\n|\r|\n/g, " ");
    if (opts.spaces.checked) text = text.replace(/ /g, "");
    else if (opts.extraSpaces.checked) text = text.replace(/[ \t]{2,}/g, " ").replace(/^[ \t]+|[ \t]+$/gm, "");

    out.value = text;
    var removed = Math.max(0, inp.value.length - text.length);
    stats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + inp.value.length + '</span><span class="stat-lbl">Original Chars</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + text.length + '</span><span class="stat-lbl">Remaining Chars</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + removed + '</span><span class="stat-lbl">Removed</span></div>';
  }

  inp.addEventListener("input", run);
  custom.addEventListener("input", run);
  Object.keys(opts).forEach(function (k) { opts[k].addEventListener("change", run); });
  document.getElementById("lcr-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("lcr-download").addEventListener("click", function () {
    if (out.value) TF.downloadText("cleaned-text.txt", out.value);
  });
  document.getElementById("lcr-clear").addEventListener("click", function () {
    inp.value = ""; custom.value = "";
    Object.keys(opts).forEach(function (k) { opts[k].checked = false; });
    run(); inp.focus();
  });
  run();
})();
