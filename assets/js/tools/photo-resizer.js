(function () {
  var fileInp = document.getElementById("pr-file");
  var drop = document.getElementById("pr-drop");
  var wEl = document.getElementById("pr-w");
  var hEl = document.getElementById("pr-h");
  var kbEl = document.getElementById("pr-kb");
  var fmtEl = document.getElementById("pr-fmt");
  var bgEl = document.getElementById("pr-bg");
  var prevWrap = document.getElementById("pr-preview-wrap");
  var prevImg = document.getElementById("pr-preview");
  var info = document.getElementById("pr-info");
  var dlBtn = document.getElementById("pr-download");
  var srcImg = null;
  var outBlob = null;

  function loadFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      TF.toast("Please choose a valid image file.");
      return;
    }
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        srcImg = img;
        process();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function process() {
    if (!srcImg) return;
    var w = Math.max(16, Math.min(4000, parseInt(wEl.value, 10) || 300));
    var h = Math.max(16, Math.min(4000, parseInt(hEl.value, 10) || 300));
    var maxKb = parseInt(kbEl.value, 10) || 0;
    var mime = fmtEl.value;

    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = bgEl.value || "#ffffff";
    ctx.fillRect(0, 0, w, h);

    // Cover-crop center fit
    var srcRatio = srcImg.width / srcImg.height;
    var dstRatio = w / h;
    var sx = 0, sy = 0, sw = srcImg.width, sh = srcImg.height;
    if (srcRatio > dstRatio) {
      sw = srcImg.height * dstRatio;
      sx = (srcImg.width - sw) / 2;
    } else {
      sh = srcImg.width / dstRatio;
      sy = (srcImg.height - sh) / 2;
    }
    ctx.drawImage(srcImg, sx, sy, sw, sh, 0, 0, w, h);

    function finish(blob, q) {
      outBlob = blob;
      var kb = (blob.size / 1024).toFixed(1);
      prevImg.src = URL.createObjectURL(blob);
      prevWrap.style.display = "block";
      dlBtn.disabled = false;
      info.className = "status-msg show " + (maxKb && blob.size / 1024 > maxKb ? "warn" : "ok");
      info.textContent = "Ready: " + w + "×" + h + " px | Size: " + kb + " KB" +
        (mime !== "image/png" ? " | Quality: " + Math.round(q * 100) + "%" : "") +
        (maxKb && blob.size / 1024 > maxKb ? " (slightly above target; try lower dimensions or JPEG)" : "");
    }

    if (mime === "image/png" || !maxKb) {
      canvas.toBlob(function (b) { finish(b, 0.92); }, mime, 0.92);
      return;
    }

    // Binary search quality to hit target KB
    var q = 0.92;
    function step() {
      canvas.toBlob(function (b) {
        if (b.size / 1024 <= maxKb || q <= 0.12) {
          finish(b, q);
        } else {
          q -= 0.08;
          step();
        }
      }, mime, q);
    }
    step();
  }

  document.querySelectorAll("[data-preset-size]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = btn.getAttribute("data-preset-size").split(",");
      wEl.value = p[0];
      hEl.value = p[1];
      kbEl.value = p[2];
      fmtEl.value = "image/jpeg";
      process();
    });
  });

  drop.addEventListener("click", function () { fileInp.click(); });
  drop.addEventListener("dragover", function (e) { e.preventDefault(); drop.classList.add("drag"); });
  drop.addEventListener("dragleave", function () { drop.classList.remove("drag"); });
  drop.addEventListener("drop", function (e) {
    e.preventDefault(); drop.classList.remove("drag");
    if (e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]);
  });
  fileInp.addEventListener("change", function () { if (fileInp.files[0]) loadFile(fileInp.files[0]); });
  [wEl, hEl, kbEl, fmtEl, bgEl].forEach(function (el) { el.addEventListener("change", process); });
  document.getElementById("pr-apply").addEventListener("click", process);
  dlBtn.addEventListener("click", function () {
    if (!outBlob) return;
    var ext = fmtEl.value === "image/png" ? "png" : fmtEl.value === "image/webp" ? "webp" : "jpg";
    var url = URL.createObjectURL(outBlob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "resized-" + wEl.value + "x" + hEl.value + "." + ext;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    TF.toast("Image downloaded!");
  });
})();
