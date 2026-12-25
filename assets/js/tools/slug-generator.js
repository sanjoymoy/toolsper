(function () {
  var inp = document.getElementById("sl-input");
  var sepEl = document.getElementById("sl-sep");
  var stopEl = document.getElementById("sl-stop");
  var lowerEl = document.getElementById("sl-lower");
  var maxEl = document.getElementById("sl-max");
  var out = document.getElementById("sl-output");
  var meta = document.getElementById("sl-meta");
  var STOP = { a:1,an:1,the:1,and:1,or:1,of:1,to:1,in:1,for:1,on:1,with:1,at:1,by:1,from:1,is:1,are:1,be:1 };

  function run() {
    var sep = sepEl.value;
    var s = inp.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (lowerEl.checked) s = s.toLowerCase();
    var words = s.replace(/[^a-zA-Z0-9\s\-_]/g, " ").trim().split(/[\s\-_]+/).filter(Boolean);
    if (stopEl.checked) words = words.filter(function (w) { return !STOP[w.toLowerCase()]; });
    var slug = words.join(sep);
    var maxLen = parseInt(maxEl.value, 10) || 0;
    if (maxLen > 0 && slug.length > maxLen) {
      slug = slug.slice(0, maxLen).replace(new RegExp("\\" + sep + "+$"), "");
    }
    out.value = slug;
    meta.textContent = "Length: " + slug.length + " characters";
  }

  [inp, sepEl, stopEl, lowerEl, maxEl].forEach(function (el) {
    el.addEventListener(el.tagName === "INPUT" && el.type !== "checkbox" ? "input" : "change", run);
  });
  document.getElementById("sl-copy").addEventListener("click", function () { TF.copy(out.value); });
  run();
})();
