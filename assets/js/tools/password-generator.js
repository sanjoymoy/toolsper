(function () {
  var lenEl = document.getElementById("pw-len");
  var lenVal = document.getElementById("pw-len-val");
  var out = document.getElementById("pw-output");
  var meter = document.getElementById("pw-strength");
  var cU = document.getElementById("pw-upper");
  var cL = document.getElementById("pw-lower");
  var cN = document.getElementById("pw-num");
  var cS = document.getElementById("pw-sym");
  var cAmb = document.getElementById("pw-amb");

  function randIdx(max) {
    var arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  }

  function generate() {
    var len = parseInt(lenEl.value, 10);
    lenVal.textContent = len;
    var sets = [];
    var u = "ABCDEFGHJKLMNPQRSTUVWXYZ", uAll = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var l = "abcdefghijkmnopqrstuvwxyz", lAll = "abcdefghijklmnopqrstuvwxyz";
    var n = "23456789", nAll = "0123456789";
    var sy = "!@#$%^&*()-_=+[]{};:,.?";
    if (cU.checked) sets.push(cAmb.checked ? u : uAll);
    if (cL.checked) sets.push(cAmb.checked ? l : lAll);
    if (cN.checked) sets.push(cAmb.checked ? n : nAll);
    if (cS.checked) sets.push(sy);
    if (!sets.length) { cL.checked = true; sets.push(lAll); }

    var pool = sets.join("");
    var pw = sets.map(function (s) { return s[randIdx(s.length)]; });
    while (pw.length < len) pw.push(pool[randIdx(pool.length)]);
    for (var i = pw.length - 1; i > 0; i--) {
      var j = randIdx(i + 1);
      var t = pw[i]; pw[i] = pw[j]; pw[j] = t;
    }
    out.value = pw.slice(0, len).join("");

    var bits = Math.round(len * Math.log2(pool.length));
    var lbl = bits >= 100 ? "Very Strong" : bits >= 75 ? "Strong" : bits >= 50 ? "Moderate" : "Weak";
    var cls = bits >= 75 ? "ok" : bits >= 50 ? "warn" : "err";
    meter.className = "status-msg show " + cls;
    meter.textContent = "Strength: " + lbl + " (~" + bits + " bits of entropy)";
  }

  lenEl.addEventListener("input", generate);
  [cU, cL, cN, cS, cAmb].forEach(function (el) { el.addEventListener("change", generate); });
  document.getElementById("pw-gen").addEventListener("click", generate);
  document.getElementById("pw-copy").addEventListener("click", function () { TF.copy(out.value); });
  generate();
})();
