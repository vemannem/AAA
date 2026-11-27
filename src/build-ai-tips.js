// Build the AI tips pages: node src/build-ai-tips.js
// Each src/ai-tips/<slug>.js becomes ai-tips/<slug>/index.html, and ai-tips/index.html lists every tip.
// Styles, header and footer come from src/hub.html so the pages match the home page.
// To add a tip: copy a file in src/ai-tips/, edit it, run this script, then add its card to the
// AI tips section in src/hub.html and run node src/build-hub.js.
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
.crumbs{padding-top:22px;font-size:13.5px;display:flex;flex-wrap:wrap;gap:6px 14px}
.crumbs a{text-decoration:none;font-weight:600}
.tip-hero{padding-block:18px 22px;display:flex;flex-direction:column;gap:12px;max-width:760px}
.tip-hero h1{font-size:clamp(28px,4.6vw,42px);letter-spacing:-.02em}
.tip-hero p{font-size:17px;color:var(--muted)}
.toc{list-style:none;margin:0 0 30px;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.toc a{display:inline-flex;gap:6px;align-items:center;font-size:13px;text-decoration:none;color:var(--ink);border:1px solid var(--line);background:var(--surface);border-radius:99px;padding:4px 11px}
.toc a b{font:600 11.5px var(--f-mono);color:var(--accent)}
.sec{display:flex;flex-direction:column;gap:14px;margin-bottom:38px;scroll-margin-top:80px}
.sec > h2{font-size:clamp(21px,3vw,26px);letter-spacing:-.01em;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.sec > .lead{color:var(--muted);max-width:760px}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:20px 22px;display:flex;flex-direction:column;gap:10px}
.panel ul,.panel ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px}
.cols > div{border-top:2px solid var(--line);padding-top:12px;display:flex;flex-direction:column;gap:4px}
.cols h3{font-size:15px}
.cols p{font-size:14px;color:var(--muted)}
.steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.steps li{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:16px 20px;display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:start}
.steps .num{grid-row:span 2;margin-top:2px}
.steps h3{font-size:17px}
.steps p{color:var(--muted)}
.fix{background:var(--signal-soft);border:1px solid color-mix(in srgb,var(--signal) 30%,transparent);border-radius:var(--r);padding:20px 22px;display:flex;flex-direction:column;gap:12px}
.fix h2{font-size:20px;display:flex;align-items:center;gap:10px}
.fix dl{margin:0;display:grid;gap:10px}
.fix dt{font-weight:600}
.fix dd{margin:0;color:var(--ink)}
.prompts{display:flex;flex-direction:column;gap:16px;margin:0;padding:0;list-style:none}
.pcard{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:20px 22px;display:flex;flex-direction:column;gap:12px}
.pcard .head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pcard h3{font-size:clamp(18px,2.4vw,20px)}
.pcard .when{color:var(--muted);font-size:14.5px}
.pcard .when b{color:var(--ink);font-weight:600}
.ptext{background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:14px 16px;font:14px/1.7 var(--f-mono);white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
mark.ph{background:var(--signal-soft);color:var(--signal);border-radius:4px;padding:0 3px;font-weight:600}
.pcard .foot{display:flex;justify-content:flex-end}
.btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font:600 14px var(--f-body);border-radius:9px;padding:9px 14px;cursor:pointer}
.btn.primary{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.btn:hover{filter:brightness(1.06)}
.copy{font-size:13px;padding:7px 12px}
.copy[data-done]{color:var(--ok);border-color:var(--ok)}
.prog{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.bar{flex:1 1 160px;height:8px;background:var(--surface-2);border-radius:99px;overflow:hidden;border:1px solid var(--line)}
.bar i{display:block;height:100%;width:0;background:var(--ok);transition:width .25s}
.prog span{font-size:13.5px;color:var(--muted)}
.ticks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.ticks label{display:flex;gap:10px;align-items:flex-start;cursor:pointer}
.ticks input{width:18px;height:18px;margin-top:3px;accent-color:var(--ok);flex:none}
.ticks input:checked + span{color:var(--muted);text-decoration:line-through}
.stretch{background:var(--accent-soft);border-radius:10px;padding:12px 14px}
.q{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px 20px;display:flex;flex-direction:column;gap:10px}
.q h3{font-size:16px;font-family:var(--f-body);font-weight:600}
.q .opts{display:flex;flex-direction:column;gap:8px}
.q button.opt{text-align:left;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);border-radius:9px;padding:10px 12px;font:inherit;cursor:pointer}
.q button.opt:disabled{cursor:default}
.q button.opt.right{border-color:var(--ok);background:var(--ok-soft)}
.q button.opt.wrong{border-color:var(--signal);background:var(--signal-soft)}
.q .why{font-size:14px;color:var(--muted)}
.score{font-weight:600}
.checked{background:var(--ok-soft);border:1px solid color-mix(in srgb,var(--ok) 30%,transparent);border-radius:var(--r);padding:20px 22px;margin-bottom:48px;display:flex;flex-direction:column;gap:10px}
.checked h2{font-size:20px}
.checked ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}
.checked a{overflow-wrap:anywhere}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 16px;border-radius:9px;font-size:14px;z-index:40}
.tiplist{grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.tiplist .card h2{font-size:clamp(19px,2.6vw,22px)}
@media print{.top,.copy,.toc,footer,.crumbs,.toast{display:none!important}.pcard,.q,.steps li{break-inside:avoid}}
`;

function header(sub, home) {
  return `${fonts}
<style>${hubStyle}${extraStyle}</style>

<header class="top"><div class="wrap">
  <a href="${home}" class="mark" style="text-decoration:none" aria-label="AAA Academy home">AAA</a>
  <div style="min-width:0"><div class="brand">AAA Academy</div><div class="brand-sub">${esc(sub)}</div></div>
  <a class="comm-link" href="${WA_URL}" target="_blank" rel="noopener">${waIcon}<span class="cl-wide">Join the community</span><span class="cl-narrow">Community</span></a>
  <button class="theme-btn" id="theme" type="button" aria-label="Switch light or dark theme">Theme</button>
</div></header>`;
}

function footer(home) {
  return `<footer><div class="wrap">AAA Academy, Applied Agentic AI. <a href="${home}">All courses</a> · <a href="${home}ai-tips/">All AI tips</a> · <a href="${WA_URL}" target="_blank" rel="noopener" class="foot-wa">${waIcon}Join our WhatsApp community</a>.</div></footer>`;
}

const themeScript = `
  var KEY = "aaa-academy-theme", root = document.documentElement;
  function get(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
  var t = get(KEY); if (t === "light" || t === "dark") root.setAttribute("data-theme", t);
  document.getElementById("theme").addEventListener("click", function(){
    var cur = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark"; root.setAttribute("data-theme", next); set(KEY, next);
  });`;

function tipPage(p) {
  const sections = [
    ["build", "What you'll build"], ["before", "Before you start"], ["setup", "Set it up"],
    ["checked-facts", "Checked and corrected"], ["prompts", "Prompts"], ["practice", "Practice"],
    ["problems", "Problems and fixes"], ["privacy", "Privacy and limits"], ["self-check", "Self-check"]
  ];
  const n = p.practice.checklist.length;
  return `<title>${esc(p.short)} · AAA Academy AI tips</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${esc(p.description)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
${header("AI tips", "../../")}

<main class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../">← All AI tips</a><a href="../../">AAA Academy home</a></nav>
  <section class="tip-hero">
    <span class="eyebrow">AI tip · ${esc(p.tag)} · about ${p.minutes} minutes</span>
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.intro)}</p>
    <ul class="facts">${p.facts.map(f => `<li>${esc(f)}</li>`).join("")}<li>Checked ${esc(p.checked)}</li></ul>
  </section>

  <ol class="toc" aria-label="On this page">
    ${sections.map(([id, t], i) => `<li><a href="#${id}"><b>${pad(i + 1)}</b>${esc(t)}</a></li>`).join("\n    ")}
  </ol>

  <section class="sec" id="build">
    <h2><span class="num">01</span>What you'll build</h2>
    <div class="panel"><ul>${p.build.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
  </section>

  <section class="sec" id="before">
    <h2><span class="num">02</span>Before you start</h2>
    <div class="cols">${p.before.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
  </section>

  <section class="sec" id="setup">
    <h2><span class="num">03</span>Set it up in ${p.steps.length} steps</h2>
    <ol class="steps">
      ${p.steps.map(([t, d], i) => `<li><span class="num">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n      ")}
    </ol>
  </section>

  <section class="sec" id="checked-facts">
    <div class="fix">
      <h2><span class="num">04</span>Checked and corrected</h2>
      <p>Setup steps for this workflow get shared widely, and some of the common versions are wrong. Here is what CapCut's and OpenAI's own pages say.</p>
      <dl>${p.corrections.map(([c, d]) => `<div><dt>${esc(c)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="sec" id="prompts">
    <h2><span class="num">05</span>Prompts that work</h2>
    <p class="lead">A good editing prompt covers six things. Use them as a checklist before you send.</p>
    <div class="cols">${p.formula.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
    <p class="lead">Copy a prompt, replace each highlighted <mark class="ph">[placeholder]</mark>, attach your clips, then send.</p>
    <ol class="prompts">
      ${p.prompts.map((x, i) => `<li class="pcard">
        <div class="head"><span class="num">${pad(i + 1)}</span><h3>${esc(x.name)}</h3></div>
        <p class="when"><b>Use it for:</b> ${esc(x.when)}</p>
        <pre class="ptext" id="t${i + 1}">${marked(x.text)}</pre>
        <div class="foot"><button class="btn copy" type="button" data-copy="t${i + 1}">Copy prompt ⧉</button></div>
      </li>`).join("\n      ")}
    </ol>
  </section>

  <section class="sec" id="practice">
    <h2><span class="num">06</span>${esc(p.practice.title)}</h2>
    <p class="lead">${esc(p.practice.brief)}</p>
    <div class="panel"><ol>${p.practice.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>
    <div class="panel">
      <h3>Checkpoint: you're done when</h3>
      <div class="prog"><div class="bar" aria-hidden="true"><i id="bar"></i></div><span id="prog-txt" aria-live="polite">0 of ${n} done</span></div>
      <ul class="ticks">${p.practice.checklist.map((c, i) => `<li><label><input type="checkbox" data-tick="${i}"><span>${esc(c)}</span></label></li>`).join("")}</ul>
      <p class="stretch">${esc(p.practice.stretch)}</p>
    </div>
  </section>

  <section class="sec" id="problems">
    <h2><span class="num">07</span>Common problems and fixes</h2>
    <div class="cols">${p.problems.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
  </section>

  <section class="sec" id="privacy">
    <h2><span class="num">08</span>Privacy and limits</h2>
    <div class="panel"><ul>${p.privacy.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
  </section>

  <section class="sec" id="self-check">
    <h2><span class="num">09</span>Self-check</h2>
    <p class="lead">${p.quiz.length} quick questions. Pick an answer to see why. <span class="score" id="score" aria-live="polite"></span></p>
    ${p.quiz.map((q, i) => `<div class="q" data-q="${i}" data-answer="${q.answer}">
      <h3>${i + 1}. ${esc(q.q)}</h3>
      <div class="opts">${q.options.map((o, j) => `<button class="opt" type="button" data-opt="${j}">${esc(o)}</button>`).join("")}</div>
      <p class="why" hidden>${esc(q.why)}</p>
    </div>`).join("\n    ")}
    <div><button class="btn" type="button" id="quiz-reset">Try the questions again</button></div>
  </section>

  <section class="checked" aria-label="Sources">
    <h2>How we checked this tip</h2>
    <p>Every setup step was checked against these official pages on ${esc(p.checked)}. Menus and plan rules change, so if a step looks different for you, these pages have the latest.</p>
    <ul>${p.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
  </section>
</main>

${footer("../../")}

<script>
(function(){${themeScript}
  var TKEY = "aaa-tip-${p.slug}-ticks";
  function toast(msg){ var d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2200); }
  function copy(text, done){
    function fallback(){ var a = document.createElement("textarea"); a.value = text; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); ok ? done() : toast("Copy unavailable. Select the text and copy it manually."); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }
  document.querySelectorAll("[data-copy]").forEach(function(b){
    b.addEventListener("click", function(){
      copy(document.getElementById(b.dataset.copy).textContent, function(){
        b.setAttribute("data-done", ""); b.textContent = "Copied ✓"; toast("Prompt copied. Fill the [placeholders] before you send it.");
        setTimeout(function(){ b.removeAttribute("data-done"); b.textContent = "Copy prompt ⧉"; }, 2000);
      });
    });
  });
  var boxes = document.querySelectorAll("[data-tick]"), saved = [];
  try { saved = JSON.parse(get(TKEY) || "[]"); } catch (e) { saved = []; }
  function render(){
    var done = 0; boxes.forEach(function(b){ if (b.checked) done++; });
    document.getElementById("bar").style.width = (100 * done / boxes.length) + "%";
    document.getElementById("prog-txt").textContent = done === boxes.length ? "All " + done + " done. Nice work!" : done + " of " + boxes.length + " done";
  }
  boxes.forEach(function(b){
    b.checked = saved.indexOf(+b.dataset.tick) > -1;
    b.addEventListener("change", function(){
      var on = []; boxes.forEach(function(x){ if (x.checked) on.push(+x.dataset.tick); }); set(TKEY, JSON.stringify(on)); render();
    });
  });
  render();
  var qs = document.querySelectorAll(".q"), right = 0, answered = 0;
  function score(){ document.getElementById("score").textContent = answered ? right + " of " + answered + " correct so far" + (answered === qs.length ? "." : "") : ""; }
  qs.forEach(function(q){
    var ans = +q.dataset.answer, opts = q.querySelectorAll(".opt");
    opts.forEach(function(o){
      o.addEventListener("click", function(){
        var pick = +o.dataset.opt;
        opts.forEach(function(x){ x.disabled = true; if (+x.dataset.opt === ans) x.classList.add("right"); });
        if (pick !== ans) o.classList.add("wrong"); else right++;
        answered++; q.querySelector(".why").hidden = false; score();
      });
    });
  });
  document.getElementById("quiz-reset").addEventListener("click", function(){
    right = 0; answered = 0;
    qs.forEach(function(q){ q.querySelectorAll(".opt").forEach(function(x){ x.disabled = false; x.classList.remove("right", "wrong"); }); q.querySelector(".why").hidden = true; });
    score();
  });
})();
</script>`;
}

function indexPage(tips) {
  return `<title>AI tips · AAA Academy</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Short, checked, hands-on AI tips from AAA Academy: set up a tool, practise with it, and check what you learned.">
${header("AI tips", "../")}

<main class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../#ai-tips">← AAA Academy home</a></nav>
  <section class="tip-hero">
    <span class="eyebrow">AI tips</span>
    <h1>Practical AI tips, checked and ready to practise</h1>
    <p>Each tip takes one useful AI workflow, checks every step against the tool makers' own pages, and turns it into a short lesson: setup, prompts, a practice task with a checklist, fixes for common problems and a quick self-check.</p>
  </section>
  <section class="grid tiplist" aria-label="Tips">
    ${tips.map(p => `<article class="card">
      <div class="step"><span class="num">${esc(p.tag)}</span><span class="eyebrow">About ${p.minutes} minutes</span></div>
      <h2>${esc(p.title)}</h2>
      <p class="more">${esc(p.description)}</p>
      <ul class="facts"><li>Checked ${esc(p.checked)}</li><li>${p.quiz.length}-question self-check</li></ul>
      <a class="go" href="${p.slug}/">Open tip <span aria-hidden="true">→</span></a>
    </article>`).join("\n    ")}
  </section>
  <div style="height:40px"></div>
</main>

${footer("../")}

<script>
(function(){${themeScript}
})();
</script>`;
}

const dir = path.join(__dirname, "ai-tips");
const tips = fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()
  .map(f => require(path.join(dir, f))).sort((a, b) => (a.order || 99) - (b.order || 99));
for (const p of tips) {
  const outDir = path.join(root, "ai-tips", p.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), shell.open("en") + tipPage(p) + shell.close);
  console.log("wrote", path.relative(process.cwd(), path.join(outDir, "index.html")));
}
fs.writeFileSync(path.join(root, "ai-tips", "index.html"), shell.open("en") + indexPage(tips) + shell.close);
console.log("wrote ai-tips/index.html");
