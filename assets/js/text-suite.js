/* ==========================================================================
   Toolsper — Text Tools Online Suite Engine (100% Original, Client-Side)
   Only initializes the single active tool on the current page.
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("[data-text-tool]");
    if (!root) return;
    var id = root.getAttribute("data-text-tool");
    if (TOOLS[id]) TOOLS[id]();
  });

  function $(id) { return document.getElementById(id); }

  var NATO = {
    A:"Alpha",B:"Bravo",C:"Charlie",D:"Delta",E:"Echo",F:"Foxtrot",G:"Golf",H:"Hotel",I:"India",
    J:"Juliett",K:"Kilo",L:"Lima",M:"Mike",N:"November",O:"Oscar",P:"Papa",Q:"Quebec",R:"Romeo",
    S:"Sierra",T:"Tango",U:"Uniform",V:"Victor",W:"Whiskey",X:"X-ray",Y:"Yankee",Z:"Zulu",
    "0":"Zero","1":"One","2":"Two","3":"Three","4":"Four","5":"Five","6":"Six","7":"Seven","8":"Eight","9":"Nine"
  };

  var WINGDINGS = {
    A:"✌",B:"👌",C:"👍",D:"👎",E:"☜",F:"☞",G:"☝",H:"☟",I:"✋",J:"☺",K:"😐",L:"☹",M:"💣",N:"☠",O:"⚐",P:"🏱",Q:"✈",R:"☼",S:"💧",T:"❄",U:"✝",V:"✞",W:"☩",X:"✠",Y:"✡",Z:"☪",
    a:"♋",b:"♌",c:"♍",d:"♎",e:"♏",f:"♐",g:"♑",h:"♒",i:"♓",j:"🙰",k:"🙵",l:"●",m:"○",n:"■",o:"□",p:"▢",q:"❑",r:"❒",s:"◆",t:"◇",u:"◈",v:"❖",w:"⟐",x:"⌧",y:"⍓",z:"⌘"
  };
  var REV_WING = {};
  Object.keys(WINGDINGS).forEach(function (k) { REV_WING[WINGDINGS[k]] = k; });

  var HIEROGLYPHS = {
    A:"𓄿",B:"𓃀",C:"𓎡",D:"𓂧",E:"𓇋",F:"𓆑",G:"𓎼",H:"𓉔",I:"𓇋",J:"𓆓",K:"𓎡",L:"𓃭",M:"𓅓",N:"𓈖",O:"𓍯",P:"𓊪",Q:"𓈎",R:"𓂋",S:"𓋴",T:"𓏏",U:"𓅱",V:"𓆑",W:"𓅱",X:"𓎡𓋴",Y:"𓇌",Z:"𓊃"
  };

  var SHAKESPEARE_DICT = [
    ["you are", "thou art"], ["are you", "art thou"], ["you have", "thou hast"], ["do you", "dost thou"],
    ["you will", "thou wilt"], ["you", "thou"], ["your", "thy"], ["yours", "thine"], ["yourself", "thyself"],
    ["hello", "hail"], ["hi", "hark"], ["goodbye", "fare thee well"], ["bye", "farewell"],
    ["friend", "good fellow"], ["friends", "companions"], ["very", "most"], ["really", "verily"],
    ["please", "prithee"], ["thank you", "I thank thee"], ["thanks", "gramercy"], ["yes", "aye"],
    ["no", "nay"], ["maybe", "perchance"], ["perhaps", "mayhap"], ["often", "oft"], ["never", "ne'er"],
    ["before", "ere"], ["because", "forasmuch as"], ["does", "doth"], ["has", "hath"], ["have", "hast"],
    ["is not", "is't not"], ["it is", "'tis"], ["it was", "'twas"], ["where", "whither"], ["here", "hither"],
    ["why", "wherefore"], ["listen", "hark"], ["look", "behold"], ["understand", "comprehend"],
    ["money", "coin"], ["happy", "merry"], ["sad", "woeful"], ["angry", "wroth"], ["love", "fondly adore"]
  ];

  var ASCII_FONT = {
    A:[" /\\ ","/  \\","/==\\","|  |","|  |"], B:["|==\\","|  /","|==\\","|  /","|==/"],
    C:[" /==","|   ","|   ","|   "," \\=="], D:["|==\\","|  |","|  |","|  |","|==/"],
    E:["|===","|   ","|== ","|   ","|==="], F:["|===","|   ","|== ","|   ","|   "],
    G:[" /==","|   ","| ==", "|  |"," \\=/"], H:["|  |","|  |","|==|","|  |","|  |"],
    I:["==="," | "," | "," | ","==="], J:["  |","  |","  |","| |"," \\/"],
    K:["| /","|/ ","|\\ ","| \\","|  \\"], L:["|   ","|   ","|   ","|   ","|==="],
    M:["|\\ /|","| V |","|   |","|   |","|   |"], N:["|\\  |","| \\ |","|  \\|","|   |","|   |"],
    O:[" /\\ ","|  |","|  |","|  |"," \\/ "], P:["|==\\","|  |","|==/","|   ","|   "],
    Q:[" /\\ ","|  |","| \\|"," \\/\\","    "], R:["|==\\","|  /","|== ","| \\ ","|  \\"],
    S:[" /==","|   "," ==\\","   |","==/ "], T:["==="," | "," | "," | "," | "],
    U:["|  |","|  |","|  |","|  |"," \\/ "], V:["|  |","|  |"," \\/ "," \\/ ","  v "],
    W:["|   |","|   |","| ^ |","|/ \\|","|   |"], X:["\\ /"," X "," X ","/ \\","/ \\"],
    Y:["\\ /"," V "," | "," | "," | "], Z:["===","  /"," / ","/  ","==="],
    " ":["   ","   ","   ","   ","   "]
  };

  function numberToWordsEn(num) {
    if (num === 0) return "zero";
    var ones = ["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
    var tens = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
    var scales = ["","thousand","million","billion","trillion"];
    function chunk(n) {
      var s = "";
      if (n >= 100) { s += ones[Math.floor(n / 100)] + " hundred "; n %= 100; }
      if (n >= 20) { s += tens[Math.floor(n / 10)] + (n % 10 ? "-" + ones[n % 10] : "") + " "; }
      else if (n > 0) { s += ones[n] + " "; }
      return s.trim();
    }
    var neg = num < 0;
    var n = Math.abs(Math.floor(num));
    var parts = [], i = 0;
    while (n > 0) {
      var c = n % 1000;
      if (c) parts.unshift(chunk(c) + (scales[i] ? " " + scales[i] : ""));
      n = Math.floor(n / 1000); i++;
    }
    return (neg ? "minus " : "") + parts.join(" ").trim();
  }

  function toRoman(num) {
    var map = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    var res = "";
    map.forEach(function (p) { while (num >= p[0]) { res += p[1]; num -= p[0]; } });
    return res || "0";
  }

  var TOOLS = {
    "apa-citation-generator": function () {
      var fields = ["apa-type","apa-author","apa-year","apa-title","apa-source","apa-url"];
      function build() {
        var type = $("apa-type").value;
        var a = ($("apa-author").value || "Author, A. A.").trim();
        var y = ($("apa-year").value || "n.d.").trim();
        var t = ($("apa-title").value || "Title of the work").trim();
        var s = ($("apa-source").value || "Publisher / Site Name").trim();
        var u = $("apa-url").value.trim();
        var out = "";
        if (type === "website") out = a + " (" + y + "). " + t + ". " + s + "." + (u ? " " + u : "");
        else if (type === "book") out = a + " (" + y + "). *" + t + "*. " + s + ".";
        else if (type === "journal") out = a + " (" + y + "). " + t + ". *" + s + "*." + (u ? " " + u : "");
        else out = a + " (" + y + "). *" + t + "* [Video]. " + s + "." + (u ? " " + u : "");
        $("apa-output").value = out;
      }
      fields.forEach(function (f) { $(f).addEventListener("input", build); $(f).addEventListener("change", build); });
      $("apa-copy").addEventListener("click", function () { TF.copy($("apa-output").value); });
      build();
    },

    "ascii-art-generator": function () {
      function render() {
        var txt = ($("aa-input").value || "HI").toUpperCase().slice(0, 18);
        var rows = ["","","","",""];
        for (var i = 0; i < txt.length; i++) {
          var glyph = ASCII_FONT[txt[i]] || ASCII_FONT[" "];
          for (var r = 0; r < 5; r++) rows[r] += glyph[r] + " ";
        }
        $("aa-output").value = rows.join("\n");
      }
      $("aa-input").addEventListener("input", render);
      $("aa-copy").addEventListener("click", function () { TF.copy($("aa-output").value); });
      $("aa-download").addEventListener("click", function () { TF.downloadText("ascii-art.txt", $("aa-output").value); });
      render();
    },

    "compare-two-lists": function () {
      function run() {
        var cCase = $("cl-case").checked;
        var a = $("cl-a").value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
        var b = $("cl-b").value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
        var norm = function (s) { return cCase ? s : s.toLowerCase(); };
        var setA = {}, setB = {};
        a.forEach(function (x) { setA[norm(x)] = x; });
        b.forEach(function (x) { setB[norm(x)] = x; });
        var both = [], onlyA = [], onlyB = [];
        Object.keys(setA).forEach(function (k) { if (setB[k]) both.push(setA[k]); else onlyA.push(setA[k]); });
        Object.keys(setB).forEach(function (k) { if (!setA[k]) onlyB.push(setB[k]); });
        $("cl-both").value = both.join("\n");
        $("cl-only-a").value = onlyA.join("\n");
        $("cl-only-b").value = onlyB.join("\n");
        $("cl-stats").innerHTML =
          '<div class="stat-box"><span class="stat-val">' + both.length + '</span><span class="stat-lbl">In Both</span></div>' +
          '<div class="stat-box"><span class="stat-val">' + onlyA.length + '</span><span class="stat-lbl">Only List A</span></div>' +
          '<div class="stat-box"><span class="stat-val">' + onlyB.length + '</span><span class="stat-lbl">Only List B</span></div>';
      }
      ["cl-a","cl-b"].forEach(function (i) { $(i).addEventListener("input", run); });
      $("cl-case").addEventListener("change", run);
      document.querySelectorAll("[data-copy-target]").forEach(function (b) {
        b.addEventListener("click", function () { TF.copy($(b.getAttribute("data-copy-target")).value); });
      });
      run();
    },

    "copy-paste-symbols": function () {
      var groups = [
        ["Arrows", "← ↑ → ↓ ↔ ↕ ↖ ↗ ↘ ↙ ⇐ ⇑ ⇒ ⇓ ⇔ ➜ ➤ ➔ ↩ ↪ ↻ ↺"],
        ["Stars & Hearts", "★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ ✭ ✮ ✯ ❤ ♥ ♡ 💕 💖 ✨ ☀ ☾ ☁"],
        ["Checks & UI", "✓ ✔ ✕ ✖ ✗ ✘ ☑ ☒ ⚠ ⚡ 🔥 ⭐ ⏳ ⏱ 📌 📎 🔒 🔓 💡 🎯"],
        ["Math & Currency", "± × ÷ ≠ ≈ ≤ ≥ ∞ √ ∑ π ° ′ ″ % ‰ $ € £ ¥ ₹ ৳ ¢ ₿"],
        ["Punctuation & Legal", "© ® ™ § ¶ † ‡ • … — – « » ‹ › „ “ ” ‘ ’"]
      ];
      $("sym-container").innerHTML = groups.map(function (g) {
        var btns = g[1].split(" ").map(function (sym) {
          return '<button type="button" class="sym-btn" data-sym="' + TF.escapeHtml(sym) + '" title="Copy ' + TF.escapeHtml(sym) + '">' + sym + '</button>';
        }).join("");
        return '<h3 style="margin:18px 0 6px;font-size:1rem;">' + g[0] + '</h3><div class="symbol-grid">' + btns + '</div>';
      }).join("");
      $("sym-container").querySelectorAll(".sym-btn").forEach(function (b) {
        b.addEventListener("click", function () { TF.copy(b.getAttribute("data-sym"), "Copied " + b.getAttribute("data-sym")); });
      });
    },

    "duplicate-word-finder": function () {
      function run() {
        var words = ($("dwf-input").value.toLowerCase().match(/[a-z0-9']+/g) || []);
        var counts = {};
        words.forEach(function (w) { counts[w] = (counts[w] || 0) + 1; });
        var dups = Object.keys(counts).filter(function (w) { return counts[w] > 1; }).sort(function (a, b) { return counts[b] - counts[a]; });
        $("dwf-out").innerHTML = dups.length
          ? '<div class="seo-table-wrap"><table class="seo-table"><thead><tr><th>Repeated Word</th><th>Occurrences</th></tr></thead><tbody>' +
            dups.map(function (w) { return '<tr><td><strong>' + TF.escapeHtml(w) + '</strong></td><td>' + counts[w] + '</td></tr>'; }).join("") +
            '</tbody></table></div>'
          : '<p style="color:var(--text-muted);margin:10px 0 0;">No duplicate words found yet.</p>';
      }
      $("dwf-input").addEventListener("input", run);
      $("dwf-clear").addEventListener("click", function () { $("dwf-input").value = ""; run(); });
      run();
    },

    "em-dash-remover": function () {
      function run() {
        var rep = $("ed-rep").value;
        var src = $("ed-input").value;
        var re = /[—–]/g;
        var count = (src.match(re) || []).length;
        $("ed-output").value = src.replace(re, rep).replace(/[ \t]{2,}/g, " ");
        $("ed-status").className = "status-msg show ok";
        $("ed-status").textContent = count + " dash(es) replaced.";
      }
      $("ed-input").addEventListener("input", run);
      $("ed-rep").addEventListener("change", run);
      $("ed-copy").addEventListener("click", function () { TF.copy($("ed-output").value); });
      run();
    },

    "email-extractor": function () {
      function run() {
        var raw = $("ee-input").value.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
        var unique = $("ee-dedupe").checked;
        var list = unique ? Array.from(new Set(raw.map(function (e) { return e.toLowerCase(); }))) : raw;
        var sep = $("ee-sep").value === "comma" ? ", " : "\n";
        $("ee-output").value = list.join(sep);
        $("ee-status").className = "status-msg show ok";
        $("ee-status").textContent = "Found " + list.length + " email address(es).";
      }
      ["ee-input"].forEach(function (i) { $(i).addEventListener("input", run); });
      ["ee-dedupe","ee-sep"].forEach(function (i) { $(i).addEventListener("change", run); });
      $("ee-copy").addEventListener("click", function () { TF.copy($("ee-output").value); });
      $("ee-download").addEventListener("click", function () { TF.downloadText("emails.txt", $("ee-output").value); });
      run();
    },

    "hieroglyphics-translator": function () {
      function run() {
        var s = $("hg-input").value.toUpperCase();
        $("hg-output").value = s.split("").map(function (ch) { return HIEROGLYPHS[ch] || ch; }).join("");
      }
      $("hg-input").addEventListener("input", run);
      $("hg-copy").addEventListener("click", function () { TF.copy($("hg-output").value); });
      run();
    },

    "image-to-text-converter": function () {
      var fileInp = $("ocr-file"), imgPreview = $("ocr-preview"), out = $("ocr-output"), status = $("ocr-status"), runBtn = $("ocr-run");
      var chosen = null;
      fileInp.addEventListener("change", function () {
        if (!fileInp.files[0]) return;
        chosen = fileInp.files[0];
        imgPreview.src = URL.createObjectURL(chosen);
        $("ocr-prev-wrap").style.display = "block";
        runBtn.disabled = false;
      });
      $("ocr-drop").addEventListener("click", function () { fileInp.click(); });
      runBtn.addEventListener("click", function () {
        if (!chosen) return;
        status.className = "status-msg show warn";
        status.textContent = "Loading browser OCR engine (runs locally once downloaded)...";
        function startOcr() {
          window.Tesseract.recognize(chosen, "eng", {
            logger: function (m) {
              if (m.status === "recognizing text") {
                status.textContent = "Extracting text... " + Math.round((m.progress || 0) * 100) + "%";
              }
            }
          }).then(function (res) {
            out.value = res.data.text || "";
            status.className = "status-msg show ok";
            status.textContent = "Done! Text extracted locally in your browser.";
          }).catch(function (err) {
            status.className = "status-msg show err";
            status.textContent = "OCR error: " + err.message;
          });
        }
        if (window.Tesseract) startOcr();
        else {
          var s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
          s.onload = startOcr;
          s.onerror = function () {
            status.className = "status-msg show err";
            status.textContent = "Could not load OCR engine. Check your internet connection and retry.";
          };
          document.head.appendChild(s);
        }
      });
      $("ocr-copy").addEventListener("click", function () { TF.copy(out.value); });
    },

    "invisible-text-generator": function () {
      var CHAR = "\u2800"; // Braille blank pattern (widely accepted)
      function gen() {
        var n = Math.max(1, Math.min(500, parseInt($("inv-count").value, 10) || 1));
        $("inv-output").value = CHAR.repeat(n);
        $("inv-status").className = "status-msg show ok";
        $("inv-status").textContent = "Generated " + n + " invisible character(s). Click Copy to use.";
      }
      $("inv-gen").addEventListener("click", gen);
      $("inv-count").addEventListener("input", gen);
      $("inv-copy").addEventListener("click", function () { TF.copy($("inv-output").value, "Invisible text copied!"); });
      gen();
    },

    "nato-phonetic-translator": function () {
      function run() {
        var out = $("nato-input").value.toUpperCase().split("").map(function (ch) {
          if (ch === " ") return " / ";
          return NATO[ch] || ch;
        }).join(" ").replace(/\s+\/\s+/g, "  /  ").trim();
        $("nato-output").value = out;
      }
      $("nato-input").addEventListener("input", run);
      $("nato-copy").addEventListener("click", function () { TF.copy($("nato-output").value); });
      run();
    },

    "number-sorter": function () {
      function run() {
        var nums = ($("ns-input").value.match(/-?\d+(\.\d+)?/g) || []).map(Number);
        var mode = $("ns-order").value;
        nums.sort(function (a, b) { return mode === "asc" ? a - b : b - a; });
        if ($("ns-unique").checked) nums = Array.from(new Set(nums));
        var sep = $("ns-sep").value === "comma" ? ", " : "\n";
        $("ns-output").value = nums.join(sep);
        $("ns-status").className = "status-msg show ok";
        $("ns-status").textContent = "Sorted " + nums.length + " number(s).";
      }
      $("ns-input").addEventListener("input", run);
      ["ns-order","ns-unique","ns-sep"].forEach(function (i) { $(i).addEventListener("change", run); });
      $("ns-copy").addEventListener("click", function () { TF.copy($("ns-output").value); });
      run();
    },

    "number-to-words-converter": function () {
      function run() {
        var raw = $("nw-input").value.trim().replace(/,/g, "");
        if (!raw || isNaN(Number(raw))) { $("nw-output").value = ""; return; }
        var parts = raw.split(".");
        var whole = parseInt(parts[0], 10);
        var res = numberToWordsEn(whole);
        if (parts[1]) {
          res += " point " + parts[1].split("").map(function (d) { return numberToWordsEn(parseInt(d, 10)); }).join(" ");
        }
        $("nw-output").value = res.charAt(0).toUpperCase() + res.slice(1);
      }
      $("nw-input").addEventListener("input", run);
      $("nw-copy").addEventListener("click", function () { TF.copy($("nw-output").value); });
      run();
    },

    "online-notepad": function () {
      var ta = $("np-input"), st = $("np-stats"), KEY = "toolsper_notepad";
      try { ta.value = localStorage.getItem(KEY) || ""; } catch (e) {}
      function save() {
        try { localStorage.setItem(KEY, ta.value); } catch (e) {}
        var words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        st.textContent = "Auto-saved locally · " + words + " words · " + ta.value.length + " characters";
      }
      ta.addEventListener("input", save);
      $("np-copy").addEventListener("click", function () { TF.copy(ta.value); });
      $("np-download").addEventListener("click", function () { TF.downloadText("notes.txt", ta.value); });
      $("np-clear").addEventListener("click", function () {
        if (!ta.value || confirm("Clear your saved note?")) { ta.value = ""; save(); }
      });
      save();
    },

    "sentence-counter": function () {
      function run() {
        var txt = $("sc-input").value.trim();
        var sents = txt ? txt.split(/[.!?]+(?:\s|$)/).filter(function (s) { return s.trim().length > 0; }) : [];
        var words = txt ? txt.split(/\s+/).length : 0;
        var avg = sents.length ? (words / sents.length).toFixed(1) : "0";
        $("sc-stats").innerHTML =
          '<div class="stat-box"><span class="stat-val">' + sents.length + '</span><span class="stat-lbl">Sentences</span></div>' +
          '<div class="stat-box"><span class="stat-val">' + words + '</span><span class="stat-lbl">Words</span></div>' +
          '<div class="stat-box"><span class="stat-val">' + avg + '</span><span class="stat-lbl">Avg Words/Sent</span></div>';
      }
      $("sc-input").addEventListener("input", run);
      $("sc-clear").addEventListener("click", function () { $("sc-input").value = ""; run(); });
      run();
    },

    "phonetic-spelling-generator": function () {
      function run() {
        var out = $("ps-input").value.split("").map(function (c) {
          var u = c.toUpperCase();
          if (c === " ") return "[space]";
          if (NATO[u]) return u + " as in " + NATO[u];
          return c;
        }).join("\n");
        $("ps-output").value = out;
      }
      $("ps-input").addEventListener("input", run);
      $("ps-copy").addEventListener("click", function () { TF.copy($("ps-output").value); });
      run();
    },

    "pig-latin-translator": function () {
      function convertWord(w) {
        var m = w.match(/^([a-zA-Z]+)([^a-zA-Z]*)$/);
        if (!m) return w;
        var word = m[1], tail = m[2];
        if (/^[aeiouAEIOU]/.test(word)) return word + "yay" + tail;
        var match = word.match(/^([^aeiouAEIOU]+)(.*)$/);
        if (!match) return word + "ay" + tail;
        var res = match[2] + match[1].toLowerCase() + "ay";
        if (word[0] === word[0].toUpperCase()) res = res[0].toUpperCase() + res.slice(1);
        return res + tail;
      }
      function run() {
        $("pl-output").value = $("pl-input").value.split(/(\s+)/).map(function (t) {
          return t.trim() ? convertWord(t) : t;
        }).join("");
      }
      $("pl-input").addEventListener("input", run);
      $("pl-copy").addEventListener("click", function () { TF.copy($("pl-output").value); });
      run();
    },

    "plain-text-converter": function () {
      function run() {
        var s = $("pt-input").value
          .replace(/<[^>]*>/g, "")
          .replace(/[\u2018\u2019]/g, "'")
          .replace(/[\u201C\u201D]/g, '"')
          .replace(/[\u2013\u2014]/g, "-")
          .replace(/\u00A0/g, " ")
          .replace(/[*_`~#]+/g, "")
          .replace(/[ \t]{2,}/g, " ")
          .trim();
        $("pt-output").value = s;
      }
      $("pt-input").addEventListener("input", run);
      $("pt-copy").addEventListener("click", function () { TF.copy($("pt-output").value); });
      run();
    },

    "remove-line-breaks": function () {
      function run() {
        var mode = $("rlb-mode").value;
        var s = $("rlb-input").value;
        if (mode === "space") s = s.replace(/\r?\n+/g, " ").replace(/[ \t]{2,}/g, " ").trim();
        else if (mode === "keep-para") s = s.replace(/\n{2,}/g, "[[P]]").replace(/\r?\n/g, " ").replace(/\[\[P\]\]/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
        else s = s.replace(/\r?\n/g, "");
        $("rlb-output").value = s;
      }
      $("rlb-input").addEventListener("input", run);
      $("rlb-mode").addEventListener("change", run);
      $("rlb-copy").addEventListener("click", function () { TF.copy($("rlb-output").value); });
      run();
    },

    "remove-text-formatting": function () {
      function run() {
        var doc = new DOMParser().parseFromString($("rtf-input").value, "text/html");
        var plain = (doc.body ? (doc.body.textContent || "") : "").replace(/\s{2,}/g, " ").trim();
        $("rtf-output").value = plain;
      }
      $("rtf-input").addEventListener("input", run);
      $("rtf-copy").addEventListener("click", function () { TF.copy($("rtf-output").value); });
      run();
    },

    "remove-underscores": function () {
      function run() {
        var rep = $("ru-rep").value;
        $("ru-output").value = $("ru-input").value.replace(/_/g, rep);
      }
      $("ru-input").addEventListener("input", run);
      $("ru-rep").addEventListener("change", run);
      $("ru-copy").addEventListener("click", function () { TF.copy($("ru-output").value); });
      run();
    },

    "repeat-text-generator": function () {
      function run() {
        var txt = $("rt-input").value;
        var count = Math.max(1, Math.min(2000, parseInt($("rt-count").value, 10) || 1));
        var sep = $("rt-sep").value === "newline" ? "\n" : $("rt-sep").value === "space" ? " " : "";
        $("rt-output").value = Array(count).fill(txt).join(sep);
      }
      ["rt-input","rt-count"].forEach(function (i) { $(i).addEventListener("input", run); });
      $("rt-sep").addEventListener("change", run);
      $("rt-copy").addEventListener("click", function () { TF.copy($("rt-output").value); });
      run();
    },

    "reverse-text-generator": function () {
      function run() {
        var s = $("rv-input").value;
        var mode = $("rv-mode").value;
        if (mode === "chars") $("rv-output").value = s.split("").reverse().join("");
        else if (mode === "words") $("rv-output").value = s.split(/\s+/).reverse().join(" ");
        else $("rv-output").value = s.split("\n").reverse().join("\n");
      }
      $("rv-input").addEventListener("input", run);
      $("rv-mode").addEventListener("change", run);
      $("rv-copy").addEventListener("click", function () { TF.copy($("rv-output").value); });
      run();
    },

    "roman-numeral-date-converter": function () {
      function run() {
        var val = $("rd-date").value;
        if (!val) return;
        var p = val.split("-").map(Number);
        var sep = $("rd-sep").value;
        var fmt = $("rd-fmt").value;
        var y = toRoman(p[0]), m = toRoman(p[1]), d = toRoman(p[2]);
        var out = fmt === "mdy" ? [m,d,y].join(sep) : fmt === "dmy" ? [d,m,y].join(sep) : [y,m,d].join(sep);
        $("rd-output").value = out;
      }
      $("rd-date").value = "2026-12-25";
      ["rd-date","rd-sep","rd-fmt"].forEach(function (i) { $(i).addEventListener("change", run); });
      $("rd-copy").addEventListener("click", function () { TF.copy($("rd-output").value); });
      run();
    },

    "sentence-case-converter": function () {
      function run() {
        var s = $("snc-input").value.toLowerCase().replace(/(^\s*[a-z])|([.!?]\s+[a-z])|(\n\s*[a-z])/g, function (m) {
          return m.toUpperCase();
        });
        $("snc-output").value = s;
      }
      $("snc-input").addEventListener("input", run);
      $("snc-copy").addEventListener("click", function () { TF.copy($("snc-output").value); });
      run();
    },

    "shakespeare-translator": function () {
      function run() {
        var s = $("shk-input").value;
        SHAKESPEARE_DICT.forEach(function (pair) {
          var re = new RegExp("\\b" + pair[0] + "\\b", "gi");
          s = s.replace(re, function (m) {
            return m[0] === m[0].toUpperCase() ? pair[1][0].toUpperCase() + pair[1].slice(1) : pair[1];
          });
        });
        $("shk-output").value = s;
      }
      $("shk-input").addEventListener("input", run);
      $("shk-copy").addEventListener("click", function () { TF.copy($("shk-output").value); });
      run();
    },

    "sort-words-alphabetically": function () {
      function run() {
        var words = $("sw-input").value.split(/[\s,]+/).filter(Boolean);
        var order = $("sw-order").value;
        words.sort(function (a, b) { return order === "az" ? a.localeCompare(b) : b.localeCompare(a); });
        if ($("sw-unique").checked) words = Array.from(new Set(words));
        var sep = $("sw-sep").value === "comma" ? ", " : $("sw-sep").value === "newline" ? "\n" : " ";
        $("sw-output").value = words.join(sep);
      }
      $("sw-input").addEventListener("input", run);
      ["sw-order","sw-unique","sw-sep"].forEach(function (i) { $(i).addEventListener("change", run); });
      $("sw-copy").addEventListener("click", function () { TF.copy($("sw-output").value); });
      run();
    },

    "text-compare": function () {
      function run() {
        var a = $("tc-a").value.split(/\r?\n/);
        var b = $("tc-b").value.split(/\r?\n/);
        var max = Math.max(a.length, b.length);
        var html = "", diffs = 0;
        for (var i = 0; i < max; i++) {
          var la = a[i] !== undefined ? a[i] : "";
          var lb = b[i] !== undefined ? b[i] : "";
          if (la === lb) html += '<span class="diff-same">  ' + TF.escapeHtml(la) + '</span>';
          else {
            diffs++;
            if (a[i] !== undefined) html += '<span class="diff-del">- ' + TF.escapeHtml(la) + '</span>';
            if (b[i] !== undefined) html += '<span class="diff-add">+ ' + TF.escapeHtml(lb) + '</span>';
          }
        }
        $("tc-diff").innerHTML = html || '<span class="diff-same">Paste two texts above to compare line by line.</span>';
        $("tc-status").className = "status-msg show " + (diffs ? "warn" : "ok");
        $("tc-status").textContent = diffs ? diffs + " differing line(s) highlighted." : "Both texts are identical.";
      }
      $("tc-a").addEventListener("input", run);
      $("tc-b").addEventListener("input", run);
      run();
    },

    "title-case-converter": function () {
      var SMALL = /^(a|an|and|as|at|but|by|en|for|if|in|nor|of|on|or|per|the|to|vs\.?|via)$/i;
      function run() {
        var parts = $("tcc-input").value.toLowerCase().split(/(\s+)/);
        var total = parts.filter(function (p) { return p.trim().length > 0; }).length;
        var idx = 0;
        $("tcc-output").value = parts.map(function (p) {
          if (!p.trim()) return p;
          idx++;
          if (idx === 1 || idx === total || !SMALL.test(p.replace(/[^a-z.]/gi, ""))) {
            return p.replace(/^[a-z]/, function (c) { return c.toUpperCase(); });
          }
          return p;
        }).join("");
      }
      $("tcc-input").addEventListener("input", run);
      $("tcc-copy").addEventListener("click", function () { TF.copy($("tcc-output").value); });
      run();
    },

    "whitespace-remover": function () {
      function run() {
        var s = $("ws-input").value;
        if ($("ws-trim").checked) s = s.replace(/^[ \t]+|[ \t]+$/gm, "");
        if ($("ws-multi").checked) s = s.replace(/[ \t]{2,}/g, " ");
        if ($("ws-empty").checked) s = s.replace(/\n\s*\n+/g, "\n");
        if ($("ws-all").checked) s = s.replace(/\s+/g, "");
        $("ws-output").value = s;
      }
      $("ws-input").addEventListener("input", run);
      ["ws-trim","ws-multi","ws-empty","ws-all"].forEach(function (i) { $(i).addEventListener("change", run); });
      $("ws-copy").addEventListener("click", function () { TF.copy($("ws-output").value); });
      run();
    },

    "wingdings-translator": function () {
      function enc() {
        $("wd-output").value = $("wd-input").value.split("").map(function (c) { return WINGDINGS[c] || c; }).join("");
      }
      function dec() {
        $("wd-output").value = Array.from($("wd-input").value).map(function (c) { return REV_WING[c] || c; }).join("");
      }
      $("wd-enc").addEventListener("click", enc);
      $("wd-dec").addEventListener("click", dec);
      $("wd-input").addEventListener("input", enc);
      $("wd-copy").addEventListener("click", function () { TF.copy($("wd-output").value); });
      enc();
    },

    "word-cloud-generator": function () {
      var STOP = { the:1,and:1,of:1,to:1,a:1,in:1,is:1,it:1,that:1,for:1,on:1,with:1,as:1,at:1,by:1,from:1,or:1,an:1,be:1,are:1,this:1,was:1 };
      var COLORS = ["#0052ea","#06183e","#1d4ed8","#0284c7","#2563eb","#1e3a8a"];
      function gen() {
        var words = ($("wc-cloud-input").value.toLowerCase().match(/[a-z0-9]{2,}/g) || []).filter(function (w) { return !STOP[w]; });
        var freq = {};
        words.forEach(function (w) { freq[w] = (freq[w] || 0) + 1; });
        var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 40);
        if (!top.length) { $("wc-cloud-box").innerHTML = '<span style="color:var(--text-muted);">Paste text above to build a word cloud.</span>'; return; }
        var max = freq[top[0]], min = freq[top[top.length - 1]];
        $("wc-cloud-box").innerHTML = top.map(function (w, i) {
          var ratio = max === min ? 0.5 : (freq[w] - min) / (max - min);
          var size = (0.9 + ratio * 2.1).toFixed(2);
          var col = COLORS[i % COLORS.length];
          return '<span class="cloud-word" style="font-size:' + size + 'rem;color:' + col + ';" title="' + freq[w] + ' occurrences">' + TF.escapeHtml(w) + '</span>';
        }).join("");
      }
      $("wc-cloud-input").addEventListener("input", gen);
      $("wc-cloud-gen").addEventListener("click", gen);
      gen();
    },

    "word-frequency-counter": function () {
      function run() {
        var words = ($("wfc-input").value.toLowerCase().match(/[a-z0-9']+/g) || []);
        var total = words.length;
        var freq = {};
        words.forEach(function (w) { freq[w] = (freq[w] || 0) + 1; });
        var sorted = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 30);
        $("wfc-out").innerHTML = sorted.length
          ? '<div class="seo-table-wrap"><table class="seo-table"><thead><tr><th>Word</th><th>Count</th><th>Share</th></tr></thead><tbody>' +
            sorted.map(function (w) {
              return '<tr><td><strong>' + TF.escapeHtml(w) + '</strong></td><td>' + freq[w] + '</td><td>' + ((freq[w] / total) * 100).toFixed(1) + '%</td></tr>';
            }).join("") + '</tbody></table></div>'
          : '<p style="color:var(--text-muted);margin:10px 0 0;">Start typing or paste text to inspect word frequency.</p>';
      }
      $("wfc-input").addEventListener("input", run);
      run();
    }
  };
})();
