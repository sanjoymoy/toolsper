(function () {
  var inp = document.getElementById("jf-input");
  var out = document.getElementById("jf-output");
  var indentEl = document.getElementById("jf-indent");
  var status = document.getElementById("jf-status");

  function sortObj(val) {
    if (Array.isArray(val)) return val.map(sortObj);
    if (val && typeof val === "object") {
      var res = {};
      Object.keys(val).sort().forEach(function (k) { res[k] = sortObj(val[k]); });
      return res;
    }
    return val;
  }

  function show(ok, msg) {
    status.className = "status-msg show " + (ok ? "ok" : "err");
    status.textContent = msg;
  }

  function parse() {
    if (!inp.value.trim()) { show(false, "Paste JSON first."); return null; }
    try {
      return JSON.parse(inp.value);
    } catch (e) {
      show(false, "Invalid JSON: " + e.message);
      return null;
    }
  }

  document.getElementById("jf-format").addEventListener("click", function () {
    var obj = parse();
    if (obj === null && inp.value.trim() !== "null") return;
    var sp = indentEl.value === "tab" ? "\t" : parseInt(indentEl.value, 10);
    out.value = JSON.stringify(obj, null, sp);
    show(true, "Valid JSON — formatted cleanly.");
  });
  document.getElementById("jf-minify").addEventListener("click", function () {
    var obj = parse();
    if (obj === null && inp.value.trim() !== "null") return;
    out.value = JSON.stringify(obj);
    show(true, "Valid JSON — minified (" + out.value.length + " bytes).");
  });
  document.getElementById("jf-sort").addEventListener("click", function () {
    var obj = parse();
    if (obj === null && inp.value.trim() !== "null") return;
    var sp = indentEl.value === "tab" ? "\t" : parseInt(indentEl.value, 10);
    out.value = JSON.stringify(sortObj(obj), null, sp);
    show(true, "Valid JSON — keys sorted alphabetically.");
  });
  document.getElementById("jf-sample").addEventListener("click", function () {
    inp.value = '{"site":"Toolsper","fast":true,"tools":["Case Converter","JSON Formatter"],"score":{"performance":100,"seo":100}}';
    document.getElementById("jf-format").click();
  });
  document.getElementById("jf-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("jf-download").addEventListener("click", function () {
    if (out.value) TF.downloadText("formatted.json", out.value, "application/json");
  });
  document.getElementById("jf-clear").addEventListener("click", function () {
    inp.value = ""; out.value = ""; status.className = "status-msg"; inp.focus();
  });
})();
