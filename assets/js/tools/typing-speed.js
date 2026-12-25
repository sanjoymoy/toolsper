(function () {
  var PASSAGES = [
    "Fast websites feel effortless because every unnecessary script is removed. Clean semantic markup, responsive spacing, and local browser tools create a reliable experience for readers on phones and desktops alike.",
    "Consistent typing practice builds rhythm before raw speed. Keep your shoulders relaxed, focus on accuracy first, and let your eyes stay slightly ahead of the active word as you move through each sentence.",
    "Clear communication matters in every career. Whether you are preparing a job application, summarizing research, or formatting code for a team, concise writing saves time and eliminates confusion.",
    "Digital privacy begins with collecting less data. When text formatting, image resizing, and calculations happen directly inside your browser, personal files never need to cross an external network."
  ];

  var passageEl = document.getElementById("ts-passage");
  var inp = document.getElementById("ts-input");
  var durEl = document.getElementById("ts-dur");
  var timeEl = document.getElementById("ts-time");
  var wpmEl = document.getElementById("ts-wpm");
  var accEl = document.getElementById("ts-acc");
  var errEl = document.getElementById("ts-err");
  var target = "", timer = null, left = 60, started = false, elapsed = 0;

  function pick() {
    target = PASSAGES[Math.floor(Math.random() * PASSAGES.length)];
    renderText("");
  }

  function renderText(typed) {
    var html = "";
    for (var i = 0; i < target.length; i++) {
      var ch = TF.escapeHtml(target[i]);
      if (i < typed.length) {
        html += '<span class="' + (typed[i] === target[i] ? "char-ok" : "char-bad") + '">' + ch + '</span>';
      } else if (i === typed.length) {
        html += '<span class="char-cur">' + ch + '</span>';
      } else {
        html += ch;
      }
    }
    passageEl.innerHTML = html;
  }

  function updateMetrics() {
    var typed = inp.value;
    var errors = 0;
    for (var i = 0; i < typed.length; i++) {
      if (typed[i] !== target[i]) errors++;
    }
    var mins = Math.max(elapsed / 60, 1 / 60);
    var correctChars = Math.max(0, typed.length - errors);
    var wpm = Math.round((correctChars / 5) / mins);
    var acc = typed.length ? Math.round((correctChars / typed.length) * 100) : 100;
    wpmEl.textContent = started ? wpm : 0;
    accEl.textContent = acc + "%";
    errEl.textContent = errors;
    renderText(typed);
  }

  function finish() {
    clearInterval(timer);
    timer = null;
    inp.disabled = true;
    TF.toast("Time's up! Final speed: " + wpmEl.textContent + " WPM");
  }

  function reset() {
    clearInterval(timer);
    timer = null;
    started = false;
    elapsed = 0;
    left = parseInt(durEl.value, 10) || 60;
    timeEl.textContent = left + "s";
    wpmEl.textContent = "0";
    accEl.textContent = "100%";
    errEl.textContent = "0";
    inp.value = "";
    inp.disabled = false;
    pick();
    inp.focus();
  }

  inp.addEventListener("input", function () {
    if (!started) {
      started = true;
      left = parseInt(durEl.value, 10) || 60;
      timer = setInterval(function () {
        elapsed++;
        left--;
        timeEl.textContent = left + "s";
        updateMetrics();
        if (left <= 0) finish();
      }, 1000);
    }
    updateMetrics();
    if (inp.value.length >= target.length) {
      finish();
    }
  });

  durEl.addEventListener("change", reset);
  document.getElementById("ts-restart").addEventListener("click", reset);
  reset();
})();
