/* ==========================================================================
   Toolsper — Centralized Ad Monetization Configuration
   Switch `enabled: true` and paste your Google AdSense, Google AdX (MCM),
   Adsterra, MGID, or custom network script tags here — NO HTML edits needed!
   ========================================================================== */

window.TOOLSPER_ADS = {
  enabled: false, // Set to true once your ad network approves your site
  provider: "adsense", // "adsense" | "adsterra" | "mgid" | "custom"
  label: "Advertisement",

  // Optional global script URL (e.g., Google AdSense pagead script)
  headScript: {
    src: "", // Example: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
    crossOrigin: "anonymous"
  },

  // Per-slot HTML markup (reserved heights in CSS prevent CLS = 0)
  slots: {
    top: "",    // Example: '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-XXX" data-ad-slot="111" data-ad-format="auto" data-full-width-responsive="true"></ins>'
    mid: "",    // In-content rectangle / native unit
    bottom: ""  // Footer responsive banner
  }
};
