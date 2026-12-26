/* ==========================================================================
   Toolsper — Core Shared JS (Theme, Mobile Menu, Toast, Copy, Download, Ads)
   Lightweight vanilla JS for 100/100 Core Web Vitals.
   ========================================================================== */

(function () {
  "use strict";

  function pushEvent(name, params) {
    try {
      window.dataLayer = window.dataLayer || [];
      var payload = { event: name, tool_path: window.location.pathname };
      if (params) {
        Object.keys(params).forEach(function (k) { payload[k] = params[k]; });
      }
      window.dataLayer.push(payload);
    } catch (e) {}
  }

  // Theme Toggle
  function applyTheme(theme, track) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("tf_theme", theme); } catch (e) {}
    if (track) pushEvent("theme_switch", { theme: theme });
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to off-white light mode" : "Switch to dark mode");
      btn.innerHTML = theme === "dark"
        ? '<span aria-hidden="true">&#9728;</span><span class="theme-label">Light</span>'
        : '<span aria-hidden="true">&#9790;</span><span class="theme-label">Dark</span>';
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current);

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next, true);
      });
    }

    // Mobile Nav Toggle
    var menuBtn = document.getElementById("menu-toggle");
    var nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    // Multi-Dropdown Mega Menus (Text Tools Online, Code & Data Tools, etc.)
    var dropButtons = document.querySelectorAll(".nav-drop-btn[aria-controls]");
    function closeAllDrops(exceptId) {
      dropButtons.forEach(function (btn) {
        var menuId = btn.getAttribute("aria-controls");
        if (menuId === exceptId) return;
        var menu = document.getElementById(menuId);
        if (menu) menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    }
    dropButtons.forEach(function (btn) {
      var menuId = btn.getAttribute("aria-controls");
      var menu = document.getElementById(menuId);
      if (!menu) return;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var willOpen = !menu.classList.contains("open");
        closeAllDrops(menuId);
        menu.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });
    if (dropButtons.length) {
      document.addEventListener("click", function (e) {
        if (!e.target.closest(".nav-dropdown")) closeAllDrops("");
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeAllDrops("");
      });
    }

    // Mount Configured Ad Slots (zero CLS impact when disabled)
    var cfg = window.TOOLSPER_ADS;
    if (cfg && cfg.enabled) {
      if (cfg.headScript && cfg.headScript.src) {
        var s = document.createElement("script");
        s.async = true;
        s.src = cfg.headScript.src;
        if (cfg.headScript.crossOrigin) s.crossOrigin = cfg.headScript.crossOrigin;
        document.head.appendChild(s);
      }
      document.querySelectorAll("[data-ad-slot]").forEach(function (el) {
        var key = el.getAttribute("data-ad-slot");
        var markup = cfg.slots && cfg.slots[key];
        if (markup && markup.trim()) {
          el.classList.add("ad-active");
          var lbl = document.createElement("span");
          lbl.className = "ad-label";
          lbl.textContent = cfg.label || "Advertisement";
          var inner = document.createElement("div");
          inner.innerHTML = markup;
          el.appendChild(lbl);
          el.appendChild(inner);
          if (cfg.provider === "adsense") {
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
          }
        }
      });
    }

    // Home Page Live Search across Featured Showcase Cards & Link Directory (supports ?q= for SearchAction)
    var searchInput = document.getElementById("tool-search");
    if (searchInput) {
      function runHomeSearch() {
        var q = searchInput.value.trim().toLowerCase();
        var shown = 0;
        document.querySelectorAll(".showcase-card").forEach(function (card) {
          var match = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
          card.style.display = match ? "" : "none";
          if (match) shown++;
        });
        document.querySelectorAll(".dir-group").forEach(function (grp) {
          var gShown = 0;
          grp.querySelectorAll("a").forEach(function (a) {
            var match = !q || a.textContent.toLowerCase().indexOf(q) !== -1;
            a.style.display = match ? "" : "none";
            if (match) { gShown++; shown++; }
          });
          grp.style.display = gShown > 0 ? "" : "none";
        });
        var empty = document.getElementById("no-results");
        if (empty) empty.style.display = shown > 0 ? "none" : "block";
      }
      var searchTimer;
      searchInput.addEventListener("input", function () {
        runHomeSearch();
        clearTimeout(searchTimer);
        var term = searchInput.value.trim();
        if (term.length >= 2) {
          searchTimer = setTimeout(function () { pushEvent("tool_search", { search_term: term }); }, 750);
        }
      });
      try {
        var qp = new URLSearchParams(window.location.search).get("q");
        if (qp) { searchInput.value = qp; runHomeSearch(); }
      } catch (e) {}
    }
  });

  // Global Helper API
  var toastTimer;
  window.TF = {
    toast: function (msg) {
      var el = document.getElementById("tf-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "tf-toast";
        el.className = "toast";
        el.setAttribute("role", "status");
        el.setAttribute("aria-live", "polite");
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
    },
    copy: function (text, label) {
      if (!text) {
        window.TF.toast("Nothing to copy");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          pushEvent("tool_copy");
          window.TF.toast(label || "Copied to clipboard!");
        }).catch(function () {
          fallbackCopy(text, label);
        });
      } else {
        fallbackCopy(text, label);
      }
    },
    downloadText: function (filename, content, mime) {
      pushEvent("tool_download", { file_name: filename });
      var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      window.TF.toast("Downloaded " + filename);
    },
    escapeHtml: function (str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },
    sanitizeHtml: function (dirty) {
      var doc = new DOMParser().parseFromString(String(dirty || ""), "text/html");
      var blocked = doc.querySelectorAll("script,iframe,object,embed,applet,link,meta,base,form");
      blocked.forEach(function (el) { el.remove(); });
      doc.querySelectorAll("*").forEach(function (el) {
        Array.from(el.attributes).forEach(function (attr) {
          var name = attr.name.toLowerCase();
          var val = (attr.value || "").trim().toLowerCase();
          if (name.indexOf("on") === 0 || ((name === "href" || name === "src" || name === "xlink:href") && (val.indexOf("javascript:") === 0 || val.indexOf("vbscript:") === 0 || val.indexOf("data:text/html") === 0))) {
            el.removeAttribute(attr.name);
          }
        });
      });
      return doc.body ? doc.body.innerHTML : "";
    }
  };

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      pushEvent("tool_copy");
      window.TF.toast(label || "Copied to clipboard!");
    } catch (e) {
      window.TF.toast("Press Ctrl+C to copy");
    }
    document.body.removeChild(ta);
  }
})();
