(function () {
  var fileInp = document.getElementById("ip-file");
  var drop = document.getElementById("ip-drop");
  var qualEl = document.getElementById("ip-qual");
  var qualVal = document.getElementById("ip-qual-val");
  var listEl = document.getElementById("ip-list");
  var buildBtn = document.getElementById("ip-build");
  var clearBtn = document.getElementById("ip-clear");
  var status = document.getElementById("ip-status");
  var images = [];

  qualEl.addEventListener("input", function () { qualVal.textContent = Math.round(qualEl.value * 100) + "%"; });

  function renderList() {
    if (!images.length) {
      listEl.innerHTML = "";
      buildBtn.disabled = true;
      return;
    }
    buildBtn.disabled = false;
    listEl.innerHTML = images.map(function (it, i) {
      return '<div class="output-item"><div class="output-item-body"><span class="output-item-name">Page ' + (i + 1) +
        '</span><span class="output-item-text" style="font-size:0.9rem;">' + TF.escapeHtml(it.name) +
        ' (' + it.w + '×' + it.h + ')</span></div><button type="button" class="btn btn-danger" data-rm="' + i + '">Remove</button></div>';
    }).join("");
    listEl.querySelectorAll("[data-rm]").forEach(function (b) {
      b.addEventListener("click", function () {
        images.splice(parseInt(b.getAttribute("data-rm"), 10), 1);
        renderList();
      });
    });
  }

  function addFiles(files) {
    Array.from(files).forEach(function (f) {
      if (!f.type.startsWith("image/")) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          images.push({ name: f.name, img: img, w: img.width, h: img.height });
          renderList();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(f);
    });
  }

  // Zero-dependency pure JS PDF generator embedding JPEG streams
  function buildPdf() {
    if (!images.length) return;
    var q = parseFloat(qualEl.value) || 0.8;
    var encoder = new TextEncoder();
    var chunks = [];
    var offsets = [0];
    var totalLen = 0;

    function pushStr(s) {
      var b = encoder.encode(s);
      chunks.push(b);
      totalLen += b.length;
    }
    function pushBytes(b) {
      chunks.push(b);
      totalLen += b.length;
    }
    function startObj(id) {
      offsets[id] = totalLen;
      pushStr(id + " 0 obj\n");
    }

    pushStr("%PDF-1.4\n");

    // Reserve IDs: 1=Catalog, 2=Pages, then per image: imgObj, contentObj, pageObj
    var pageIds = [];
    var nextId = 3;
    var jpegs = images.map(function (item) {
      var maxW = 1240;
      var scale = item.w > maxW ? maxW / item.w : 1;
      var cw = Math.round(item.w * scale);
      var ch = Math.round(item.h * scale);
      var canvas = document.createElement("canvas");
      canvas.width = cw; canvas.height = ch;
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(item.img, 0, 0, cw, ch);
      var dataUrl = canvas.toDataURL("image/jpeg", q);
      var bin = atob(dataUrl.split(",")[1]);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return { bytes: bytes, w: cw, h: ch };
    });

    jpegs.forEach(function () {
      pageIds.push(nextId + 2);
      nextId += 3;
    });

    startObj(1);
    pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    startObj(2);
    pushStr("<< /Type /Pages /Kids [" + pageIds.map(function (id) { return id + " 0 R"; }).join(" ") + "] /Count " + pageIds.length + " >>\nendobj\n");

    var curId = 3;
    jpegs.forEach(function (jp) {
      var imgId = curId, contId = curId + 1, pageId = curId + 2;
      curId += 3;

      // Fit image onto A4 (595 x 842 pt) with 24pt margin
      var pw = 595, ph = 842, margin = 24;
      var aw = pw - margin * 2, ah = ph - margin * 2;
      var r = Math.min(aw / jp.w, ah / jp.h);
      var dw = (jp.w * r).toFixed(2), dh = (jp.h * r).toFixed(2);
      var dx = ((pw - dw) / 2).toFixed(2), dy = ((ph - dh) / 2).toFixed(2);

      startObj(imgId);
      pushStr("<< /Type /XObject /Subtype /Image /Width " + jp.w + " /Height " + jp.h +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jp.bytes.length + " >>\nstream\n");
      pushBytes(jp.bytes);
      pushStr("\nendstream\nendobj\n");

      var stream = "q " + dw + " 0 0 " + dh + " " + dx + " " + dy + " cm /Im0 Do Q\n";
      startObj(contId);
      pushStr("<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream\nendobj\n");

      startObj(pageId);
      pushStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw + " " + ph + "] /Resources << /XObject << /Im0 " + imgId + " 0 R >> >> /Contents " + contId + " 0 R >>\nendobj\n");
    });

    var xrefPos = totalLen;
    var count = offsets.length;
    pushStr("xref\n0 " + count + "\n0000000000 65535 f \n");
    for (var i = 1; i < count; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size " + count + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");

    var blob = new Blob(chunks, { type: "application/pdf" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "images-merged.pdf";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);

    status.className = "status-msg show ok";
    status.textContent = "PDF created with " + images.length + " page(s) — Size: " + (blob.size / 1024).toFixed(1) + " KB.";
  }

  drop.addEventListener("click", function () { fileInp.click(); });
  drop.addEventListener("dragover", function (e) { e.preventDefault(); drop.classList.add("drag"); });
  drop.addEventListener("dragleave", function () { drop.classList.remove("drag"); });
  drop.addEventListener("drop", function (e) { e.preventDefault(); drop.classList.remove("drag"); addFiles(e.dataTransfer.files); });
  fileInp.addEventListener("change", function () { addFiles(fileInp.files); });
  buildBtn.addEventListener("click", buildPdf);
  clearBtn.addEventListener("click", function () { images = []; renderList(); status.className = "status-msg"; });
})();
