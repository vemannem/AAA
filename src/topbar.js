// Shared top bar for the pages built from src/hub.html styles (prompt packs, AI tips, Prompts & tips).
// The home page keeps its own copy of this markup in src/hub.html; keep the two in step.
const fs = require("fs"), path = require("path");
const hub = fs.readFileSync(path.join(__dirname, "hub.html"), "utf8");
const WA_URL = "https://chat.whatsapp.com/IA5P0yMb7c9AuLn22ND2t4";
const waIcon = hub.match(/<svg class="wa-ic" viewBox[\s\S]*?<\/svg>/)[0];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// sub: text under the brand name; home: relative path to the home page; current: true on the Prompts & tips page.
function topbar(sub, home, current) {
  return `<header class="top"><div class="wrap">
  <a href="${home}" class="mark" style="text-decoration:none" aria-label="AAA Academy home">AAA</a>
  <div style="min-width:0"><div class="brand">AAA Academy</div><div class="brand-sub">${esc(sub)}</div></div>
  <a class="nav-link" href="/prompts-and-tips/"${current ? ' aria-current="page"' : ""}><span class="nl-wide">Prompts &amp; tips</span><span class="nl-narrow">Prompts</span></a>
  <a class="comm-link" href="${WA_URL}" target="_blank" rel="noopener" aria-label="Join the AAA Academy community on WhatsApp">${waIcon}<span class="cl-wide">Join the community</span><span class="cl-narrow">Community</span></a>
  <button class="theme-btn" id="theme" type="button" aria-label="Switch light or dark theme"><span class="tb-wide">Theme</span><span class="tb-narrow" aria-hidden="true">◐</span></button>
</div></header>`;
}

module.exports = { topbar, WA_URL, waIcon };
