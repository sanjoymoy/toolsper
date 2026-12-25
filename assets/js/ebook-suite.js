/* ==========================================================================
   Toolsper — Ebook Tools Suite Engine (100% Client-Side, Lazy-Loaded ZIP)
   Only initializes the active tool on the current page.
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("[data-ebook-tool]");
    if (!root) return;
    var id = root.getAttribute("data-ebook-tool");
    if (TOOLS[id]) TOOLS[id]();
  });

  function $(id) { return document.getElementById(id); }

  function loadJSZip(cb, onErr) {
    if (window.JSZip) { cb(window.JSZip); return; }
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";
    s.onload = function () { cb(window.JSZip); };
    s.onerror = function () { if (onErr) onErr("Could not load EPUB engine. Check your internet connection."); };
    document.head.appendChild(s);
  }

  function parseXml(str) {
    return new DOMParser().parseFromString(str, "application/xml");
  }

  function resolvePath(baseDir, href) {
    var parts = (baseDir ? baseDir + "/" + href : href).split("/");
    var out = [];
    parts.forEach(function (p) {
      if (!p || p === ".") return;
      if (p === "..") out.pop();
      else out.push(p);
    });
    return out.join("/");
  }

  function readEpub(file, onOk, onErr) {
    loadJSZip(function (JSZip) {
      file.arrayBuffer().then(function (buf) {
        return JSZip.loadAsync(buf);
      }).then(function (zip) {
        var containerEntry = zip.file("META-INF/container.xml");
        if (!containerEntry) throw new Error("Not a valid EPUB (missing container.xml).");
        return containerEntry.async("string").then(function (containerXml) {
          var cDoc = parseXml(containerXml);
          var rootfile = cDoc.querySelector("rootfile");
          if (!rootfile) throw new Error("Missing OPF rootfile.");
          var opfPath = rootfile.getAttribute("full-path");
          var baseDir = opfPath.indexOf("/") !== -1 ? opfPath.slice(0, opfPath.lastIndexOf("/")) : "";
          return zip.file(opfPath).async("string").then(function (opfXml) {
            var doc = parseXml(opfXml);
            var getMeta = function (sel) {
              var el = doc.querySelector(sel);
              return el ? el.textContent.trim() : "";
            };
            var meta = {
              title: getMeta("title") || file.name,
              creator: getMeta("creator") || "Unknown Author",
              publisher: getMeta("publisher") || "—",
              language: getMeta("language") || "—",
              identifier: getMeta("identifier") || "—",
              date: getMeta("date") || "—",
              description: getMeta("description") || ""
            };
            var manifest = {};
            doc.querySelectorAll("manifest > item").forEach(function (it) {
              manifest[it.getAttribute("id")] = {
                href: it.getAttribute("href"),
                type: it.getAttribute("media-type") || "",
                props: it.getAttribute("properties") || ""
              };
            });
            var spine = [];
            doc.querySelectorAll("spine > itemref").forEach(function (ref) {
              var idref = ref.getAttribute("idref");
              if (manifest[idref]) spine.push(resolvePath(baseDir, manifest[idref].href));
            });
            var coverHref = null;
            Object.keys(manifest).forEach(function (k) {
              if (manifest[k].props.indexOf("cover-image") !== -1) coverHref = resolvePath(baseDir, manifest[k].href);
            });
            if (!coverHref) {
              var metaCover = doc.querySelector('meta[name="cover"]');
              if (metaCover && manifest[metaCover.getAttribute("content")]) {
                coverHref = resolvePath(baseDir, manifest[metaCover.getAttribute("content")].href);
              }
            }
            var chain = Promise.resolve();
            var chapters = [];
            spine.forEach(function (path, idx) {
              var entry = zip.file(decodeURIComponent(path)) || zip.file(path);
              if (!entry) return;
              chain = chain.then(function () {
                return entry.async("string").then(function (html) {
                  var parsed = new DOMParser().parseFromString(html, "text/html");
                  var bodyText = parsed.body ? (parsed.body.innerText || parsed.body.textContent || "").trim() : "";
                  var bodyHtml = parsed.body ? parsed.body.innerHTML : html;
                  var h = parsed.querySelector("h1, h2, title");
                  var title = (h && h.textContent.trim()) || ("Chapter " + (idx + 1));
                  chapters.push({ title: title, html: bodyHtml, text: bodyText });
                });
              });
            });
            var coverPromise = Promise.resolve(null);
            if (coverHref) {
              var ce = zip.file(decodeURIComponent(coverHref)) || zip.file(coverHref);
              if (ce) coverPromise = ce.async("blob").then(function (b) { return URL.createObjectURL(b); });
            }
            return Promise.all([chain, coverPromise]).then(function (res) {
              onOk({ meta: meta, chapters: chapters, coverUrl: res[1] });
            });
          });
        });
      }).catch(function (err) {
        if (onErr) onErr(err.message || "Failed to read EPUB file.");
      });
    }, onErr);
  }

  var TOOLS = {
    "ebook-reader": function () {
      var fileInp = $("er-file"), drop = $("er-drop"), sel = $("er-chap"), view = $("er-view"), sizeEl = $("er-size"), status = $("er-status"), navRow = $("er-nav");
      var chapters = [];
      function showChap(idx) {
        if (!chapters.length) return;
        idx = Math.max(0, Math.min(chapters.length - 1, idx));
        sel.value = String(idx);
        view.innerHTML = chapters[idx].html
          ? TF.sanitizeHtml(chapters[idx].html)
          : ("<pre style='white-space:pre-wrap;font-family:inherit;'>" + TF.escapeHtml(chapters[idx].text) + "</pre>");
        view.scrollTop = 0;
      }
      function setBook(title, list) {
        chapters = list;
        sel.innerHTML = list.map(function (c, i) { return '<option value="' + i + '">' + TF.escapeHtml(c.title) + '</option>'; }).join("");
        navRow.style.display = "flex";
        status.className = "status-msg show ok";
        status.textContent = "Loaded \"" + title + "\" — " + list.length + " section(s).";
        showChap(0);
      }
      drop.addEventListener("click", function () { fileInp.click(); });
      fileInp.addEventListener("change", function () {
        var f = fileInp.files[0];
        if (!f) return;
        if (/\.epub$/i.test(f.name)) {
          status.className = "status-msg show warn"; status.textContent = "Opening EPUB locally...";
          readEpub(f, function (book) { setBook(book.meta.title, book.chapters); }, function (e) {
            status.className = "status-msg show err"; status.textContent = e;
          });
        } else {
          f.text().then(function (t) {
            setBook(f.name, [{ title: f.name, html: "", text: t }]);
          });
        }
      });
      sel.addEventListener("change", function () { showChap(parseInt(sel.value, 10)); });
      $("er-prev").addEventListener("click", function () { showChap((parseInt(sel.value, 10) || 0) - 1); });
      $("er-next").addEventListener("click", function () { showChap((parseInt(sel.value, 10) || 0) + 1); });
      sizeEl.addEventListener("input", function () { view.style.fontSize = sizeEl.value + "px"; });
    },

    "text-to-epub-converter": function () {
      var btn = $("te-build"), status = $("te-status");
      btn.addEventListener("click", function () {
        var title = ($("te-title").value || "Untitled Book").trim();
        var author = ($("te-author").value || "Anonymous").trim();
        var lang = ($("te-lang").value || "en").trim();
        var raw = $("te-content").value.trim();
        if (!raw) { status.className = "status-msg show err"; status.textContent = "Please add book content first."; return; }
        status.className = "status-msg show warn"; status.textContent = "Building EPUB file locally...";

        // Split chapters on lines starting with # or "Chapter "
        var blocks = raw.split(/\n(?=#\s|##\s|Chapter\s+\d+)/i).map(function (b) { return b.trim(); }).filter(Boolean);
        var chapters = blocks.map(function (b, idx) {
          var lines = b.split(/\r?\n/);
          var heading = lines[0].replace(/^#+\s*/, "").trim() || ("Chapter " + (idx + 1));
          var body = lines.slice(1).join("\n").trim();
          if (!body) { body = b; heading = "Chapter " + (idx + 1); }
          var paras = body.split(/\n\s*\n/).map(function (p) {
            return "<p>" + TF.escapeHtml(p.replace(/\n/g, " ")) + "</p>";
          }).join("\n");
          return { file: "chap" + (idx + 1) + ".xhtml", title: heading, xhtml: '<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml"><head><title>' + TF.escapeHtml(heading) + '</title></head><body><h1>' + TF.escapeHtml(heading) + '</h1>' + paras + '</body></html>' };
        });

        loadJSZip(function (JSZip) {
          var zip = new JSZip();
          zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
          zip.file("META-INF/container.xml", '<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
          var manifest = chapters.map(function (c, i) { return '<item id="ch' + (i + 1) + '" href="' + c.file + '" media-type="application/xhtml+xml"/>'; }).join("\n");
          var spine = chapters.map(function (c, i) { return '<itemref idref="ch' + (i + 1) + '"/>'; }).join("\n");
          var navItems = chapters.map(function (c) { return '<li><a href="' + c.file + '">' + TF.escapeHtml(c.title) + '</a></li>'; }).join("\n");
          zip.file("OEBPS/nav.xhtml", '<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Table of Contents</title></head><body><nav epub:type="toc"><h1>Contents</h1><ol>' + navItems + '</ol></nav></body></html>');
          zip.file("OEBPS/content.opf", '<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">urn:uuid:toolsper-' + Date.now() + '</dc:identifier><dc:title>' + TF.escapeHtml(title) + '</dc:title><dc:creator>' + TF.escapeHtml(author) + '</dc:creator><dc:language>' + TF.escapeHtml(lang) + '</dc:language><meta property="dcterms:modified">' + new Date().toISOString().replace(/\.\d+Z$/, "Z") + '</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>' + manifest + '</manifest><spine>' + spine + '</spine></package>');
          chapters.forEach(function (c) { zip.file("OEBPS/" + c.file, c.xhtml); });
          zip.generateAsync({ type: "blob", mimeType: "application/epub+zip" }).then(function (blob) {
            var a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".epub";
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            status.className = "status-msg show ok";
            status.textContent = "Created EPUB with " + chapters.length + " chapter(s) (" + (blob.size / 1024).toFixed(1) + " KB).";
          });
        }, function (err) {
          status.className = "status-msg show err"; status.textContent = err;
        });
      });
    },

    "epub-to-txt-converter": function () {
      var fileInp = $("et-file"), out = $("et-out"), status = $("et-status");
      $("et-drop").addEventListener("click", function () { fileInp.click(); });
      fileInp.addEventListener("change", function () {
        var f = fileInp.files[0]; if (!f) return;
        status.className = "status-msg show warn"; status.textContent = "Extracting plain text from EPUB...";
        readEpub(f, function (book) {
          out.value = book.chapters.map(function (c) { return "=== " + c.title + " ===\n\n" + c.text; }).join("\n\n\n");
          status.className = "status-msg show ok"; status.textContent = "Extracted " + book.chapters.length + " chapter(s) from \"" + book.meta.title + "\".";
        }, function (e) { status.className = "status-msg show err"; status.textContent = e; });
      });
      $("et-copy").addEventListener("click", function () { TF.copy(out.value); });
      $("et-dl").addEventListener("click", function () { if (out.value) TF.downloadText("ebook-text.txt", out.value); });
    },

    "epub-to-html-converter": function () {
      var fileInp = $("eh-file"), out = $("eh-out"), status = $("eh-status");
      $("eh-drop").addEventListener("click", function () { fileInp.click(); });
      fileInp.addEventListener("change", function () {
        var f = fileInp.files[0]; if (!f) return;
        status.className = "status-msg show warn"; status.textContent = "Converting EPUB to HTML...";
        readEpub(f, function (book) {
          out.value = "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>" + TF.escapeHtml(book.meta.title) + "</title></head>\n<body>\n" +
            book.chapters.map(function (c) { return "<section>\n" + c.html + "\n</section>"; }).join("\n<hr>\n") + "\n</body>\n</html>";
          status.className = "status-msg show ok"; status.textContent = "Converted " + book.chapters.length + " chapter(s) to HTML.";
        }, function (e) { status.className = "status-msg show err"; status.textContent = e; });
      });
      $("eh-copy").addEventListener("click", function () { TF.copy(out.value); });
      $("eh-dl").addEventListener("click", function () { if (out.value) TF.downloadText("ebook.html", out.value, "text/html"); });
    },

    "ebook-text-to-speech": function () {
      var synth = window.speechSynthesis;
      var voiceSel = $("tts-voice"), rateEl = $("tts-rate"), rateVal = $("tts-rate-val"), txt = $("tts-text"), status = $("tts-status"), fileInp = $("tts-file");
      if (!synth) { status.className = "status-msg show err"; status.textContent = "Text-to-Speech is not supported in this browser."; return; }
      function loadVoices() {
        var vs = synth.getVoices();
        voiceSel.innerHTML = vs.map(function (v, i) { return '<option value="' + i + '">' + TF.escapeHtml(v.name + " (" + v.lang + ")") + '</option>'; }).join("");
      }
      loadVoices();
      if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices;
      rateEl.addEventListener("input", function () { rateVal.textContent = rateEl.value + "×"; });
      $("tts-play").addEventListener("click", function () {
        if (!txt.value.trim()) return;
        synth.cancel();
        var u = new SpeechSynthesisUtterance(txt.value);
        var vs = synth.getVoices();
        if (vs[voiceSel.value]) u.voice = vs[voiceSel.value];
        u.rate = parseFloat(rateEl.value) || 1;
        u.onstart = function () { status.className = "status-msg show ok"; status.textContent = "Reading aloud..."; };
        u.onend = function () { status.className = "status-msg show ok"; status.textContent = "Finished reading."; };
        synth.speak(u);
      });
      $("tts-pause").addEventListener("click", function () { if (synth.speaking) { if (synth.paused) synth.resume(); else synth.pause(); } });
      $("tts-stop").addEventListener("click", function () { synth.cancel(); status.className = "status-msg"; });
      fileInp.addEventListener("change", function () {
        if (!fileInp.files[0]) return;
        fileInp.files[0].text().then(function (t) { txt.value = t; });
      });
    },

    "epub-metadata-viewer": function () {
      var fileInp = $("em-file"), out = $("em-out"), coverWrap = $("em-cover"), status = $("em-status");
      $("em-drop").addEventListener("click", function () { fileInp.click(); });
      fileInp.addEventListener("change", function () {
        var f = fileInp.files[0]; if (!f) return;
        status.className = "status-msg show warn"; status.textContent = "Inspecting EPUB metadata...";
        readEpub(f, function (book) {
          var m = book.meta;
          var totalWords = book.chapters.reduce(function (acc, c) { return acc + (c.text ? c.text.split(/\s+/).length : 0); }, 0);
          out.innerHTML = '<div class="seo-table-wrap"><table class="seo-table"><tbody>' +
            '<tr><th>Title</th><td>' + TF.escapeHtml(m.title) + '</td></tr>' +
            '<tr><th>Author</th><td>' + TF.escapeHtml(m.creator) + '</td></tr>' +
            '<tr><th>Publisher</th><td>' + TF.escapeHtml(m.publisher) + '</td></tr>' +
            '<tr><th>Language</th><td>' + TF.escapeHtml(m.language) + '</td></tr>' +
            '<tr><th>Published</th><td>' + TF.escapeHtml(m.date) + '</td></tr>' +
            '<tr><th>Identifier / ISBN</th><td>' + TF.escapeHtml(m.identifier) + '</td></tr>' +
            '<tr><th>Chapters</th><td>' + book.chapters.length + '</td></tr>' +
            '<tr><th>Estimated Words</th><td>' + totalWords.toLocaleString() + '</td></tr>' +
            '</tbody></table></div>';
          if (book.coverUrl) {
            coverWrap.innerHTML = '<img src="' + book.coverUrl + '" alt="EPUB cover" style="max-height:260px;margin:0 auto;">';
            coverWrap.style.display = "block";
          } else coverWrap.style.display = "none";
          status.className = "status-msg show ok"; status.textContent = "Metadata extracted locally.";
        }, function (e) { status.className = "status-msg show err"; status.textContent = e; });
      });
    },

    "ebook-reading-time-calculator": function () {
      function calc() {
        var words = parseInt($("rt-words").value, 10) || 0;
        var wpm = Math.max(50, parseInt($("rt-wpm").value, 10) || 230);
        var wpp = Math.max(100, parseInt($("rt-wpp").value, 10) || 275);
        var mins = Math.ceil(words / wpm);
        var hrs = Math.floor(mins / 60), rem = mins % 60;
        var pages = Math.max(1, Math.ceil(words / wpp));
        var tier = words < 17500 ? "Short Story / Novelette" : words < 40000 ? "Novella" : words < 110000 ? "Standard Novel" : "Epic / Comprehensive Book";
        $("rt-stats").innerHTML =
          '<div class="stat-box"><span class="stat-val">' + (hrs ? hrs + "h " + rem + "m" : rem + "m") + '</span><span class="stat-lbl">Reading Time</span></div>' +
          '<div class="stat-box"><span class="stat-val">~' + pages + '</span><span class="stat-lbl">Est. Pages</span></div>' +
          '<div class="stat-box"><span class="stat-val">' + (Math.ceil(words / 2500)) + '</span><span class="stat-lbl">Avg Chapters</span></div>';
        $("rt-tier").className = "status-msg show ok";
        $("rt-tier").textContent = "Book length classification: " + tier + " (at " + wpm + " WPM).";
      }
      ["rt-words","rt-wpm","rt-wpp"].forEach(function (i) { $(i).addEventListener("input", calc); });
      calc();
    },

    "ebook-chapter-splitter": function () {
      function split() {
        var raw = $("ecs-in").value.trim();
        if (!raw) { $("ecs-out").innerHTML = ""; return; }
        var blocks = raw.split(/\n(?=#\s|##\s|Chapter\s+\d+)/i).map(function (b) { return b.trim(); }).filter(Boolean);
        $("ecs-out").innerHTML = blocks.map(function (b, i) {
          var first = b.split(/\r?\n/)[0].replace(/^#+\s*/, "").trim() || ("Chapter " + (i + 1));
          var wc = b.split(/\s+/).length;
          return '<div class="output-item"><div class="output-item-body"><span class="output-item-name">Part ' + (i + 1) + ' · ' + wc + ' words</span><span class="output-item-text">' + TF.escapeHtml(first) + '</span></div>' +
            '<div style="display:flex;gap:6px;"><button type="button" class="btn" data-cs-copy="' + i + '">Copy</button><button type="button" class="btn" data-cs-dl="' + i + '">.txt</button></div></div>';
        }).join("");
        $("ecs-out").querySelectorAll("[data-cs-copy]").forEach(function (btn) {
          btn.addEventListener("click", function () { TF.copy(blocks[parseInt(btn.getAttribute("data-cs-copy"), 10)]); });
        });
        $("ecs-out").querySelectorAll("[data-cs-dl]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var idx = parseInt(btn.getAttribute("data-cs-dl"), 10);
            TF.downloadText("chapter-" + (idx + 1) + ".txt", blocks[idx]);
          });
        });
      }
      $("ecs-in").addEventListener("input", split);
      $("ecs-run").addEventListener("click", split);
      split();
    }
  };
})();
