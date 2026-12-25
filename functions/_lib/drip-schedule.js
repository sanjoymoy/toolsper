// Toolsper.com — Automated Drip-Indexing Schedule
// Releases 1 tool page every 2 hours, capped at 10 new pages per 24-hour day.
// Core pages (/, /about/, /privacy-policy/, /terms/, /contact/) are always indexable.

export const SITE_URL = "https://toolsper.com";
export const LAUNCH_EPOCH_MS = 1798217549007;
export const INTERVAL_MS = 2 * 60 * 60 * 1000; // 2 hours
export const MAX_PER_DAY = 10;

export const CORE_PATHS = new Set([
  "/",
  "/about/",
  "/privacy-policy/",
  "/terms/",
  "/contact/"
]);

export const TOOL_SLUGS = [
  "case-converter",
  "letter-character-removal-tool",
  "word-counter",
  "json-formatter",
  "qr-code-generator",
  "photo-signature-resizer",
  "text-to-epub-converter",
  "ebook-reader",
  "emojis",
  "unicode-text-converter",
  "strikethrough-text-generator",
  "reverse-text-generator",
  "upside-down-text-generator",
  "bold-text-generator",
  "italic-text-generator",
  "cursive-text-generator",
  "underline-text-generator",
  "title-case-converter",
  "binary-code-translator",
  "morse-code-translator",
  "fancy-font-generator",
  "find-and-replace",
  "duplicate-line-remover",
  "lorem-ipsum-generator",
  "base64-encoder-decoder",
  "regex-tester",
  "slug-generator",
  "password-generator",
  "age-calculator",
  "bijoy-to-unicode",
  "image-to-pdf",
  "typing-speed-test",
  "salary-tax-calculator",
  "apa-citation-generator",
  "ascii-art-generator",
  "compare-two-lists",
  "copy-paste-symbols",
  "duplicate-word-finder",
  "em-dash-remover",
  "email-extractor",
  "hieroglyphics-translator",
  "image-to-text-converter",
  "invisible-text-generator",
  "nato-phonetic-translator",
  "number-sorter",
  "number-to-words-converter",
  "online-notepad",
  "sentence-counter",
  "phonetic-spelling-generator",
  "pig-latin-translator",
  "plain-text-converter",
  "remove-line-breaks",
  "remove-text-formatting",
  "remove-underscores",
  "repeat-text-generator",
  "roman-numeral-date-converter",
  "sentence-case-converter",
  "shakespeare-translator",
  "sort-words-alphabetically",
  "text-compare",
  "whitespace-remover",
  "wingdings-translator",
  "word-cloud-generator",
  "word-frequency-counter",
  "a1z26-cipher-decoder",
  "caesar-cipher-decoder",
  "camelcase-converter",
  "css-formatter",
  "csv-to-json-converter",
  "dot-case-converter",
  "graphql-formatter",
  "hex-to-text-converter",
  "html-formatter",
  "html-to-markdown-converter",
  "javascript-formatter",
  "json-stringify-text",
  "json-to-yaml-converter",
  "json-unstringifier",
  "kebab-case-converter",
  "markdown-formatter",
  "markdown-table-generator",
  "md5-hash-generator",
  "pascalcase-converter",
  "pdf-to-markdown-converter",
  "rot13-encoder-decoder",
  "scss-formatter",
  "snake-case-converter",
  "typescript-formatter",
  "url-encode-decode",
  "utf8-encoder-decoder",
  "utm-generator",
  "word-to-markdown-converter",
  "xml-formatter",
  "yaml-formatter",
  "aesthetic-text-generator",
  "big-text-generator",
  "bubble-text-generator",
  "cursed-text-tool",
  "cute-font-generator",
  "discord-font-generator",
  "double-struck-text",
  "facebook-font-generator",
  "fancy-text-generator",
  "fonts-for-instagram",
  "gothic-text-generator",
  "mirror-text-generator",
  "slash-text-generator",
  "small-text-generator",
  "stacked-text-generator",
  "stylish-name-generator",
  "subscript-generator",
  "superscript-generator",
  "tiktok-font-generator",
  "twitter-fonts-generator",
  "typewriter-font-generator",
  "unicode-to-text-converter",
  "whatsapp-font-generator",
  "wide-text-generator",
  "zalgo-text-generator",
  "epub-to-txt-converter",
  "epub-to-html-converter",
  "ebook-text-to-speech",
  "epub-metadata-viewer",
  "ebook-reading-time-calculator",
  "ebook-chapter-splitter",
  "emoji-smileys-emotion",
  "emoji-people-body",
  "emoji-animals-nature",
  "emoji-food-drink",
  "emoji-travel-places",
  "emoji-activities",
  "emoji-objects",
  "emoji-symbols",
  "emoji-flags"
];

export function getDripState(nowMs = Date.now()) {
  const elapsedMs = Math.max(0, nowMs - LAUNCH_EPOCH_MS);
  const dayMs = 24 * 60 * 60 * 1000;
  const dayIndex = Math.floor(elapsedMs / dayMs);
  const msIntoDay = elapsedMs % dayMs;
  const slotToday = Math.min(MAX_PER_DAY, Math.floor(msIntoDay / INTERVAL_MS) + 1);
  const unlockedCount = Math.min(TOOL_SLUGS.length, dayIndex * MAX_PER_DAY + slotToday);
  const unlockedSlugs = TOOL_SLUGS.slice(0, unlockedCount);

  let nextUnlockMs = null;
  if (unlockedCount < TOOL_SLUGS.length) {
    if (slotToday < MAX_PER_DAY) {
      nextUnlockMs = LAUNCH_EPOCH_MS + dayIndex * dayMs + slotToday * INTERVAL_MS;
    } else {
      nextUnlockMs = LAUNCH_EPOCH_MS + (dayIndex + 1) * dayMs;
    }
  }

  return {
    day: dayIndex + 1,
    releasedToday: slotToday,
    maxPerDay: MAX_PER_DAY,
    unlockedCount,
    totalTools: TOOL_SLUGS.length,
    remainingTools: TOOL_SLUGS.length - unlockedCount,
    nextUnlockAt: nextUnlockMs ? new Date(nextUnlockMs).toISOString() : null,
    unlockedSet: new Set(unlockedSlugs),
    unlockedSlugs
  };
}

export function normalizePath(pathname) {
  let p = pathname || "/";
  if (p.endsWith("/index.html")) p = p.slice(0, -10);
  if (!p.endsWith("/") && p.indexOf(".") === -1) p += "/";
  return p;
}
