// Build the Prompts & tips page: node src/build-prompts-and-tips.js
// Writes prompts-and-tips/index.html (quick prompts, every prompt pack and every AI tip, newest first)
// and prompts-and-tips/quick-prompts.md. The page is linked from the top bar of every page.
// Quick prompts live in src/prompts-and-tips/quick-prompts.js; packs and tips are read from
// src/prompt-packs/ and src/ai-tips/, so new packs and tips appear here when this script is re-run.
const fs = require("fs"), path = require("path");
const shell = require("./shell.js");
const { topbar, WA_URL, waIcon } = require("./topbar.js");
const root = path.join(__dirname, "..");
const hub = fs.readFileSync(path.join(__dirname, "hub.html"), "utf8");
const hubStyle = hub.match(/<style>([\s\S]*?)<\/style>/)[1];
const fonts = hub.match(/<link rel="preconnect"[^>]*>\s*<link rel="stylesheet"[^>]*>/)[0];

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const marked = s => esc(s).replace(/\[([^\]]+)\]/g, '<mark class="ph">[$1]</mark>');
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const nice = d => { const [y, m, day] = d.split("-").map(Number); return `${MONTHS[m - 1]} ${day}, ${y}`; };
const newestFirst = (a, b) => (b.added || "").localeCompare(a.added || "");
const load = dir => fs.readdirSync(path.join(__dirname, dir)).filter(f => f.endsWith(".js")).sort()
  .map(f => require(path.join(__dirname, dir, f)));

const quick = require("./prompts-and-tips/quick-prompts.js").slice().sort(newestFirst);
const packs = load("prompt-packs").sort(newestFirst);
const tips = load("ai-tips").sort(newestFirst);
const newest = [...quick, ...packs, ...tips].map(x => x.added).filter(Boolean).sort().pop();

const extraStyle = `
.crumbs{padding-top:22px;font-size:13.5px}
.crumbs a{text-decoration:none;font-weight:600}
.pt-hero{padding-block:18px 18px;display:flex;flex-direction:column;gap:12px;max-width:760px}
.pt-hero h1{font-size:clamp(28px,4.6vw,42px);letter-spacing:-.02em}
.pt-hero p{font-size:17px;color:var(--muted)}
.jump{list-style:none;margin:0 0 30px;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.jump a{display:inline-flex;gap:6px;align-items:center;font-size:13px;text-decoration:none;color:var(--ink);border:1px solid var(--line);background:var(--surface);border-radius:99px;padding:4px 11px}
.jump a b{font:600 11.5px var(--f-mono);color:var(--accent)}
.pt-sec{scroll-margin-top:80px;margin-bottom:34px}
.pt-sec .packs-head{flex-direction:row;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 20px}
.pt-sec .packs-head > div{display:flex;flex-direction:column;gap:6px;max-width:720px}
.btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font:600 14px var(--f-body);border-radius:9px;padding:9px 14px;cursor:pointer}
.btn:hover{filter:brightness(1.06)}
.prompts{display:flex;flex-direction:column;gap:16px;margin:0;padding:0;list-style:none}
.pcard{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:20px 22px;display:flex;flex-direction:column;gap:12px;scroll-margin-top:80px}
.pcard .head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pcard h3{font-size:clamp(19px,2.6vw,22px);flex-basis:100%}
.pcard .new{font:600 11px var(--f-body);letter-spacing:.06em;text-transform:uppercase;color:var(--ok);background:var(--ok-soft);border-radius:99px;padding:3px 9px}
.pcard .when{color:var(--muted);font-size:14.5px}
.pcard .when b,.pcard .tipnote b{color:var(--ink);font-weight:600}
.pcard .tipnote{font-size:14px;color:var(--muted);border-left:3px solid var(--signal);padding-left:12px}
.ptext{background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:14px 16px;font:14px/1.7 var(--f-mono);white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
mark.ph{background:var(--signal-soft);color:var(--signal);border-radius:4px;padding:0 3px;font-weight:600}
.pcard .foot{display:flex;justify-content:flex-end}
.copy{font-size:13px;padding:7px 12px}
.copy[data-done]{color:var(--ok);border-color:var(--ok)}
.note{font-size:13.5px;color:var(--muted);margin-bottom:48px}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 16px;border-radius:9px;font-size:14px;z-index:40}
@media print{.top,.copy,.jump,footer,.crumbs,.toast{display:none!important}.pcard,.card{break-inside:avoid}}
`;

const isNew = x => x.added && x.added === newest;

function quickCard(x) {
  return `<li class="pcard" id="${esc(x.slug)}">
        <div class="head"><span class="num">${esc(x.tag)}</span>${isNew(x) ? '<span class="new">New</span>' : ""}<span class="eyebrow">Added ${nice(x.added)}</span><h3>${esc(x.title)}</h3></div>
        <p class="when"><b>When to use it:</b> ${esc(x.when)}</p>
        <pre class="ptext" id="t-${esc(x.slug)}">${marked(x.text)}</pre>
        ${x.note ? `<p class="tipnote"><b>Good to know:</b> ${esc(x.note)}</p>` : ""}
        <div class="foot"><button class="btn copy" type="button" data-copy="t-${esc(x.slug)}">Copy prompt ⧉</button></div>
      </li>`;
}

function packCard(p) {
  const c = p.card || {};
  return `<article class="card">
        <div class="step"><span class="num">${p.prompts.length} prompts</span><span class="eyebrow">${esc(c.eyebrow || "Prompt pack")}</span></div>
        <h3>${esc(c.title || p.title)}</h3>
        <p class="more">${esc(c.blurb || p.description)}</p>
        <ul class="facts">${(c.facts || []).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <a class="go" href="/prompt-packs/${esc(p.slug)}/">Open prompt pack <span aria-hidden="true">→</span></a>
      </article>`;
}

function tipCard(p) {
  return `<article class="card">
        <div class="step"><span class="num">${esc(p.tag)}</span><span class="eyebrow">About ${p.minutes} minutes</span></div>
        <h3>${esc(p.title)}</h3>
        <p class="more">${esc(p.description)}</p>
        <ul class="facts"><li>Checked ${esc(p.checked)}</li><li>Practice checklist</li><li>${p.quiz.length}-question self-check</li></ul>
        <a class="go" href="/ai-tips/${esc(p.slug)}/">Open tip <span aria-hidden="true">→</span></a>
      </article>`;
}

function page() {
  return `<title>Prompts &amp; tips · AAA Academy</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Copy-ready AI prompts, step-by-step prompt packs and checked AI tips from AAA Academy, in one place.">
<meta property="og:title" content="Prompts &amp; tips · AAA Academy">
<meta property="og:description" content="Copy-ready AI prompts, step-by-step prompt packs and checked AI tips from AAA Academy, in one place.">
${fonts}
<style>${hubStyle}${extraStyle}</style>

${topbar("Prompts & tips", "../", true)}

<main class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../">← AAA Academy home</a></nav>
  <section class="pt-hero">
    <span class="eyebrow">Prompts &amp; tips</span>
    <h1>Prompts and tips you can use today</h1>
    <p>Everything outside the courses, in one place: quick prompts for everyday tasks, step-by-step prompt packs for bigger projects, and AI tips checked against the tool makers' own pages. Newest first.</p>
  </section>

  <ul class="jump" aria-label="On this page">
    <li><a href="#quick-prompts"><b>${quick.length}</b>Quick prompts</a></li>
    <li><a href="#prompt-packs"><b>${packs.length}</b>Prompt ${packs.length === 1 ? "pack" : "packs"}</a></li>
    <li><a href="#ai-tips"><b>${tips.length}</b>AI ${tips.length === 1 ? "tip" : "tips"}</a></li>
  </ul>

  <section class="pt-sec" id="quick-prompts" aria-labelledby="quick-title">
    <div class="packs-head">
      <div>
        <span class="eyebrow">Quick prompts</span>
        <h2 id="quick-title">One prompt, one everyday task</h2>
        <p>Copy a prompt, replace each highlighted <mark class="ph">[placeholder]</mark> with your own details, and paste it into Claude, ChatGPT or any AI assistant.</p>
      </div>
      <a class="btn" href="/prompts-and-tips/quick-prompts.md" download>Download as Markdown ↓</a>
    </div>
    <ol class="prompts">
      ${quick.map(quickCard).join("\n      ")}
    </ol>
  </section>

  <section class="pt-sec" id="prompt-packs" aria-labelledby="packs-title">
    <div class="packs-head"><div>
      <span class="eyebrow">Prompt packs</span>
      <h2 id="packs-title">Step-by-step prompt sets for real projects</h2>
      <p>A series of prompts you run in order, each building on the last, with copy buttons and a Markdown download.</p>
    </div></div>
    <div class="grid packs">
      ${packs.map(packCard).join("\n      ")}
    </div>
  </section>

  <section class="pt-sec" id="ai-tips" aria-labelledby="tips-title">
    <div class="packs-head"><div>
      <span class="eyebrow">AI tips</span>
      <h2 id="tips-title">Practical AI tips, checked and ready to practise</h2>
      <p>One useful AI workflow per tip: setup checked against official pages, prompts, a practice task with a checklist, fixes and a quick self-check.</p>
    </div></div>
    <div class="grid packs">
      ${tips.map(tipCard).join("\n      ")}
    </div>
  </section>

  <p class="note">These prompts work with any capable AI assistant. Nothing is sent from this page: copy a prompt, paste it into your assistant, and review what comes back before you rely on it.</p>
</main>

<footer><div class="wrap">AAA Academy, Applied Agentic AI. <a href="../">All courses</a> · <a href="/ai-tips/">All AI tips</a> · <a href="${WA_URL}" target="_blank" rel="noopener" class="foot-wa">${waIcon}Join our WhatsApp community</a>.</div></footer>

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
})();
</script>`;
}

function markdown() {
  const lines = ["# Quick prompts from AAA Academy", "", "Copy a prompt, replace each [placeholder] with your own details, and paste it into Claude, ChatGPT or any AI assistant.", ""];
  quick.forEach(x => {
    lines.push(`## ${x.title}`, "", `**When to use it:** ${x.when}`, "", "```text", x.text, "```", "");
    if (x.note) lines.push(`**Good to know:** ${x.note}`, "");
  });
  lines.push("More prompts, prompt packs and AI tips: https://aaa-learning.vercel.app/prompts-and-tips/", "");
  return lines.join("\n");
}

const outDir = path.join(root, "prompts-and-tips");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), shell.open("en") + page() + shell.close);
fs.writeFileSync(path.join(outDir, "quick-prompts.md"), markdown());
console.log("wrote prompts-and-tips/{index.html,quick-prompts.md}");
