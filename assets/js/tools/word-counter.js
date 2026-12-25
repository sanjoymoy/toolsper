(function () {
  var ta = document.getElementById("wc-input");
  var stats = document.getElementById("wc-stats");
  var kwWrap = document.getElementById("wc-keywords");
  var STOP = { the:1,and:1,of:1,to:1,a:1,in:1,is:1,it:1,that:1,for:1,on:1,with:1,as:1,at:1,by:1,from:1,or:1,an:1,be:1,are:1,this:1,was:1,were:1,have:1,has:1,not:1,but:1,you:1,your:1,can:1,will:1,all:1 };

  function update() {
    var v = ta.value;
    var trimmed = v.trim();
    var wordsArr = trimmed ? trimmed.split(/\s+/) : [];
    var words = wordsArr.length;
    var chars = v.length;
    var charsNoSpace = v.replace(/\s/g, "").length;
    var sents = trimmed ? (trimmed.split(/[.!?]+/).filter(function (s) { return s.trim().length > 0; }).length) : 0;
    var paras = trimmed ? trimmed.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; }).length : 0;
    var readMin = words ? Math.max(1, Math.ceil(words / 225)) : 0;
    var speakMin = words ? Math.max(1, Math.ceil(words / 130)) : 0;

    stats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + words + '</span><span class="stat-lbl">Words</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + chars + '</span><span class="stat-lbl">Characters</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + charsNoSpace + '</span><span class="stat-lbl">No Spaces</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + sents + '</span><span class="stat-lbl">Sentences</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + paras + '</span><span class="stat-lbl">Paragraphs</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + readMin + 'm / ' + speakMin + 'm</span><span class="stat-lbl">Read / Speak</span></div>';

    var freq = {};
    wordsArr.forEach(function (w) {
      var clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.length > 2 && !STOP[clean]) freq[clean] = (freq[clean] || 0) + 1;
    });
    var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 8);
    if (!top.length) {
      kwWrap.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;margin:0;">Top keyword density appears here as you type.</p>';
      return;
    }
    kwWrap.innerHTML = '<div class="seo-table-wrap"><table class="seo-table"><thead><tr><th>Keyword</th><th>Count</th><th>Density</th></tr></thead><tbody>' +
      top.map(function (k) {
        var pct = ((freq[k] / words) * 100).toFixed(1);
        return '<tr><td><strong>' + TF.escapeHtml(k) + '</strong></td><td>' + freq[k] + '</td><td>' + pct + '%</td></tr>';
      }).join("") + '</tbody></table></div>';
  }

  ta.addEventListener("input", update);
  document.getElementById("wc-copy").addEventListener("click", function () { TF.copy(ta.value); });
  document.getElementById("wc-clear").addEventListener("click", function () { ta.value = ""; update(); ta.focus(); });
  update();
})();
