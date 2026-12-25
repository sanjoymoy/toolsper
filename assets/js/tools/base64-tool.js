(function () {
  var inp = document.getElementById("b64-input");
  var out = document.getElementById("b64-output");
  var status = document.getElementById("b64-status");

  function utf8ToB64(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64ToUtf8(b64) {
    var bin = atob(b64.replace(/\s+/g, ""));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function show(ok, msg) {
    status.className = "status-msg show " + (ok ? "ok" : "err");
    status.textContent = msg;
  }

  document.getElementById("b64-enc").addEventListener("click", function () {
    try { out.value = utf8ToB64(inp.value); show(true, "Encoded to Base64."); }
    catch (e) { show(false, "Encode error: " + e.message); }
  });
  document.getElementById("b64-dec").addEventListener("click", function () {
    try { out.value = b64ToUtf8(inp.value); show(true, "Decoded from Base64."); }
    catch (e) { show(false, "Invalid Base64 string."); }
  });
  document.getElementById("url-enc").addEventListener("click", function () {
    out.value = encodeURIComponent(inp.value); show(true, "URL encoded.");
  });
  document.getElementById("url-dec").addEventListener("click", function () {
    try { out.value = decodeURIComponent(inp.value); show(true, "URL decoded."); }
    catch (e) { show(false, "Invalid URL-encoded string."); }
  });
  document.getElementById("b64-swap").addEventListener("click", function () {
    var tmp = inp.value; inp.value = out.value; out.value = tmp;
  });
  document.getElementById("b64-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("b64-clear").addEventListener("click", function () {
    inp.value = ""; out.value = ""; status.className = "status-msg"; inp.focus();
  });
})();
