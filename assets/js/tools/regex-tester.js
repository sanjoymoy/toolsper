(function () {
  var patEl = document.getElementById("rx-pattern");
  var flagsEl = document.getElementById("rx-flags");
  var txtEl = document.getElementById("rx-text");
  var preview = document.getElementById("rx-preview");
  var status = document.getElementById("rx-status");

  function run() {
    var pat = patEl.value;
    var text = txtEl.value;
    if (!pat) {
      preview.textContent = text;
      status.className = "status-msg";
      return;
    }
    try {
      var flags = flagsEl.value.replace(/[^gimsuy]/g, "");
      var re = new RegExp(pat, flags);
      var count = 0;
      if (flags.indexOf("g") !== -1) {
        var html = "", last = 0, m;
        while ((m = re.exec(text)) !== null) {
          count++;
          html += TF.escapeHtml(text.slice(last, m.index)) + "<mark>" + TF.escapeHtml(m[0]) + "</mark>";
          last = m.index + m[0].length;
          if (m[0].length === 0) re.lastIndex++;
          if (count > 500) break;
        }
        html += TF.escapeHtml(text.slice(last));
        preview.innerHTML = html;
      } else {
        var single = re.exec(text);
        if (single) {
          count = 1;
          preview.innerHTML = TF.escapeHtml(text.slice(0, single.index)) + "<mark>" + TF.escapeHtml(single[0]) + "</mark>" + TF.escapeHtml(text.slice(single.index + single[0].length));
        } else {
          preview.textContent = text;
        }
      }
      status.className = "status-msg show ok";
      status.textContent = count + (count === 1 ? " match found." : " matches found.");
    } catch (e) {
      preview.textContent = text;
      status.className = "status-msg show err";
      status.textContent = "Regex error: " + e.message;
    }
  }

  document.querySelectorAll("[data-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      patEl.value = btn.getAttribute("data-preset");
      flagsEl.value = "g";
      run();
    });
  });

  [patEl, flagsEl, txtEl].forEach(function (el) { el.addEventListener("input", run); });
  run();
})();
