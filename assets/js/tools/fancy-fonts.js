(function () {
  var inp = document.getElementById("ff-input");
  var list = document.getElementById("ff-output");

  function mapRanges(str, upperStart, lowerStart, digitStart) {
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 65 && c <= 90 && upperStart) out += String.fromCodePoint(upperStart + (c - 65));
      else if (c >= 97 && c <= 122 && lowerStart) out += String.fromCodePoint(lowerStart + (c - 97));
      else if (c >= 48 && c <= 57 && digitStart) out += String.fromCodePoint(digitStart + (c - 48));
      else out += str[i];
    }
    return out;
  }

  var SMALL_CAPS = { a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ғ",g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",k:"ᴋ",l:"ʟ",m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",s:"s",t:"ᴛ",u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",y:"ʏ",z:"ᴢ" };
  var UPSIDE = { a:"ɐ",b:"q",c:"ɔ",d:"p",e:"ǝ",f:"ɟ",g:"ƃ",h:"ɥ",i:"ı",j:"ɾ",k:"ʞ",l:"ʃ",m:"ɯ",n:"u",o:"o",p:"d",q:"b",r:"ɹ",s:"s",t:"ʇ",u:"n",v:"ʌ",w:"ʍ",x:"x",y:"ʎ",z:"z",A:"∀",B:"ᗺ",C:"Ɔ",D:"ᗡ",E:"Ǝ",F:"Ⅎ",G:"⅁",H:"H",I:"I",J:"ſ",K:"ʞ",L:"˥",M:"W",N:"N",O:"O",P:"Ԁ",Q:"Q",R:"ᴚ",S:"S",T:"⊥",U:"∩",V:"Λ",W:"M",X:"X",Y:"⅄",Z:"Z","?":"¿","!":"¡",".":"˙",",":"'" };

  var styles = [
    { name: "Bold Serif", fn: function (s) { return mapRanges(s, 0x1D400, 0x1D41A, 0x1D7CE); } },
    { name: "Bold Sans", fn: function (s) { return mapRanges(s, 0x1D5D4, 0x1D5EE, 0x1D7EC); } },
    { name: "Italic Serif", fn: function (s) { return mapRanges(s, 0x1D434, 0x1D44E, 0); } },
    { name: "Bold Italic", fn: function (s) { return mapRanges(s, 0x1D468, 0x1D482, 0); } },
    { name: "Script / Cursive", fn: function (s) { return mapRanges(s, 0x1D4D0, 0x1D4EA, 0); } },
    { name: "Gothic / Fraktur", fn: function (s) { return mapRanges(s, 0x1D56C, 0x1D586, 0); } },
    { name: "Double-Struck", fn: function (s) { return mapRanges(s, 0x1D538, 0x1D552, 0x1D7D8); } },
    { name: "Monospace", fn: function (s) { return mapRanges(s, 0x1D670, 0x1D68A, 0x1D7F6); } },
    { name: "Circled Bubbles", fn: function (s) { return mapRanges(s, 0x24B6, 0x24D0, 0); } },
    { name: "Squared Caps", fn: function (s) { return mapRanges(s.toUpperCase(), 0x1F130, 0, 0); } },
    { name: "Small Caps", fn: function (s) { return s.toLowerCase().split("").map(function (c) { return SMALL_CAPS[c] || c; }).join(""); } },
    { name: "Strikethrough", fn: function (s) { return s.split("").map(function (c) { return c === " " ? " " : c + "\u0336"; }).join(""); } },
    { name: "Underline", fn: function (s) { return s.split("").map(function (c) { return c === " " ? " " : c + "\u0332"; }).join(""); } },
    { name: "Upside Down", fn: function (s) { return s.split("").reverse().map(function (c) { return UPSIDE[c] || c; }).join(""); } },
    { name: "Reverse Text", fn: function (s) { return s.split("").reverse().join(""); } }
  ];

  function render() {
    var val = inp.value || "Preview your stylish font";
    list.innerHTML = styles.map(function (st, idx) {
      var res = st.fn(val);
      return '<div class="output-item"><div class="output-item-body"><span class="output-item-name">' +
        st.name + '</span><span class="output-item-text" id="ff-res-' + idx + '">' +
        TF.escapeHtml(res) + '</span></div><button type="button" class="btn" data-copy-idx="' + idx + '">Copy</button></div>';
    }).join("");
    list.querySelectorAll("[data-copy-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var el = document.getElementById("ff-res-" + btn.getAttribute("data-copy-idx"));
        if (el) TF.copy(el.textContent);
      });
    });
  }

  inp.addEventListener("input", render);
  render();
})();
