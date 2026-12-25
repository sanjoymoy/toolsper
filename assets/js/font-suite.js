/* ==========================================================================
   Toolsper — Font Styles Tools Suite Engine (100% Original, Client-Side)
   Powers all 32 Unicode font generators & decoders with zero dependencies.
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("[data-font-tool]");
    if (!root) return;
    initTool(root.getAttribute("data-font-tool"));
  });

  function $(id) { return document.getElementById(id); }

  function mapRanges(str, u, l, d) {
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 65 && c <= 90 && u) out += String.fromCodePoint(u + c - 65);
      else if (c >= 97 && c <= 122 && l) out += String.fromCodePoint(l + c - 97);
      else if (c >= 48 && c <= 57 && d) out += String.fromCodePoint(d + c - 48);
      else out += str[i];
    }
    return out;
  }

  var SMALL_CAPS = { a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ғ",g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",k:"ᴋ",l:"ʟ",m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",s:"s",t:"ᴛ",u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",y:"ʏ",z:"ᴢ" };
  var SUPER = { a:"ᵃ",b:"ᵇ",c:"ᶜ",d:"ᵈ",e:"ᵉ",f:"ᶠ",g:"ᵍ",h:"ʰ",i:"ⁱ",j:"ʲ",k:"ᵏ",l:"ˡ",m:"ᵐ",n:"ⁿ",o:"ᵒ",p:"ᵖ",r:"ʳ",s:"ˢ",t:"ᵗ",u:"ᵘ",v:"ᵛ",w:"ʷ",x:"ˣ",y:"ʸ",z:"ᶻ",A:"ᴬ",B:"ᴮ",D:"ᴰ",E:"ᴱ",G:"ᴳ",H:"ᴴ",I:"ᴵ",J:"ᴶ",K:"ᴷ",L:"ᴸ",M:"ᴹ",N:"ᴺ",O:"ᴼ",P:"ᴾ",R:"ᴿ",T:"ᵀ",U:"ᵁ",V:"ⱽ",W:"ᵂ","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","-":"⁻","=":"⁼","(":"⁽",")":"⁾" };
  var SUB = { a:"ₐ",e:"ₑ",h:"ₕ",i:"ᵢ",j:"ⱼ",k:"ₖ",l:"ₗ",m:"ₘ",n:"ₙ",o:"ₒ",p:"ₚ",r:"ᵣ",s:"ₛ",t:"ₜ",u:"ᵤ",v:"ᵥ",x:"ₓ","0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","+":"₊","-":"₋","=":"₌","(":"₍",")":"₎" };
  var UPSIDE = { a:"ɐ",b:"q",c:"ɔ",d:"p",e:"ǝ",f:"ɟ",g:"ƃ",h:"ɥ",i:"ı",j:"ɾ",k:"ʞ",l:"ʃ",m:"ɯ",n:"u",o:"o",p:"d",q:"b",r:"ɹ",s:"s",t:"ʇ",u:"n",v:"ʌ",w:"ʍ",x:"x",y:"ʎ",z:"z",A:"∀",B:"ᗺ",C:"Ɔ",D:"ᗡ",E:"Ǝ",F:"Ⅎ",G:"⅁",H:"H",I:"I",J:"ſ",K:"ʞ",L:"˥",M:"W",N:"N",O:"O",P:"Ԁ",Q:"Q",R:"ᴚ",S:"S",T:"⊥",U:"∩",V:"Λ",W:"M",X:"X",Y:"⅄",Z:"Z","?":"¿","!":"¡",".":"˙",",":"'","(":" )",")":"(" };
  var MIRROR = { a:"ɒ",b:"d",c:"ɔ",d:"b",e:"ɘ",f:"Ꮈ",g:"ǫ",h:"ʜ",i:"i",j:"ꞁ",k:"ʞ",l:"l",m:"m",n:"n",o:"o",p:"q",q:"p",r:"ɿ",s:"ƨ",t:"ƚ",u:"u",v:"v",w:"w",x:"x",y:"ʏ",z:"ƹ",A:"A",B:"ᙠ",C:"Ɔ",D:"ᗡ",E:"Ǝ",F:"ꟻ",G:"Ꭾ",H:"H",I:"I",J:"Ⴑ",K:"⋊",L:"⅃",M:"M",N:"И",O:"O",P:"ꟼ",Q:"Ọ",R:"Я",S:"Ƨ",T:"T",U:"U",V:"V",W:"W",X:"X",Y:"Y",Z:"Z" };
  var Z_UP = ["\u030d","\u030e","\u0304","\u0305","\u033f","\u0311","\u0306","\u0310","\u0352","\u0357","\u0351","\u0307","\u0308","\u030a","\u0342","\u0313","\u0301","\u0300"];
  var Z_MID = ["\u0315","\u031b","\u0340","\u0341","\u0358","\u0321","\u0322","\u0327","\u0328","\u0334","\u0335","\u0336","\u0337","\u0338"];
  var Z_DOWN = ["\u0316","\u0317","\u0318","\u0319","\u031c","\u031d","\u031e","\u031f","\u0320","\u0324","\u0325","\u0326","\u0329","\u032a","\u032b","\u032c","\u032d","\u032e"];
  var STACK_UP = ["\u0363","\u0364","\u0365","\u0366","\u0367","\u0368","\u0369","\u036a","\u036b","\u036c","\u036d","\u036e","\u036f"];

  function mapDict(str, dict, rev) {
    var out = "";
    for (var i = 0; i < str.length; i++) out += dict[str[i]] || str[i];
    return rev ? Array.from(out).reverse().join("") : out;
  }

  function toWide(s) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c === 32) out += "  ";
      else if (c >= 33 && c <= 126) out += String.fromCodePoint(c + 0xFEE0);
      else out += s[i];
    }
    return out;
  }

  function combining(s, mark) {
    return Array.from(s).map(function (c) { return c === " " ? " " : c + mark; }).join("");
  }

  function zalgo(s, lvl) {
    lvl = Math.max(1, Math.min(8, lvl || 3));
    return Array.from(s).map(function (ch) {
      if (ch === " " || ch === "\n") return ch;
      var out = ch;
      for (var i = 0; i < lvl; i++) {
        out += Z_UP[Math.floor(Math.random() * Z_UP.length)];
        out += Z_DOWN[Math.floor(Math.random() * Z_DOWN.length)];
        if (i % 2 === 0) out += Z_MID[Math.floor(Math.random() * Z_MID.length)];
      }
      return out;
    }).join("");
  }

  function bigText(s) {
    var out = [];
    Array.from(s.toUpperCase()).forEach(function (c) {
      if (c === " ") out.push("  ");
      else if (c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90) out.push("【" + String.fromCodePoint(0x1D5D4 + c.charCodeAt(0) - 65) + "】");
      else out.push(c);
    });
    return out.join("");
  }

  var STYLES = {
    boldSerif: { name: "Bold Serif", fn: function (s) { return mapRanges(s, 0x1D400, 0x1D41A, 0x1D7CE); } },
    boldSans: { name: "Bold Sans", fn: function (s) { return mapRanges(s, 0x1D5D4, 0x1D5EE, 0x1D7EC); } },
    italicSerif: { name: "Italic Serif", fn: function (s) { return mapRanges(s, 0x1D434, 0x1D44E, 0); } },
    italicSans: { name: "Italic Sans", fn: function (s) { return mapRanges(s, 0x1D608, 0x1D622, 0); } },
    boldItalic: { name: "Bold Italic", fn: function (s) { return mapRanges(s, 0x1D468, 0x1D482, 0); } },
    boldItalicSans: { name: "Bold Italic Sans", fn: function (s) { return mapRanges(s, 0x1D63C, 0x1D656, 0); } },
    script: { name: "Cursive Script", fn: function (s) { return mapRanges(s, 0x1D4D0, 0x1D4EA, 0); } },
    scriptLight: { name: "Light Script", fn: function (s) { return mapRanges(s, 0x1D49C, 0x1D4B6, 0); } },
    gothic: { name: "Gothic / Fraktur", fn: function (s) { return mapRanges(s, 0x1D56C, 0x1D586, 0); } },
    gothicLight: { name: "Classic Fraktur", fn: function (s) { return mapRanges(s, 0x1D504, 0x1D51E, 0); } },
    doubleStruck: { name: "Double-Struck", fn: function (s) { return mapRanges(s, 0x1D538, 0x1D552, 0x1D7D8); } },
    monospace: { name: "Typewriter / Monospace", fn: function (s) { return mapRanges(s, 0x1D670, 0x1D68A, 0x1D7F6); } },
    bubble: { name: "Circled Bubbles", fn: function (s) { return mapRanges(s, 0x24B6, 0x24D0, 0); } },
    bubbleDark: { name: "Filled Bubbles", fn: function (s) { return mapRanges(s.toUpperCase(), 0x1F150, 0, 0); } },
    squared: { name: "Squared Caps", fn: function (s) { return mapRanges(s.toUpperCase(), 0x1F130, 0, 0); } },
    squaredDark: { name: "Filled Squares", fn: function (s) { return mapRanges(s.toUpperCase(), 0x1F170, 0, 0); } },
    wide: { name: "Wide / Vaporwave", fn: toWide },
    aestheticSpace: { name: "Aesthetic Spaced", fn: function (s) { return Array.from(s).join(" "); } },
    smallCaps: { name: "Small Caps", fn: function (s) { return mapDict(s.toLowerCase(), SMALL_CAPS, false); } },
    superscript: { name: "Superscript (Tiny)", fn: function (s) { return mapDict(s, SUPER, false); } },
    subscript: { name: "Subscript", fn: function (s) { return mapDict(s.toLowerCase(), SUB, false); } },
    strike: { name: "Strikethrough", fn: function (s) { return combining(s, "\u0336"); } },
    slash: { name: "Slash Through", fn: function (s) { return combining(s, "\u0337"); } },
    underline: { name: "Underline", fn: function (s) { return combining(s, "\u0332"); } },
    doubleUnderline: { name: "Double Underline", fn: function (s) { return combining(s, "\u0333"); } },
    upsideDown: { name: "Upside Down", fn: function (s) { return mapDict(s, UPSIDE, true); } },
    mirror: { name: "Mirror Flipped", fn: function (s) { return mapDict(s, MIRROR, true); } },
    stacked: { name: "Stacked Text", fn: function (s) { return Array.from(s).map(function (c, i) { return c === " " ? " " : c + STACK_UP[i % STACK_UP.length]; }).join(""); } },
    bigBox: { name: "Big Boxed Text", fn: bigText },
    cuteSparkle: { name: "Cute Sparkle", fn: function (s) { return "✧ " + STYLES.script.fn(s) + " ✧"; } },
    cuteHearts: { name: "Cute Hearts", fn: function (s) { return "♡ " + STYLES.italicSans.fn(s) + " ♡"; } },
    cuteStars: { name: "Star Frame", fn: function (s) { return "★彡 " + STYLES.boldSans.fn(s) + " 彡★"; } },
    stylishCrown: { name: "Royal Name", fn: function (s) { return "♛ " + STYLES.gothic.fn(s) + " ♛"; } },
    stylishWings: { name: "Winged Name", fn: function (s) { return "꧁ " + STYLES.boldSerif.fn(s) + " ꧂"; } },
    stylishArrow: { name: "Arrow Accent", fn: function (s) { return "➜ " + STYLES.monospace.fn(s) + " ✦"; } },
    zalgoSoft: { name: "Glitch (Soft)", fn: function (s) { return zalgo(s, 2); } },
    zalgoMed: { name: "Glitch (Medium)", fn: function (s) { return zalgo(s, 4); } },
    zalgoMax: { name: "Glitch (Intense)", fn: function (s) { return zalgo(s, 7); } }
  };

  var PRESETS = {
    "aesthetic-text-generator": ["wide", "aestheticSpace", "smallCaps", "script", "bubble", "doubleStruck", "cuteSparkle"],
    "big-text-generator": ["bigBox", "wide", "boldSans", "squared", "squaredDark", "bubbleDark"],
    "bold-text-generator": ["boldSans", "boldSerif", "boldItalic", "boldItalicSans", "gothic", "doubleStruck"],
    "bubble-text-generator": ["bubble", "bubbleDark", "squared", "squaredDark"],
    "cursed-text-tool": ["zalgoSoft", "zalgoMed", "zalgoMax", "slash", "strike"],
    "cursive-text-generator": ["script", "scriptLight", "cuteSparkle", "cuteHearts", "italicSerif"],
    "cute-font-generator": ["cuteSparkle", "cuteHearts", "bubble", "script", "smallCaps", "aestheticSpace"],
    "discord-font-generator": ["boldSans", "italicSans", "monospace", "gothic", "doubleStruck", "smallCaps", "zalgoSoft", "strike"],
    "double-struck-text": ["doubleStruck", "boldSerif", "monospace", "smallCaps"],
    "facebook-font-generator": ["boldSans", "boldSerif", "italicSerif", "boldItalic", "script", "bubble", "doubleStruck", "smallCaps"],
    "fancy-text-generator": ["script", "gothic", "doubleStruck", "boldItalic", "bubble", "squared", "wide", "smallCaps", "monospace", "cuteSparkle"],
    "fonts-for-instagram": ["script", "boldSans", "italicSans", "smallCaps", "bubble", "wide", "cuteHearts", "cuteSparkle", "monospace"],
    "gothic-text-generator": ["gothic", "gothicLight", "stylishCrown", "doubleStruck"],
    "italic-text-generator": ["italicSerif", "italicSans", "boldItalic", "boldItalicSans", "script"],
    "mirror-text-generator": ["mirror", "upsideDown"],
    "slash-text-generator": ["slash", "strike", "underline", "doubleUnderline"],
    "small-text-generator": ["smallCaps", "superscript", "subscript"],
    "stacked-text-generator": ["stacked", "zalgoSoft", "strike"],
    "strikethrough-text-generator": ["strike", "slash", "underline", "doubleUnderline"],
    "stylish-name-generator": ["stylishWings", "stylishCrown", "cuteStars", "cuteSparkle", "cuteHearts", "stylishArrow", "gothic", "boldSans"],
    "subscript-generator": ["subscript", "superscript", "smallCaps"],
    "superscript-generator": ["superscript", "subscript", "smallCaps"],
    "tiktok-font-generator": ["boldSans", "italicSans", "script", "smallCaps", "bubble", "wide", "cuteStars", "doubleStruck"],
    "twitter-fonts-generator": ["boldSans", "boldSerif", "italicSerif", "monospace", "doubleStruck", "smallCaps", "gothic", "wide"],
    "typewriter-font-generator": ["monospace", "doubleStruck", "smallCaps", "boldSerif"],
    "underline-text-generator": ["underline", "doubleUnderline", "strike", "slash"],
    "unicode-text-converter": ["boldSerif", "boldSans", "italicSerif", "boldItalic", "script", "gothic", "doubleStruck", "monospace", "bubble", "bubbleDark", "squared", "smallCaps", "wide", "strike", "underline"],
    "upside-down-text-generator": ["upsideDown", "mirror"],
    "whatsapp-font-generator": ["boldSans", "italicSans", "monospace", "strike", "script", "smallCaps", "bubble", "wide"],
    "wide-text-generator": ["wide", "aestheticSpace", "bigBox", "monospace"],
    "zalgo-text-generator": ["zalgoSoft", "zalgoMed", "zalgoMax"]
  };

  // Reverse map for Unicode to Plain Text decoder
  var REVERSE_MAP = null;
  function buildReverseMap() {
    if (REVERSE_MAP) return REVERSE_MAP;
    REVERSE_MAP = {};
    var ranges = [
      [0x1D400, 65, 26], [0x1D41A, 97, 26], [0x1D7CE, 48, 10],
      [0x1D5D4, 65, 26], [0x1D5EE, 97, 26], [0x1D7EC, 48, 10],
      [0x1D434, 65, 26], [0x1D44E, 97, 26],
      [0x1D608, 65, 26], [0x1D622, 97, 26],
      [0x1D468, 65, 26], [0x1D482, 97, 26],
      [0x1D63C, 65, 26], [0x1D656, 97, 26],
      [0x1D4D0, 65, 26], [0x1D4EA, 97, 26],
      [0x1D49C, 65, 26], [0x1D4B6, 97, 26],
      [0x1D56C, 65, 26], [0x1D586, 97, 26],
      [0x1D504, 65, 26], [0x1D51E, 97, 26],
      [0x1D538, 65, 26], [0x1D552, 97, 26], [0x1D7D8, 48, 10],
      [0x1D670, 65, 26], [0x1D68A, 97, 26], [0x1D7F6, 48, 10],
      [0x24B6, 65, 26], [0x24D0, 97, 26],
      [0x1F130, 65, 26], [0x1F150, 65, 26], [0x1F170, 65, 26],
      [0xFF21, 65, 26], [0xFF41, 97, 26], [0xFF10, 48, 10]
    ];
    ranges.forEach(function (r) {
      for (var i = 0; i < r[2]; i++) {
        REVERSE_MAP[String.fromCodePoint(r[0] + i)] = String.fromCharCode(r[1] + i);
      }
    });
    Object.keys(SMALL_CAPS).forEach(function (k) { REVERSE_MAP[SMALL_CAPS[k]] = k; });
    Object.keys(SUPER).forEach(function (k) { REVERSE_MAP[SUPER[k]] = k; });
    Object.keys(SUB).forEach(function (k) { REVERSE_MAP[SUB[k]] = k; });
    return REVERSE_MAP;
  }

  function decodeUnicode(str) {
    var map = buildReverseMap();
    // Remove combining diacritics (strikethrough, underline, slash, zalgo marks)
    var stripped = str.replace(/[\u0300-\u036f]/g, "");
    var out = "";
    Array.from(stripped).forEach(function (ch) {
      out += map[ch] || ch;
    });
    return out;
  }

  function initTool(id) {
    if (id === "unicode-to-text-converter") {
      var inp = $("u2t-in"), out = $("u2t-out");
      function run() { out.value = decodeUnicode(inp.value); }
      inp.addEventListener("input", run);
      $("u2t-copy").addEventListener("click", function () { TF.copy(out.value); });
      run();
      return;
    }

    var keys = PRESETS[id] || PRESETS["unicode-text-converter"];
    var fInp = $("fs-input");
    var fList = $("fs-output");
    var zRange = $("fs-intensity");

    function render() {
      var val = fInp.value || "Toolsper.com";
      var zLvl = zRange ? parseInt(zRange.value, 10) : 3;
      fList.innerHTML = keys.map(function (k, idx) {
        var st = STYLES[k];
        var res = (k === "zalgoMed" && zRange) ? zalgo(val, zLvl) : st.fn(val);
        return '<div class="output-item"><div class="output-item-body"><span class="output-item-name">' +
          st.name + '</span><span class="output-item-text" id="fs-res-' + idx + '">' +
          TF.escapeHtml(res) + '</span></div><button type="button" class="btn" data-fs-copy="' + idx + '">Copy</button></div>';
      }).join("");
      fList.querySelectorAll("[data-fs-copy]").forEach(function (b) {
        b.addEventListener("click", function () {
          var el = $("fs-res-" + b.getAttribute("data-fs-copy"));
          if (el) TF.copy(el.textContent);
        });
      });
    }

    fInp.addEventListener("input", render);
    if (zRange) {
      zRange.addEventListener("input", function () {
        var lv = $("fs-int-val");
        if (lv) lv.textContent = zRange.value;
        render();
      });
    }
    var regen = $("fs-regen");
    if (regen) regen.addEventListener("click", render);
    render();
  }
})();
