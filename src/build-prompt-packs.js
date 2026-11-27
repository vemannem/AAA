// Build every prompt pack page: node src/build-prompt-packs.js
// Each src/prompt-packs/<slug>.js becomes prompt-packs/<slug>/index.html plus prompt-packs/<slug>/<slug>.md.
// Styles, header and footer are taken from src/hub.html so the pages match the home page.
const fs = require("fs"), path = require("path");
const shell = require("./shell.js");
const root = path.join(__dirname, "..");
const hub = fs.readFileSync(path.join(__dirname, "hub.html"), "utf8");
const hubStyle = hub.match(/<style>([\s\S]*?)<\/style>/)[1];
const fonts = hub.match(/<link rel="preconnect"[^>]*>\s*<link rel="stylesheet"[^>]*>/)[0];
const WA_URL = "https://chat.whatsapp.com/IA5P0yMb7c9AuLn22ND2t4";
const waIcon = hub.match(/<svg class="wa-ic" viewBox[\s\S]*?<\/svg>/)[0];

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const marked = s => esc(s).replace(/\[([^\]]+)\]/g, '<mark class="ph">[$1]</mark>');
const pad = n => String(n).padStart(2, "0");

const extraStyle = `
.crumbs{padding-top:22px;font-size:13.5px}
.crumbs a{text-decoration:none;font-weight:600}
.pack-hero{padding-block:18px 22px;display:flex;flex-direction:column;gap:12px;max-width:760px}
.pack-hero h1{font-size:clamp(28px,4.6vw,42px);letter-spacing:-.02em}
.pack-hero p{font-size:17px;color:var(--muted)}
.tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font:600 14px var(--f-body);border-radius:9px;padding:9px 14px;cursor:pointer}
.btn.primary{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.btn:hover{filter:brightness(1.06)}
.stages{list-style:none;margin:0 0 26px;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.stages a{display:inline-flex;gap:6px;align-items:center;font-size:13px;text-decoration:none;color:var(--ink);border:1px solid var(--line);background:var(--surface);border-radius:99px;padding:4px 11px}
.stages a b{font:600 11.5px var(--f-mono);color:var(--accent)}
.howto{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px;margin-bottom:30px}
.howto div{border-top:2px solid var(--line);padding-top:12px;display:flex;flex-direction:column;gap:4px}
.howto h3{font-size:15px}
.howto p{font-size:14px;color:var(--muted)}
.prompts{display:flex;flex-direction:column;gap:16px;margin:0;padding:0;list-style:none}
.pcard{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:20px 22px;display:flex;flex-direction:column;gap:12px;scroll-margin-top:80px}
.pcard .head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pcard h2{font-size:clamp(19px,2.6vw,22px)}
.pcard .when{color:var(--muted);font-size:14.5px}
.pcard .when b{color:var(--ink);font-weight:600}
.ptext{position:relative;background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:14px 16px;font:14px/1.7 var(--f-mono);white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
mark.ph{background:var(--signal-soft);color:var(--signal);border-radius:4px;padding:0 3px;font-weight:600}
.pcard .foot{display:flex;justify-content:flex-end}
.copy{font-size:13px;padding:7px 12px}
.copy[data-done]{color:var(--ok);border-color:var(--ok)}
.check{background:var(--ok-soft);border:1px solid color-mix(in srgb,var(--ok) 30%,transparent);border-radius:var(--r);padding:20px 22px;margin:28px 0 20px;display:flex;flex-direction:column;gap:10px}
.check h2{font-size:20px}
.check ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}
.note{font-size:13.5px;color:var(--muted);margin-bottom:48px}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 16px;border-radius:9px;font-size:14px;z-index:40}
@media print{.top,.tools,.copy,.stages,footer,.crumbs{display:none!important}.pcard{break-inside:avoid}}
`;

function markdown(p) {
  const lines = [`# ${p.title}`, "", p.intro, "", "## How to use these prompts", ""];
  p.howTo.forEach(([t, d]) => lines.push(`- **${t}:** ${d}`));
  lines.push("");
  p.prompts.forEach((x, i) => {
    lines.push(`## ${i + 1}. ${x.stage}`, "", `**When to use it:** ${x.when}`, "", "```text", x.text, "```", "");
  });
  lines.push("## Checkpoint: you're ready to launch when", "");
  p.checkpoint.forEach(c => lines.push(`- ${c}`));
  lines.push("", "From AAA Academy, Applied Agentic AI: https://aaa-learning.vercel.app/prompt-packs/" + p.slug, "");
  return lines.join("\n");
}

function page(p) {
  const md = `${p.slug}.md`;
  return `<title>${esc(p.short)} · AAA Academy</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${esc(p.description)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
${fonts}
<style>${hubStyle}${extraStyle}</style>

<header class="top"><div class="wrap">
  <a href="../../" class="mark" style="text-decoration:none" aria-label="AAA Academy home">AAA</a>
  <div style="min-width:0"><div class="brand">AAA Academy</div><div class="brand-sub">Prompt packs</div></div>
  <a class="comm-link" href="${WA_URL}" target="_blank" rel="noopener">${waIcon}<span class="cl-wide">Join the community</span><span class="cl-narrow">Community</span></a>
  <button class="theme-btn" id="theme" type="button" aria-label="Switch light or dark theme">Theme</button>
</div></header>

<main class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../../#prompt-packs">← All courses and prompt packs</a></nav>
  <section class="pack-hero">
    <span class="eyebrow">Prompt pack · ${p.prompts.length} prompts</span>
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.intro)}</p>
    <div class="tools">
      <button class="btn primary" type="button" id="copy-all">Copy all ${p.prompts.length} prompts</button>
      <a class="btn" href="${md}" download>Download as Markdown ↓</a>
      <button class="btn" type="button" onclick="window.print()">Print</button>
    </div>
  </section>

  <ol class="stages" aria-label="Stages">
    ${p.prompts.map((x, i) => `<li><a href="#p${i + 1}"><b>${pad(i + 1)}</b>${esc(x.stage)}</a></li>`).join("\n    ")}
  </ol>

  <section class="howto" aria-label="How to use these prompts">
    ${p.howTo.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d).replace(/\[placeholders?\]/g, m => `<mark class="ph">${m}</mark>`)}</p></div>`).join("\n    ")}
  </section>

  <ol class="prompts">
    ${p.prompts.map((x, i) => `<li class="pcard" id="p${i + 1}">
      <div class="head"><span class="num">${pad(i + 1)}</span><h2>${esc(x.stage)}</h2></div>
      <p class="when"><b>When to use it:</b> ${esc(x.when)}</p>
      <pre class="ptext" id="t${i + 1}">${marked(x.text)}</pre>
      <div class="foot"><button class="btn copy" type="button" data-copy="t${i + 1}">Copy prompt ⧉</button></div>
    </li>`).join("\n    ")}
  </ol>

  <section class="check" aria-label="Checkpoint">
    <h2>Checkpoint: you're ready to launch when</h2>
    <ul>${p.checkpoint.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
  </section>
  <p class="note">These prompts work with any capable AI assistant. Nothing is sent from this page: copy a prompt, paste it into your assistant, and review what comes back before you use it.</p>
</main>

<footer><div class="wrap">AAA Academy, Applied Agentic AI. <a href="../../">All courses</a> · <a href="${WA_URL}" target="_blank" rel="noopener" class="foot-wa">${waIcon}Join our WhatsApp community</a>.</div></footer>

<script>
(function(){
  var KEY = "aaa-academy-theme", root = document.documentElement;
  function get(){ try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v){ try { localStorage.setItem(KEY, v); } catch (e) {} }
  var t = get(); if (t === "light" || t === "dark") root.setAttribute("data-theme", t);
  document.getElementById("theme").addEventListener("click", function(){
    var cur = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark"; root.setAttribute("data-theme", next); set(next);
  });
  function toast(msg){ var d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2200); }
  function copy(text, done){
    function fallback(){ var a = document.createElement("textarea"); a.value = text; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); ok ? done() : toast("Copy unavailable. Select the text and copy it manually."); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }
  document.querySelectorAll("[data-copy]").forEach(function(b){
    b.addEventListener("click", function(){
      copy(document.getElementById(b.dataset.copy).textContent, function(){
        b.setAttribute("data-done", ""); b.textContent = "Copied ✓"; toast("Prompt copied. Fill the [placeholders], then paste it into your AI assistant.");
        setTimeout(function(){ b.removeAttribute("data-done"); b.textContent = "Copy prompt ⧉"; }, 2000);
      });
    });
  });
  document.getElementById("copy-all").addEventListener("click", function(){
    var all = Array.prototype.map.call(document.querySelectorAll(".pcard"), function(c, i){ return (i + 1) + ". " + c.querySelector("h2").textContent + "\\n\\n" + c.querySelector(".ptext").textContent; }).join("\\n\\n");
    copy(all, function(){ toast("All prompts copied."); });
  });
})();
</script>`;
}

const dir = path.join(__dirname, "prompt-packs");
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) {
  const p = require(path.join(dir, f));
  const outDir = path.join(root, "prompt-packs", p.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), shell.open("en") + page(p) + shell.close);
  fs.writeFileSync(path.join(outDir, `${p.slug}.md`), markdown(p));
  console.log("wrote", path.relative(process.cwd(), outDir) + "/{index.html," + p.slug + ".md}");
}
