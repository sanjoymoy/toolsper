(function () {
  var inp = document.getElementById("bu-input");
  var out = document.getElementById("bu-output");
  var status = document.getElementById("bu-status");

  // Core Bijoy (ANSI) <-> Unicode mapping table
  var uniToBijoyMap = [
    ["ক্ষ", "¶"], ["জ্ঞ", "Á"], ["ঞ্জ", "Ä"], ["ঞ্চ", "Â"], ["ন্ত", "š—"], ["স্থ", "¯’"],
    ["ন্দ", "›`"], ["ম্ব", "¤^"], ["ম্প", "¤ú"], ["স্ত", "¯—"], ["ক্ত", "³"], ["ক্র", "µ"],
    ["ত্র", "Î"], ["ত্ত", "Ë"], ["দ্ধ", "×"], ["দ্ধ", "×"], ["ন্ট", "›U"], ["ন্ড", "Û"],
    ["ঙ্গ", "½"], ["ঙ্ক", "¼"], ["ষ্ট", "ó"], ["ষ্ঠ", "ô"], ["ষ্ণ", "ò"], ["হ্ম", "þ"],
    ["অ", "A"], ["আ", "Av"], ["ই", "B"], ["ঈ", "C"], ["উ", "D"], ["ঊ", "E"],
    ["ঋ", "F"], ["এ", "G"], ["ঐ", "H"], ["ও", "I"], ["ঔ", "J"],
    ["ক", "K"], ["খ", "L"], ["গ", "M"], ["ঘ", "N"], ["ঙ", "O"],
    ["চ", "P"], ["ছ", "Q"], ["জ", "R"], ["ঝ", "S"], ["ঞ", "T"],
    ["ট", "U"], ["ঠ", "V"], ["ড", "W"], ["ঢ", "X"], ["ণ", "Y"],
    ["ত", "Z"], ["থ", "_"], ["দ", "`"], ["ধ", "a"], ["ন", "b"],
    ["প", "c"], ["ফ", "d"], ["ব", "e"], ["ভ", "f"], ["ম", "g"],
    ["য", "h"], ["র", "i"], ["ল", "j"], ["শ", "k"], ["ষ", "l"],
    ["স", "m"], ["হ", "n"], ["ড়", "o"], ["ঢ়", "p"], ["য়", "q"],
    ["ৎ", "r"], ["ং", "s"], ["ঃ", "t"], ["ঁ", "u"],
    ["া", "v"], ["ি", "w"], ["ী", "x"], ["ু", "y"], ["ূ", "~"],
    ["ৃ", "„"], ["ে", "‡"], ["ৈ", "‰"], ["ো", "‡v"], ["ৌ", "‡Š"],
    ["্", "&"], ["।", "|"],
    ["০", "0"], ["১", "1"], ["২", "2"], ["৩", "3"], ["৪", "4"],
    ["৫", "5"], ["৬", "6"], ["৭", "7"], ["৮", "8"], ["৯", "9"]
  ];

  function toBijoy(str) {
    // Reorder pre-base vowel signs (ি, ে, ৈ) before consonant for Bijoy ANSI
    var s = str
      .replace(/([\u0995-\u09B9\u09DC-\u09DF](\u09CD[\u0995-\u09B9\u09DC-\u09DF])*)\u09CB/g, "‡$1v")
      .replace(/([\u0995-\u09B9\u09DC-\u09DF](\u09CD[\u0995-\u09B9\u09DC-\u09DF])*)\u09CC/g, "‡$1Š")
      .replace(/([\u0995-\u09B9\u09DC-\u09DF](\u09CD[\u0995-\u09B9\u09DC-\u09DF])*)\u09BF/g, "w$1")
      .replace(/([\u0995-\u09B9\u09DC-\u09DF](\u09CD[\u0995-\u09B9\u09DC-\u09DF])*)\u09C7/g, "‡$1")
      .replace(/([\u0995-\u09B9\u09DC-\u09DF](\u09CD[\u0995-\u09B9\u09DC-\u09DF])*)\u09C8/g, "‰$1")
      .replace(/\u09CD\u09AF/g, "¨")
      .replace(/\u09CD\u09B0/g, "«")
      .replace(/\u09B0\u09CD/g, "©");

    uniToBijoyMap.forEach(function (pair) {
      s = s.split(pair[0]).join(pair[1]);
    });
    return s;
  }

  function toUnicode(str) {
    var s = str;
    var bijoyToUni = uniToBijoyMap.slice().sort(function (a, b) { return b[1].length - a[1].length; });
    bijoyToUni.forEach(function (pair) {
      s = s.split(pair[1]).join(pair[0]);
    });
    // Basic reordering back to Unicode logical order
    s = s
      .replace(/w([\u0995-\u09B9\u09DC-\u09DF])/g, "$1ি")
      .replace(/‡([\u0995-\u09B9\u09DC-\u09DF])v/g, "$1ো")
      .replace(/‡([\u0995-\u09B9\u09DC-\u09DF])Š/g, "$1ৌ")
      .replace(/‡([\u0995-\u09B9\u09DC-\u09DF])/g, "$1ে")
      .replace(/‰([\u0995-\u09B9\u09DC-\u09DF])/g, "$1ৈ")
      .replace(/¨/g, "্য")
      .replace(/«/g, "্র")
      .replace(/©/g, "র্");
    return s;
  }

  function show(msg) {
    status.className = "status-msg show ok";
    status.textContent = msg;
  }

  document.getElementById("bu-to-uni").addEventListener("click", function () {
    out.value = toUnicode(inp.value);
    show("Converted Bijoy (ANSI) → Unicode.");
  });
  document.getElementById("bu-to-bijoy").addEventListener("click", function () {
    out.value = toBijoy(inp.value);
    show("Converted Unicode → Bijoy (ANSI).");
  });
  document.getElementById("bu-sample").addEventListener("click", function () {
    inp.value = "বাংলাদেশ আমাদের প্রিয় মাতৃভূমি। ২০২৬ সালের সরকারি চাকরি প্রস্তুতি।";
    out.value = toBijoy(inp.value);
    show("Loaded sample Unicode text and converted to Bijoy.");
  });
  document.getElementById("bu-copy").addEventListener("click", function () { TF.copy(out.value); });
  document.getElementById("bu-clear").addEventListener("click", function () {
    inp.value = ""; out.value = ""; status.className = "status-msg"; inp.focus();
  });
})();
