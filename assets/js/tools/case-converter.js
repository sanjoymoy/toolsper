(function () {
  var ta = document.getElementById("cc-input");
  var stats = document.getElementById("cc-stats");
  var SMALL_WORDS = /^(a|an|and|as|at|but|by|en|for|if|in|nor|of|on|or|per|the|to|vs\.?|via)$/i;

  function wordsOf(s) {
    return (s.match(/[A-Za-z0-9]+/g) || []).map(function (w) { return w.toLowerCase(); });
  }

  function updateStats() {
    var v = ta.value;
    var chars = v.length;
    var words = v.trim() ? v.trim().split(/\s+/).length : 0;
    var sents = v.trim() ? (v.match(/[.!?]+(\s|$)/g) || []).length || 1 : 0;
    var lines = v ? v.split(/\r\n|\r|\n/).length : 0;
    stats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + chars + '</span><span class="stat-lbl">Characters</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + words + '</span><span class="stat-lbl">Words</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + sents + '</span><span class="stat-lbl">Sentences</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + lines + '</span><span class="stat-lbl">Lines</span></div>';
  }

  var transforms = {
    sentence: function (s) {
      return s.toLowerCase().replace(/(^\s*[a-z])|([.!?]\s+[a-z])|(\n\s*[a-z])/g, function (m) {
        return m.toUpperCase();
      });
    },
    lower: function (s) { return s.toLowerCase(); },
    upper: function (s) { return s.toUpperCase(); },
    capitalized: function (s) {
      return s.toLowerCase().replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
    },
    title: function (s) {
      var parts = s.toLowerCase().split(/(\s+)/);
      var wordCount = parts.filter(function (p) { return p.trim().length > 0; }).length;
      var idx = 0;
      return parts.map(function (p) {
        if (!p.trim()) return p;
        idx++;
        if (idx === 1 || idx === wordCount || !SMALL_WORDS.test(p.replace(/[^a-z.]/gi, ""))) {
          return p.replace(/^[a-z]/, function (c) { return c.toUpperCase(); });
        }
        return p;
      }).join("");
    },
    alternating: function (s) {
      var i = 0;
      return s.split("").map(function (ch) {
        if (/[a-zA-Z]/.test(ch)) {
          var out = i % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase();
          i++;
          return out;
        }
        return ch;
      }).join("");
    },
    inverse: function (s) {
      return s.split("").map(function (ch) {
        return ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase();
      }).join("");
    },
    camel: function (s) {
      var w = wordsOf(s);
      return w.map(function (x, i) { return i === 0 ? x : x[0].toUpperCase() + x.slice(1); }).join("");
    },
    pascal: function (s) {
      return wordsOf(s).map(function (x) { return x[0].toUpperCase() + x.slice(1); }).join("");
    },
    snake: function (s) { return wordsOf(s).join("_"); },
    screaming: function (s) { return wordsOf(s).join("_").toUpperCase(); },
    kebab: function (s) { return wordsOf(s).join("-"); },
    dot: function (s) { return wordsOf(s).join("."); }
  };

  document.querySelectorAll("[data-case]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var fn = transforms[btn.getAttribute("data-case")];
      if (!fn) return;
      ta.value = fn(ta.value);
      updateStats();
    });
  });

  document.getElementById("cc-copy").addEventListener("click", function () { TF.copy(ta.value); });
  document.getElementById("cc-download").addEventListener("click", function () {
    if (ta.value) TF.downloadText("converted-text.txt", ta.value);
  });
  document.getElementById("cc-clear").addEventListener("click", function () { ta.value = ""; updateStats(); ta.focus(); });
  ta.addEventListener("input", updateStats);
  updateStats();
})();
