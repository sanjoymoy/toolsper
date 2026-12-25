/* ==========================================================================
   Toolsper — Code & Data Tools Suite Engine (100% Original, Client-Side)
   Zero heavy dependencies; only initializes the active tool on each page.
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("[data-code-tool]");
    if (!root) return;
    var id = root.getAttribute("data-code-tool");
    if (TOOLS[id]) TOOLS[id]();
  });

  function $(id) { return document.getElementById(id); }
  function wordsOf(s) { return (s.match(/[A-Za-z0-9]+/g) || []).map(function (w) { return w.toLowerCase(); }); }

  var MORSE = {
    A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",
    N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",
    "0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----.",
    ".":".-.-.-",",":"--..--","?":"..--..","!":"-.-.--","/":"-..-."
  };
  var REV_MORSE = {};
  Object.keys(MORSE).forEach(function (k) { REV_MORSE[MORSE[k]] = k; });

  // Compact pure-JS MD5 (RFC 1321)
  function md5(str) {
    function utf8(s) { return unescape(encodeURIComponent(s)); }
    function cmn(q, a, b, x, s, t) { a = add(add(a, q), add(x, t)); return add((a << s) | (a >>> (32 - s)), b); }
    function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
    function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
    function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
    function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
    function add(x, y) { var l = (x & 0xFFFF) + (y & 0xFFFF); return (((x >> 16) + (y >> 16) + (l >> 16)) << 16) | (l & 0xFFFF); }
    function hex(n) { var h = "0123456789abcdef", s = ""; for (var i = 0; i < 4; i++) s += h.charAt((n >> (i * 8 + 4)) & 0xF) + h.charAt((n >> (i * 8)) & 0xF); return s; }
    var s = utf8(str), n = s.length, blks = new Array((((n + 8) >> 6) + 1) * 16).fill(0);
    for (var i = 0; i < n; i++) blks[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8);
    blks[n >> 2] |= 0x80 << ((n % 4) * 8);
    blks[blks.length - 2] = n * 8;
    var a = 1732584193, b = -271733879, c = -1732584194, d = 271733878;
    for (var k = 0; k < blks.length; k += 16) {
      var oa = a, ob = b, oc = c, od = d, x = blks.slice(k, k + 16);
      a=ff(a,b,c,d,x[0],7,-680876936); d=ff(d,a,b,c,x[1],12,-389564586); c=ff(c,d,a,b,x[2],17,606105819); b=ff(b,c,d,a,x[3],22,-1044525330);
      a=ff(a,b,c,d,x[4],7,-176418897); d=ff(d,a,b,c,x[5],12,1200080426); c=ff(c,d,a,b,x[6],17,-1473231341); b=ff(b,c,d,a,x[7],22,-45705983);
      a=ff(a,b,c,d,x[8],7,1770035416); d=ff(d,a,b,c,x[9],12,-1958414417); c=ff(c,d,a,b,x[10],17,-42063); b=ff(b,c,d,a,x[11],22,-1990404162);
      a=ff(a,b,c,d,x[12],7,1804603682); d=ff(d,a,b,c,x[13],12,-40341101); c=ff(c,d,a,b,x[14],17,-1502002290); b=ff(b,c,d,a,x[15],22,1236535329);
      a=gg(a,b,c,d,x[1],5,-165796510); d=gg(d,a,b,c,x[6],9,-1069501632); c=gg(c,d,a,b,x[11],14,643717713); b=gg(b,c,d,a,x[0],20,-373897302);
      a=gg(a,b,c,d,x[5],5,-701558691); d=gg(d,a,b,c,x[10],9,38016083); c=gg(c,d,a,b,x[15],14,-660478335); b=gg(b,c,d,a,x[4],20,-405537848);
      a=gg(a,b,c,d,x[9],5,568446438); d=gg(d,a,b,c,x[14],9,-1019803690); c=gg(c,d,a,b,x[3],14,-187363961); b=gg(b,c,d,a,x[8],20,1163531501);
      a=gg(a,b,c,d,x[13],5,-1444681467); d=gg(d,a,b,c,x[2],9,-51403784); c=gg(c,d,a,b,x[7],14,1735328473); b=gg(b,c,d,a,x[12],20,-1926607734);
      a=hh(a,b,c,d,x[5],4,-378558); d=hh(d,a,b,c,x[8],11,-2022574463); c=hh(c,d,a,b,x[11],16,1839030562); b=hh(b,c,d,a,x[14],23,-35309556);
      a=hh(a,b,c,d,x[1],4,-1530992060); d=hh(d,a,b,c,x[4],11,1272893353); c=hh(c,d,a,b,x[7],16,-155497632); b=hh(b,c,d,a,x[10],23,-1094730640);
      a=hh(a,b,c,d,x[13],4,681279174); d=hh(d,a,b,c,x[0],11,-358537222); c=hh(c,d,a,b,x[3],16,-722521979); b=hh(b,c,d,a,x[6],23,76029189);
      a=hh(a,b,c,d,x[9],4,-640364487); d=hh(d,a,b,c,x[12],11,-421815835); c=hh(c,d,a,b,x[15],16,530742520); b=hh(b,c,d,a,x[2],23,-995338651);
      a=ii(a,b,c,d,x[0],6,-198630844); d=ii(d,a,b,c,x[7],10,1126891415); c=ii(c,d,a,b,x[14],15,-1416354905); b=ii(b,c,d,a,x[5],21,-57434055);
      a=ii(a,b,c,d,x[12],6,1700485571); d=ii(d,a,b,c,x[3],10,-1894986606); c=ii(c,d,a,b,x[10],15,-1051523); b=ii(b,c,d,a,x[1],21,-2054922799);
      a=ii(a,b,c,d,x[8],6,1873313359); d=ii(d,a,b,c,x[15],10,-30611744); c=ii(c,d,a,b,x[6],15,-1560198380); b=ii(b,c,d,a,x[13],21,1309151649);
      a=ii(a,b,c,d,x[4],6,-145523070); d=ii(d,a,b,c,x[11],10,-1120210379); c=ii(c,d,a,b,x[2],15,718787259); b=ii(b,c,d,a,x[9],21,-343485551);
      a=add(a,oa); b=add(b,ob); c=add(c,oc); d=add(d,od);
    }
    return hex(a) + hex(b) + hex(c) + hex(d);
  }

  function braceFormat(code, indentStr) {
    indentStr = indentStr || "  ";
    var cleaned = code.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
    var out = "", lvl = 0, inStr = "";
    for (var i = 0; i < cleaned.length; i++) {
      var ch = cleaned[i], prev = cleaned[i - 1];
      if (inStr) {
        out += ch;
        if (ch === inStr && prev !== "\\") inStr = "";
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") { inStr = ch; out += ch; continue; }
      if (ch === "{") { out += " {\n" + indentStr.repeat(++lvl); }
      else if (ch === "}") { lvl = Math.max(0, lvl - 1); out = out.replace(/[ \t]+$/, "") + "\n" + indentStr.repeat(lvl) + "}\n" + indentStr.repeat(lvl); }
      else if (ch === ";") { out += ";\n" + indentStr.repeat(lvl); }
      else { out += ch; }
    }
    return out.replace(/\n[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function minifyCode(code) {
    return code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,>~+])\s*/g, "$1").trim();
  }

  function formatXmlLike(xml, indentStr) {
    indentStr = indentStr || "  ";
    var s = xml.replace(/>\s*</g, "><").replace(/(>)(<)(\/*)/g, "$1\n$2$3");
    var pad = 0;
    return s.split("\n").map(function (node) {
      var indent = 0;
      if (/^<\/\w/.test(node)) pad = Math.max(0, pad - 1);
      else if (/^<\w[^>]*[^\/]>.*<\/\w/.test(node)) indent = 0;
      else if (/^<\w[^>]*[^\/]>$/.test(node)) indent = 1;
      var line = indentStr.repeat(pad) + node;
      pad += indent;
      return line;
    }).join("\n");
  }

  function jsonToYaml(val, indent) {
    indent = indent || 0;
    var sp = "  ".repeat(indent);
    if (val === null) return "null";
    if (typeof val === "boolean" || typeof val === "number") return String(val);
    if (typeof val === "string") return /[:#\n]/.test(val) || val === "" ? JSON.stringify(val) : val;
    if (Array.isArray(val)) {
      if (!val.length) return "[]";
      return val.map(function (item) {
        if (item && typeof item === "object") return sp + "- " + jsonToYaml(item, indent + 1).trimStart();
        return sp + "- " + jsonToYaml(item, indent + 1);
      }).join("\n");
    }
    var keys = Object.keys(val);
    if (!keys.length) return "{}";
    return keys.map(function (k) {
      var v = val[k];
      if (v && typeof v === "object" && (Array.isArray(v) ? v.length : Object.keys(v).length)) {
        return sp + k + ":\n" + jsonToYaml(v, indent + 1);
      }
      return sp + k + ": " + jsonToYaml(v, indent + 1);
    }).join("\n");
  }

  function csvToJson(csv) {
    var rows = [];
    var cur = "", row = [], inQ = false;
    for (var i = 0; i < csv.length; i++) {
      var ch = csv[i], next = csv[i + 1];
      if (ch === '"') {
        if (inQ && next === '"') { cur += '"'; i++; }
        else inQ = !inQ;
      } else if (ch === "," && !inQ) { row.push(cur.trim()); cur = ""; }
      else if ((ch === "\n" || ch === "\r") && !inQ) {
        if (ch === "\r" && next === "\n") i++;
        row.push(cur.trim());
        if (row.some(function (x) { return x !== ""; })) rows.push(row);
        row = []; cur = "";
      } else { cur += ch; }
    }
    if (cur.length || row.length) {
      row.push(cur.trim());
      if (row.some(function (x) { return x !== ""; })) rows.push(row);
    }
    if (rows.length < 2) return [];
    var headers = rows[0];
    return rows.slice(1).map(function (r) {
      var obj = {};
      headers.forEach(function (h, idx) { obj[h || ("col_" + (idx + 1))] = r[idx] !== undefined ? r[idx] : ""; });
      return obj;
    });
  }

  function htmlToMarkdown(html) {
    var md = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "# $1\n\n")
      .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "## $1\n\n")
      .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "### $1\n\n")
      .replace(/<h[4-6][^>]*>([\s\S]*?)<\/h[4-6]>/gi, "#### $1\n\n")
      .replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**")
      .replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, "*$2*")
      .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`")
      .replace(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
      .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return md.replace(/\n{3,}/g, "\n\n").trim();
  }

  function bindFormatter(prefix, fmtFn, minFn) {
    $(prefix + "-fmt").addEventListener("click", function () { $(prefix + "-out").value = fmtFn($(prefix + "-in").value); });
    if (minFn && $(prefix + "-min")) $(prefix + "-min").addEventListener("click", function () { $(prefix + "-out").value = minFn($(prefix + "-in").value); });
    $(prefix + "-copy").addEventListener("click", function () { TF.copy($(prefix + "-out").value); });
    $(prefix + "-clear").addEventListener("click", function () { $(prefix + "-in").value = ""; $(prefix + "-out").value = ""; });
  }

  function bindCase(prefix, fn) {
    function run() { $(prefix + "-out").value = fn($(prefix + "-in").value); }
    $(prefix + "-in").addEventListener("input", run);
    $(prefix + "-copy").addEventListener("click", function () { TF.copy($(prefix + "-out").value); });
    run();
  }

  var TOOLS = {
    "a1z26-cipher-decoder": function () {
      function enc() {
        $("az-out").value = $("az-in").value.toUpperCase().split(" ").map(function (w) {
          return w.split("").map(function (c) { var n = c.charCodeAt(0) - 64; return n >= 1 && n <= 26 ? n : c; }).join("-");
        }).join(" ");
      }
      function dec() {
        $("az-out").value = $("az-in").value.trim().split(/\s+/).map(function (w) {
          return w.split(/[-,]/).map(function (tok) {
            var n = parseInt(tok, 10);
            return !isNaN(n) && n >= 1 && n <= 26 ? String.fromCharCode(n + 64) : tok;
          }).join("");
        }).join(" ");
      }
      $("az-enc").addEventListener("click", enc);
      $("az-dec").addEventListener("click", dec);
      $("az-copy").addEventListener("click", function () { TF.copy($("az-out").value); });
      enc();
    },

    "binary-code-translator": function () {
      function toBin() {
        var bytes = new TextEncoder().encode($("bin-in").value);
        $("bin-out").value = Array.from(bytes).map(function (b) { return b.toString(2).padStart(8, "0"); }).join(" ");
      }
      function toTxt() {
        var toks = $("bin-in").value.trim().split(/\s+/).filter(Boolean);
        var bytes = new Uint8Array(toks.map(function (t) { return parseInt(t, 2); }));
        $("bin-out").value = new TextDecoder().decode(bytes);
      }
      $("bin-enc").addEventListener("click", toBin);
      $("bin-dec").addEventListener("click", toTxt);
      $("bin-copy").addEventListener("click", function () { TF.copy($("bin-out").value); });
      toBin();
    },

    "caesar-cipher-decoder": function () {
      function shiftText(str, shift) {
        var s = ((shift % 26) + 26) % 26;
        return str.replace(/[a-zA-Z]/g, function (c) {
          var base = c <= "Z" ? 65 : 97;
          return String.fromCharCode(((c.charCodeAt(0) - base + s) % 26) + base);
        });
      }
      function run() {
        var sh = parseInt($("cs-shift").value, 10) || 0;
        var mode = $("cs-mode").value;
        $("cs-out").value = shiftText($("cs-in").value, mode === "dec" ? -sh : sh);
      }
      ["cs-in","cs-shift"].forEach(function (i) { $(i).addEventListener("input", run); });
      $("cs-mode").addEventListener("change", run);
      $("cs-copy").addEventListener("click", function () { TF.copy($("cs-out").value); });
      run();
    },

    "camelcase-converter": function () {
      bindCase("cm", function (s) {
        return wordsOf(s).map(function (w, i) { return i === 0 ? w : w[0].toUpperCase() + w.slice(1); }).join("");
      });
    },
    "dot-case-converter": function () { bindCase("dc", function (s) { return wordsOf(s).join("."); }); },
    "kebab-case-converter": function () { bindCase("kc", function (s) { return wordsOf(s).join("-"); }); },
    "pascalcase-converter": function () {
      bindCase("pc", function (s) { return wordsOf(s).map(function (w) { return w[0].toUpperCase() + w.slice(1); }).join(""); });
    },
    "snake-case-converter": function () { bindCase("scv", function (s) { return wordsOf(s).join("_"); }); },

    "css-formatter": function () { bindFormatter("css", function (s) { return braceFormat(s, "  "); }, minifyCode); },
    "scss-formatter": function () { bindFormatter("scss", function (s) { return braceFormat(s, "  "); }, minifyCode); },
    "javascript-formatter": function () { bindFormatter("js", function (s) { return braceFormat(s, "  "); }, minifyCode); },
    "typescript-formatter": function () { bindFormatter("ts", function (s) { return braceFormat(s, "  "); }, minifyCode); },
    "graphql-formatter": function () { bindFormatter("gql", function (s) { return braceFormat(s, "  "); }, minifyCode); },
    "html-formatter": function () {
      bindFormatter("html", function (s) { return formatXmlLike(s, "  "); }, function (s) {
        return s.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").replace(/\s+/g, " ").trim();
      });
    },
    "xml-formatter": function () {
      bindFormatter("xml", function (s) { return formatXmlLike(s, "  "); }, function (s) {
        return s.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").trim();
      });
    },

    "csv-to-json-converter": function () {
      function run() {
        var res = csvToJson($("cj-in").value);
        $("cj-out").value = JSON.stringify(res, null, 2);
        $("cj-status").className = "status-msg show ok";
        $("cj-status").textContent = "Converted " + res.length + " row(s) to JSON.";
      }
      $("cj-in").addEventListener("input", run);
      $("cj-copy").addEventListener("click", function () { TF.copy($("cj-out").value); });
      $("cj-dl").addEventListener("click", function () { TF.downloadText("data.json", $("cj-out").value, "application/json"); });
      run();
    },

    "hex-to-text-converter": function () {
      function toHex() {
        var bytes = new TextEncoder().encode($("hx-in").value);
        $("hx-out").value = Array.from(bytes).map(function (b) { return b.toString(16).padStart(2, "0").toUpperCase(); }).join(" ");
      }
      function toTxt() {
        var clean = $("hx-in").value.replace(/[^0-9a-fA-F]/g, "");
        var arr = [];
        for (var i = 0; i < clean.length; i += 2) arr.push(parseInt(clean.substr(i, 2), 16));
        $("hx-out").value = new TextDecoder().decode(new Uint8Array(arr));
      }
      $("hx-enc").addEventListener("click", toHex);
      $("hx-dec").addEventListener("click", toTxt);
      $("hx-copy").addEventListener("click", function () { TF.copy($("hx-out").value); });
      toTxt();
    },

    "html-to-markdown-converter": function () {
      function run() { $("hm-out").value = htmlToMarkdown($("hm-in").value); }
      $("hm-in").addEventListener("input", run);
      $("hm-copy").addEventListener("click", function () { TF.copy($("hm-out").value); });
      $("hm-dl").addEventListener("click", function () { TF.downloadText("converted.md", $("hm-out").value, "text/markdown"); });
      run();
    },

    "json-stringify-text": function () {
      function run() { $("jst-out").value = JSON.stringify($("jst-in").value); }
      $("jst-in").addEventListener("input", run);
      $("jst-copy").addEventListener("click", function () { TF.copy($("jst-out").value); });
      run();
    },

    "json-unstringifier": function () {
      function run() {
        var raw = $("jus-in").value.trim();
        if (!raw) { $("jus-out").value = ""; $("jus-status").className = "status-msg"; return; }
        try {
          var v = JSON.parse(raw);
          if (typeof v === "string") {
            try { $("jus-out").value = JSON.stringify(JSON.parse(v), null, 2); }
            catch (e) { $("jus-out").value = v; }
          } else {
            $("jus-out").value = JSON.stringify(v, null, 2);
          }
          $("jus-status").className = "status-msg show ok";
          $("jus-status").textContent = "Unstringified successfully.";
        } catch (e) {
          $("jus-status").className = "status-msg show err";
          $("jus-status").textContent = "Invalid JSON string: " + e.message;
        }
      }
      $("jus-in").addEventListener("input", run);
      $("jus-copy").addEventListener("click", function () { TF.copy($("jus-out").value); });
      run();
    },

    "json-to-yaml-converter": function () {
      function run() {
        var raw = $("jy-in").value.trim();
        if (!raw) { $("jy-out").value = ""; return; }
        try {
          var obj = JSON.parse(raw);
          $("jy-out").value = jsonToYaml(obj, 0);
          $("jy-status").className = "status-msg show ok";
          $("jy-status").textContent = "Valid JSON converted to YAML.";
        } catch (e) {
          $("jy-status").className = "status-msg show err";
          $("jy-status").textContent = "Invalid JSON: " + e.message;
        }
      }
      $("jy-in").addEventListener("input", run);
      $("jy-copy").addEventListener("click", function () { TF.copy($("jy-out").value); });
      $("jy-dl").addEventListener("click", function () { TF.downloadText("config.yaml", $("jy-out").value, "text/yaml"); });
      run();
    },

    "markdown-formatter": function () {
      function run() {
        var s = $("md-in").value
          .replace(/\r\n/g, "\n")
          .replace(/^(#{1,6})([^ #\n])/gm, "$1 $2")
          .replace(/^[ \t]+$/gm, "")
          .replace(/\n{3,}/g, "\n\n")
          .replace(/^[-*]\s+/gm, "- ")
          .trim();
        $("md-out").value = s;
      }
      $("md-in").addEventListener("input", run);
      $("md-fmt").addEventListener("click", run);
      $("md-copy").addEventListener("click", function () { TF.copy($("md-out").value); });
      run();
    },

    "markdown-table-generator": function () {
      function run() {
        var rows = $("mt-in").value.trim().split(/\r?\n/).filter(Boolean).map(function (r) {
          return r.split(/\t|,/).map(function (c) { return c.trim(); });
        });
        if (!rows.length) { $("mt-out").value = ""; return; }
        var cols = Math.max.apply(null, rows.map(function (r) { return r.length; }));
        var align = $("mt-align").value;
        var sepCell = align === "center" ? ":---:" : align === "right" ? "---:" : "---";
        var padRow = function (r) {
          var cells = [];
          for (var i = 0; i < cols; i++) cells.push(r[i] !== undefined ? r[i] : "");
          return "| " + cells.join(" | ") + " |";
        };
        var lines = [padRow(rows[0]), "| " + Array(cols).fill(sepCell).join(" | ") + " |"];
        rows.slice(1).forEach(function (r) { lines.push(padRow(r)); });
        $("mt-out").value = lines.join("\n");
      }
      $("mt-in").addEventListener("input", run);
      $("mt-align").addEventListener("change", run);
      $("mt-copy").addEventListener("click", function () { TF.copy($("mt-out").value); });
      run();
    },

    "md5-hash-generator": function () {
      function run() {
        var v = $("md5-in").value;
        $("md5-out").value = $("md5-upper").checked ? md5(v).toUpperCase() : md5(v);
      }
      $("md5-in").addEventListener("input", run);
      $("md5-upper").addEventListener("change", run);
      $("md5-copy").addEventListener("click", function () { TF.copy($("md5-out").value); });
      run();
    },

    "morse-code-translator": function () {
      function enc() {
        $("mr-out").value = $("mr-in").value.toUpperCase().split("").map(function (c) {
          if (c === " ") return "/";
          return MORSE[c] || c;
        }).join(" ").replace(/\s+/g, " ").trim();
      }
      function dec() {
        $("mr-out").value = $("mr-in").value.trim().split(/\s*\/\s*/).map(function (w) {
          return w.trim().split(/\s+/).map(function (c) { return REV_MORSE[c] || c; }).join("");
        }).join(" ");
      }
      $("mr-enc").addEventListener("click", enc);
      $("mr-dec").addEventListener("click", dec);
      $("mr-copy").addEventListener("click", function () { TF.copy($("mr-out").value); });
      enc();
    },

    "pdf-to-markdown-converter": function () {
      var fileInp = $("pm-file"), out = $("pm-out"), status = $("pm-status"), btn = $("pm-run"), chosen = null;
      $("pm-drop").addEventListener("click", function () { fileInp.click(); });
      fileInp.addEventListener("change", function () {
        if (fileInp.files[0]) { chosen = fileInp.files[0]; btn.disabled = false; status.className = "status-msg show ok"; status.textContent = "Selected: " + chosen.name; }
      });
      btn.addEventListener("click", function () {
        if (!chosen) return;
        status.className = "status-msg show warn"; status.textContent = "Loading local PDF parser...";
        function parse() {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
          chosen.arrayBuffer().then(function (buf) {
            return window.pdfjsLib.getDocument({ data: buf }).promise;
          }).then(function (pdf) {
            var pages = [];
            var chain = Promise.resolve();
            for (var p = 1; p <= pdf.numPages; p++) {
              (function (pn) {
                chain = chain.then(function () {
                  return pdf.getPage(pn).then(function (page) {
                    return page.getTextContent().then(function (tc) {
                      var txt = tc.items.map(function (it) { return it.str; }).join(" ").replace(/\s+/g, " ").trim();
                      pages.push("## Page " + pn + "\n\n" + txt);
                    });
                  });
                });
              })(p);
            }
            return chain.then(function () { return pages.join("\n\n---\n\n"); });
          }).then(function (md) {
            out.value = md;
            status.className = "status-msg show ok"; status.textContent = "Converted PDF to Markdown locally!";
          }).catch(function (e) {
            status.className = "status-msg show err"; status.textContent = "PDF error: " + e.message;
          });
        }
        if (window.pdfjsLib) parse();
        else {
          var s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";
          s.onload = parse;
          s.onerror = function () { status.className = "status-msg show err"; status.textContent = "Could not load PDF parser. Check your connection."; };
          document.head.appendChild(s);
        }
      });
      $("pm-copy").addEventListener("click", function () { TF.copy(out.value); });
      $("pm-dl").addEventListener("click", function () { TF.downloadText("document.md", out.value, "text/markdown"); });
    },

    "qr-code-generator": function () {
      var inp = $("qr-in"), sizeEl = $("qr-size"), wrap = $("qr-wrap"), dl = $("qr-dl"), status = $("qr-status");
      function render() {
        var text = inp.value.trim();
        var size = parseInt(sizeEl.value, 10) || 240;
        if (!text) return;
        status.className = "status-msg show warn";
        status.textContent = "Generating QR code...";
        function draw() {
          wrap.innerHTML = "";
          var canvas = document.createElement("canvas");
          wrap.appendChild(canvas);
          window.QRCode.toCanvas(canvas, text, { width: size, margin: 2, color: { dark: "#06183e", light: "#ffffff" } }, function (err) {
            if (err) { status.className = "status-msg show err"; status.textContent = err.message; return; }
            status.className = "status-msg show ok"; status.textContent = "QR code ready (" + size + "×" + size + " px).";
            dl.disabled = false;
            dl.onclick = function () {
              var a = document.createElement("a");
              a.href = canvas.toDataURL("image/png");
              a.download = "toolsper-qr.png";
              document.body.appendChild(a); a.click(); document.body.removeChild(a);
              TF.toast("QR code downloaded!");
            };
          });
        }
        if (window.QRCode) draw();
        else {
          var s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js";
          s.onload = draw;
          s.onerror = function () { status.className = "status-msg show err"; status.textContent = "Could not load QR library. Check your connection."; };
          document.head.appendChild(s);
        }
      }
      $("qr-gen").addEventListener("click", render);
      render();
    },

    "rot13-encoder-decoder": function () {
      function run() {
        $("r13-out").value = $("r13-in").value.replace(/[a-zA-Z]/g, function (c) {
          var b = c <= "Z" ? 65 : 97;
          return String.fromCharCode(((c.charCodeAt(0) - b + 13) % 26) + b);
        });
      }
      $("r13-in").addEventListener("input", run);
      $("r13-copy").addEventListener("click", function () { TF.copy($("r13-out").value); });
      run();
    },

    "url-encode-decode": function () {
      $("ue-enc").addEventListener("click", function () { $("ue-out").value = encodeURIComponent($("ue-in").value); });
      $("ue-dec").addEventListener("click", function () {
        try { $("ue-out").value = decodeURIComponent($("ue-in").value); }
        catch (e) { TF.toast("Invalid URL-encoded string"); }
      });
      $("ue-copy").addEventListener("click", function () { TF.copy($("ue-out").value); });
    },

    "utf8-encoder-decoder": function () {
      function enc() {
        var bytes = new TextEncoder().encode($("u8-in").value);
        $("u8-out").value = Array.from(bytes).map(function (b) { return "\\x" + b.toString(16).padStart(2, "0").toUpperCase(); }).join("");
      }
      function dec() {
        var hexes = $("u8-in").value.match(/[0-9a-fA-F]{2}/g) || [];
        $("u8-out").value = new TextDecoder().decode(new Uint8Array(hexes.map(function (h) { return parseInt(h, 16); })));
      }
      $("u8-enc").addEventListener("click", enc);
      $("u8-dec").addEventListener("click", dec);
      $("u8-copy").addEventListener("click", function () { TF.copy($("u8-out").value); });
      enc();
    },

    "utm-generator": function () {
      function build() {
        var base = $("utm-url").value.trim();
        if (!base) { $("utm-out").value = ""; return; }
        try {
          var u = new URL(base.startsWith("http") ? base : "https://" + base);
          [["utm_source","utm-source"],["utm_medium","utm-medium"],["utm_campaign","utm-campaign"],["utm_term","utm-term"],["utm_content","utm-content"]].forEach(function (pair) {
            var v = $(pair[1]).value.trim();
            if (v) u.searchParams.set(pair[0], v);
          });
          $("utm-out").value = u.toString();
        } catch (e) {
          $("utm-out").value = "Enter a valid website URL (e.g., https://toolsper.com)";
        }
      }
      ["utm-url","utm-source","utm-medium","utm-campaign","utm-term","utm-content"].forEach(function (i) { $(i).addEventListener("input", build); });
      $("utm-copy").addEventListener("click", function () { TF.copy($("utm-out").value); });
      build();
    },

    "word-to-markdown-converter": function () {
      var fileInp = $("wm-file"), out = $("wm-out"), status = $("wm-status"), btn = $("wm-run"), chosen = null;
      $("wm-drop").addEventListener("click", function () { fileInp.click(); });
      fileInp.addEventListener("change", function () {
        if (fileInp.files[0]) { chosen = fileInp.files[0]; btn.disabled = false; status.className = "status-msg show ok"; status.textContent = "Selected: " + chosen.name; }
      });
      btn.addEventListener("click", function () {
        if (!chosen) return;
        status.className = "status-msg show warn"; status.textContent = "Loading local DOCX converter...";
        function convert() {
          chosen.arrayBuffer().then(function (buf) {
            return window.mammoth.convertToHtml({ arrayBuffer: buf });
          }).then(function (res) {
            out.value = htmlToMarkdown(res.value || "");
            status.className = "status-msg show ok"; status.textContent = "Converted DOCX to Markdown locally!";
          }).catch(function (e) {
            status.className = "status-msg show err"; status.textContent = "DOCX error: " + e.message;
          });
        }
        if (window.mammoth) convert();
        else {
          var s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js";
          s.onload = convert;
          s.onerror = function () { status.className = "status-msg show err"; status.textContent = "Could not load DOCX converter. Check your connection."; };
          document.head.appendChild(s);
        }
      });
      $("wm-copy").addEventListener("click", function () { TF.copy(out.value); });
      $("wm-dl").addEventListener("click", function () { TF.downloadText("converted.md", out.value, "text/markdown"); });
    },

    "yaml-formatter": function () {
      function run() {
        var lines = $("yml-in").value.replace(/\t/g, "  ").split(/\r?\n/).map(function (l) {
          return l.replace(/[ \t]+$/, "").replace(/^(\s*-\s*|\s*[a-zA-Z0-9_-]+:)\s{2,}/, "$1 ");
        });
        $("yml-out").value = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
      }
      $("yml-in").addEventListener("input", run);
      $("yml-fmt").addEventListener("click", run);
      $("yml-copy").addEventListener("click", function () { TF.copy($("yml-out").value); });
      run();
    }
  };
})();
