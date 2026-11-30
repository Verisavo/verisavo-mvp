// Assistant sidebar: grouped navigation (Core dashboards, Market research, Assistant), Recent and Credits
export default function init() {
/* >>> assistant sidenav v1 */
(function () {
  /* Assistant sidebar: Core dashboards, Market research, Assistant and Recent.
     Overview, Investigations and Set up a task open the existing client views inside the Assistant.
     AI Assistant returns to the conversation. */
  var va = document.getElementById("va"), side = document.getElementById("va-side"), main = va && va.querySelector(".va-main");
  if (!va || !side || !main || document.getElementById("vsn")) return;
  /* the Verisavo logo in the app sidebar always goes to the home page */
  side.addEventListener("click", function (e) {
    var l = e.target.closest(".va-brand"); if (!l || e.target.closest("button")) return;
    e.preventDefault(); location.href = /\.html?$/.test(location.pathname) ? "index.html" : "/";
  });
  (function () { var st = document.createElement("style"); st.textContent = "#va .va-brand .va-word,#va .va-brand .vsn-bl,#va .va-brand .vsn-mark{cursor:pointer}"; document.head.appendChild(st); })();
  /* Market Simulator is not open yet: tapping it makes the "Coming soon" tag glow */
  side.addEventListener("click", function (e) {
    var s = e.target.closest(".vsn-soon"); if (!s) return;
    var m = s.querySelector("em"); if (!m) return;
    m.classList.remove("glow"); void m.offsetWidth; m.classList.add("glow");
    clearTimeout(m._g); m._g = setTimeout(function () { m.classList.remove("glow"); }, 1500);
  });
  var I = {
    grid: '<rect x="3.5" y="3.5" width="5.5" height="13" rx="1.6"></rect><rect x="11" y="3.5" width="5.5" height="5.5" rx="1.6"></rect><rect x="11" y="11" width="5.5" height="5.5" rx="1.6"></rect>',
    clip: '<rect x="4.5" y="4" width="11" height="13" rx="2"></rect><path d="M7.5 4V3h5v1M7.5 8.5h5M7.5 11.5h5M7.5 14.5h3"></path>',
    task: '<rect x="3.5" y="3.5" width="13" height="13" rx="2.4"></rect><path d="M10 7v6M7 10h6"></path>',
    bot: '<rect x="4" y="7" width="12" height="9" rx="2.6"></rect><path d="M10 7V4.5M8 11h.01M12 11h.01M2.5 10.5v2.5M17.5 10.5v2.5"></path><circle cx="10" cy="4" r=".9"></circle>',
    gap: '<circle cx="10" cy="10" r="6.5" stroke-dasharray="2.6 2.2"></circle><path d="M8.3 8.4a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.7.6-.7 1.1v.3M10 13.6h.01"></path>',
    sim: '<path d="M3.5 15.5 7.5 10l3 3 6-8"></path><path d="M13 5h3.5v3.5"></path><path d="M3.5 17.5h13"></path>',
    agents: '<circle cx="10" cy="4.8" r="2"></circle><circle cx="4.8" cy="14.6" r="2"></circle><circle cx="15.2" cy="14.6" r="2"></circle><path d="M9 6.6 5.8 12.8M11 6.6l3.2 6.2M6.8 14.6h6.4"></path>',
    card: '<rect x="2.5" y="5" width="15" height="10.5" rx="2"></rect><path d="M2.5 8.5h15M5.5 12.5h3"></path>',
    db: '<ellipse cx="10" cy="5.5" rx="6" ry="2.5"></ellipse><path d="M4 5.5v9c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-9M4 10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5"></path>'
  };
  var svg = function (k) { return '<svg class="vi" viewBox="0 0 20 20" aria-hidden="true">' + I[k] + "</svg>"; };
  var item = function (key, label, icon) { return '<li><button type="button" class="va-nav vsn-i" data-vsn="' + key + '">' + svg(icon) + "<span>" + label + "</span></button></li>"; };

  var css = document.createElement("style");
  css.textContent = [
    "#va .va-side{overflow:hidden!important}#va .va-side > *:not(.vsn-scroll){flex-shrink:0!important}",
    "#va .vsn-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;margin:0 -10px;padding:0 6px 8px 10px;scrollbar-width:thin;scrollbar-color:#CECECE transparent;scrollbar-gutter:stable}",
    "#va .vsn-scroll::-webkit-scrollbar{width:8px}#va .vsn-scroll::-webkit-scrollbar-track{background:transparent}",
    "#va .vsn-scroll::-webkit-scrollbar-thumb{background:#CECECE;border-radius:8px;border:2px solid transparent;background-clip:content-box}#va .vsn-scroll::-webkit-scrollbar-thumb:hover{background:#B6B6B6;background-clip:content-box}",
    "#va .vsn-scroll.vsn-shadow-t{box-shadow:inset 0 8px 8px -8px rgba(31,39,63,.12)}#va .vsn-scroll.vsn-shadow-b{box-shadow:inset 0 -8px 8px -8px rgba(31,39,63,.12)}#va .vsn-scroll.vsn-shadow-t.vsn-shadow-b{box-shadow:inset 0 8px 8px -8px rgba(31,39,63,.12),inset 0 -8px 8px -8px rgba(31,39,63,.12)}",
    "#va .vsn{display:grid;gap:2px;margin:6px 0 0}",
    "#va .vsn ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}",
    "#va .vsn-h,#va .va-h.va-h-recent{margin:16px 0 6px!important;padding-left:12px!important;font:600 .7rem/1 var(--sans)!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:#4D4E55!important}",
    "#va .vsn-h:first-child{margin-top:10px!important}",
    "#va .va-empty{padding-left:12px!important;margin-left:0!important}",
    "#va .vsn-i[aria-current=page]{background:#E6EDF5!important;color:#1F273F!important;font-weight:600!important}",
    "#va .va-recent button{font-size:.875rem!important;color:#4D4E55!important}",
    "#va .va-recent button[aria-current=true]{color:#1F273F!important;font-weight:600!important}",
    "#va .va-brand .vsn-mark{width:30px;height:30px;flex:none;border-radius:8px;display:block}",
    "#va .va-brand .vsn-bl{display:flex;align-items:center;gap:10px;min-width:0}",
    "#va .vsn-soon{cursor:default!important;color:#4D4E55!important}#va .vsn-soon:hover{background:none!important}",
    "#va .vsn-soon em{margin-left:auto;flex:none;padding:3px 8px;border-radius:999px;background:#EEF1F6;font:500 .6875rem/1 var(--sans);font-style:normal;color:#78787A;white-space:nowrap}",
    "#va #vsn, #va #vsn ul, #va #vsn li{max-width:100%;min-width:0;width:auto}#va #vsn li{display:block}",
    "#va .vsn-soon{display:flex!important;align-items:center;width:100%;max-width:100%;box-sizing:border-box;overflow:hidden}#va .vsn-soon > span{flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#va .vsn-soon > svg{flex:none}",
    "@media (max-height:760px){#va .va-side{scrollbar-width:thin}#va .vsn-h,#va .va-h.va-h-recent{margin:10px 0 4px!important}#va .vsn-h:first-child{margin-top:6px!important}#va .vsn .va-nav{padding-top:7px!important;padding-bottom:7px!important}}",
    "#va #va-brief .vs-back[data-to=home]{display:none!important}",
    "#va #kb-nav.vsn-menu{display:block;width:100%;text-align:left}"
  ].join("");
  document.head.appendChild(css);

/* >>> demo guide: a presenter's panel, only when the page is opened with ?demo=1. It moves a walkthrough past the steps that normally wait for a person or for time. */
(function () {
  if (window.vsDemoGuide) return;
  var KEY = 'vs-demo', p = null;
  function qs(w) { try { return new URLSearchParams(w.location.search).get('demo'); } catch (e) { return null; } }
  p = qs(window); if (p == null) { try { p = qs(window.parent); } catch (e) {} } if (p == null) { try { p = qs(window.top); } catch (e) {} }
  /* a shared link can only carry a plain #name, so these names do the same job as ?demo=1, ?demo=0 and ?tour=1 */
  if (location.hash === '#demo-on') p = '1'; if (location.hash === '#demo-off') p = '0';
  if (location.hash === '#tour' && !document.getElementById('va')) { try { location.replace((window.__next_f || window.next) ? '/platform?tour=1' : 'assistant.html?tour=1'); } catch (e) {} return; }
  try { if (p === '1') localStorage.setItem(KEY, '1'); if (p === '0') localStorage.removeItem(KEY); } catch (e) {}
  var on = false; try { on = localStorage.getItem(KEY) === '1'; } catch (e) {} if (p === '1') on = true; if (p === '0') on = false;
  window.vsDemoOn = on;
  window.vsDemoGuide = function (getSteps, title) {
    if (!on) return;
    function mount() {
      var css = document.createElement('style');
      css.textContent = '#vsdg-b{position:fixed;right:10px;top:50%;transform:translateY(-50%);z-index:2147483600;width:46px;padding:8px 0 7px;border-radius:12px;border:0;background:#1F273F;color:#fff;font:600 10.5px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer;display:grid;justify-items:center;gap:3px;box-shadow:0 6px 20px rgba(31,39,63,.28)}#vsdg-b svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#vsdg-b:focus-visible{outline:2px solid #80AADC;outline-offset:2px}#vsdg-b[hidden],#vsdg-p[hidden]{display:none!important}' +
        '#vsdg-p{position:fixed;right:64px;top:50%;transform:translateY(-50%);z-index:2147483600;width:min(320px,calc(100vw - 84px));max-height:min(78vh,560px);overflow:auto;background:#fff;color:#1F273F;border:1px solid #DFDFDF;border-radius:14px;box-shadow:0 18px 50px rgba(31,39,63,.22);padding:14px;font:400 13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left}#vsdg-p{cursor:grab;touch-action:none}#vsdg-p.vsdg-drag{cursor:grabbing}#vsdg-p button{cursor:pointer}#vsdg-g{display:block;width:36px;height:4px;border-radius:4px;background:#DFDFDF;margin:-4px auto 10px}#vsdg-p h2{margin:0 0 2px;font:600 15px/1.3 inherit;color:#1F273F}#vsdg-p .vsdg-s{margin:0 0 10px;color:#454E63;font-size:12px}#vsdg-p ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}#vsdg-p li button{all:unset;box-sizing:border-box;display:block;width:100%;padding:10px 12px;border:1px solid #DFDFDF;border-radius:10px;background:#F9FAFE;cursor:pointer}#vsdg-p li button:hover{border-color:#3A5292;background:#EEF1F6}#vsdg-p li button:focus-visible{outline:2px solid #3A5292;outline-offset:1px}#vsdg-p li b{display:block;font-weight:600;font-size:13px;color:#1F273F}#vsdg-p li span{display:block;margin-top:2px;font-size:12px;color:#454E63}#vsdg-p .vsdg-m{margin:10px 0 0;padding:8px 10px;border-radius:8px;background:#E7F5EC;color:#17704A;font-size:12px}#vsdg-p .vsdg-e{margin:0;color:#454E63;font-size:12.5px}#vsdg-p .vsdg-f{margin:12px 0 0;padding-top:10px;border-top:1px solid #EEF1F6;display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:11.5px;color:#8A93A5}#vsdg-p .vsdg-f button{all:unset;cursor:pointer;color:#3A5292;font-weight:500;text-decoration:underline;text-underline-offset:2px}';
      document.head.appendChild(css);
      var b = document.createElement('button'); b.id = 'vsdg-b'; b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Demo guide');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>Demo';
      var pn = document.createElement('div'); pn.id = 'vsdg-p'; pn.hidden = true; pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', 'Demo guide');
      var msg = '';
      function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
      function steps() { try { return getSteps(); } catch (e) { return []; } }
      function draw() {
        var st = steps() || [];
        pn.innerHTML = '<span id="vsdg-g" aria-hidden="true" title="Drag to move"></span><h2>' + esc(title || 'Demo guide') + '</h2><p class="vsdg-s">Sample people and data. Use these to move past steps that normally wait for a person or for time.</p>' +
          (st.length ? '<ul>' + st.map(function (s, i) { return '<li><button type="button" data-i="' + i + '"><b>' + esc(s.t) + '</b>' + (s.n ? '<span>' + esc(s.n) + '</span>' : '') + '</button></li>'; }).join('') + '</ul>' : '<p class="vsdg-e">Nothing is waiting on this screen. Carry on as a normal user would, and open this guide again when a step asks you to wait.</p>') +
          (msg ? '<p class="vsdg-m" role="status">' + esc(msg) + '</p>' : '') +
          '<p class="vsdg-f"><span>Demo mode is on</span><button type="button" data-leave>Leave demo mode</button></p>';
        pn._st = st;
      }
      function open(v) { pn.hidden = !v; b.setAttribute('aria-expanded', String(v)); if (v) { draw(); } else msg = ''; }
      b.addEventListener('click', function (e) { e.stopPropagation(); open(pn.hidden); });
      pn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target.closest('[data-leave]')) { try { localStorage.removeItem(KEY); } catch (x) {} var u = location.href.replace(/([?&])demo=1(&|$)/, function (m, a, c) { return c ? a : ''; }); if (u !== location.href) location.href = u; else location.reload(); return; }
        var t = e.target.closest('button[data-i]'); if (!t) return;
        var s = (pn._st || [])[+t.dataset.i]; if (!s) return;
        var done = function (r) { msg = typeof r === 'string' ? r : 'Done.'; setTimeout(draw, 350); };
        try { var r = s.go(); if (r && r.then) r.then(done, function () { done('That step could not run here.'); }); else done(r); } catch (x) { done('That step could not run here.'); }
      });
      /* drag the panel out of the way */
      var dg = null;
      pn.addEventListener('pointerdown', function (e) { if (e.button > 0 || e.target.closest('button')) return; var r = pn.getBoundingClientRect(); dg = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId }; try { pn.setPointerCapture(e.pointerId); } catch (x) {} pn.classList.add('vsdg-drag'); e.preventDefault(); });
      pn.addEventListener('pointermove', function (e) { if (!dg || e.pointerId !== dg.id) return; var x = Math.max(8, Math.min(window.innerWidth - pn.offsetWidth - 8, e.clientX - dg.dx)), y = Math.max(8, Math.min(window.innerHeight - pn.offsetHeight - 8, e.clientY - dg.dy)); pn.style.left = x + 'px'; pn.style.top = y + 'px'; pn.style.right = 'auto'; pn.style.transform = 'none'; });
      var dgEnd = function () { if (!dg) return; try { pn.releasePointerCapture(dg.id); } catch (x) {} dg = null; pn.classList.remove('vsdg-drag'); };
      pn.addEventListener('pointerup', dgEnd); pn.addEventListener('pointercancel', dgEnd);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pn.hidden) open(false); });
      function place() {
        var d = document.querySelectorAll('dialog[open]'), host = d.length ? d[d.length - 1] : document.body;
        if (b.parentNode !== host) { host.appendChild(b); host.appendChild(pn); }
        var st = steps(); b.hidden = st === null; if (b.hidden) pn.hidden = true;
        else if (!pn.hidden) { var sig = (st || []).map(function (s) { return s.t; }).join('|'), was = (pn._st || []).map(function (s) { return s.t; }).join('|'); if (sig !== was) draw(); }
      }
      place(); setInterval(place, 700);
    }
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  };
})();
/* <<< demo guide */
  /* demo guide steps for the client workspace (only shown in demo mode) */
  (function () {
    if (!window.vsDemoGuide) return;
    var CO = { name: "Sample Foods Ltd", offer: "Packaged rice, cooking oil and detergent", markets: "Nigeria, Ghana", mission: "Make everyday staples affordable for households in West Africa. This year: win back small shops in Lagos and Kano through reliable weekly delivery, and decide whether to launch the 5-litre cooking oil pack in Kumasi before Accra. Orders come through 12 distributors." };
    var setv = function (el, v) { if (!el) return; el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); };
    window.vsDemoGuide(function () {
      var va = document.getElementById("va"); if (!va || !va.getClientRects().length) return null;
      if (document.querySelector("#va .va-main.inv-on")) return null; /* the investigations screen has its own guide */
      var st = [], f = document.querySelector('#va input[name="offer"]');
      if (f && f.offsetParent !== null) st.push({ t: "Fill in the company profile", n: "Sample Foods Ltd, the sample client. Then save it as a normal user would.", go: function () { var fm = f.closest("form") || va; setv(fm.querySelector('input[name="name"]'), CO.name); setv(f, CO.offer); setv(fm.querySelector('input[name="markets"]'), CO.markets); setv(fm.querySelector('textarea[name="mission"]'), CO.mission); return "Filled in. Save it to continue."; } });
      var box = document.getElementById("ask");
      if (box && box.offsetParent !== null) {
        [["Why are our sales falling in Lagos?", "A diagnosis from company data, public records and SavoScout evidence."], ["What if we offered retailers 14 days’ credit?", "A what-if with a range and the assumptions it rests on."], ["Is our cooking oil too expensive in Accra?", "A price question that ends in an open gap you can send to SavoScouts."]].forEach(function (x) {
          st.push({ t: "Ask: " + x[0], n: x[1], go: function () { setv(box, x[0]); var fm = document.getElementById("composer"); if (fm && fm.requestSubmit) fm.requestSubmit(); return "Asked."; } });
        });
      }
      return st;
    }, "Demo guide: client workspace");
  })();

  /* >>> guided tour: a spotlight that walks a visitor through the real workspace, in parts they choose. Starts with ?tour=1 or "Take the tour". */
  (function () {
    if (window.vsStartTour) return;
    var vaT = document.getElementById("va"); if (!vaT) return;
    function qsT(w) { try { return new URLSearchParams(w.location.search).get("tour"); } catch (e) { return null; } }
    var want = qsT(window); if (want == null) { try { want = qsT(window.parent); } catch (e) {} }
    var $1 = function (s) { var l = document.querySelectorAll(s), i; for (i = l.length - 1; i >= 0; i--) if (l[i].getClientRects().length) return l[i]; return null; };
    var frame = function () { return document.querySelector("#va .va-inv iframe"); };
    var fhash = function () { var f = frame(); try { return f && f.getClientRects().length ? f.contentWindow.location.hash.slice(1) : ""; } catch (e) { return document.querySelector("#va .va-main.inv-on") ? "?" : ""; } };
    var fw = function () { var f = frame(); try { return f && f.getClientRects().length && f.contentWindow.document.getElementById("app") ? f.contentWindow : null; } catch (e) { return null; } };
    var fv = function (code) { var w = fw(); try { return w ? w.eval(code) : null; } catch (e) { return null; } };
    var f1 = function (s) { var w = fw(); if (!w) return null; var l = w.document.querySelectorAll(s), i; for (i = l.length - 1; i >= 0; i--) if (l[i].getClientRects().length) return l[i]; return null; };
    var fFirst = function (s) { var w = fw(); if (!w) return null; var l = w.document.querySelectorAll(s), i; for (i = 0; i < l.length; i++) if (l[i].getClientRects().length) return l[i]; return null; };
    var fText = function (re, within) { var w = fw(); if (!w) return null; var l = w.document.querySelectorAll(within || "#app .card, #app section, #app .grid > *"), i, best = null; for (i = 0; i < l.length; i++) if (l[i].getClientRects().length && re.test(l[i].textContent) && (!best || l[i].textContent.length < best.textContent.length)) best = l[i]; return best; };
    var fClick = function (act, v) { var e = f1('[data-act="' + act + '"]' + (v != null ? '[data-v="' + v + '"]' : "")); if (e) e.click(); return !!e; };
    var answers = function () { return document.querySelectorAll("#va .ans .quiet").length; };
    var lastAns = function () { return $1("#va .ans:last-of-type") || $1("#va .ans"); };
    var ask = function (q) { var b = document.getElementById("ask"), f = document.getElementById("composer"); if (!b || !f) return; b.value = q; b.dispatchEvent(new Event("input", { bubbles: true })); if (f.requestSubmit) f.requestSubmit(); };
    var inv = function (h) { if (window.vsInvestigations) window.vsInvestigations(h); };
    var toChat = function () { if (document.querySelector("#va .va-main.inv-on") && window.vsCloseInvestigations) window.vsCloseInvestigations(); };
    var sheetOpen = function () { var s = document.querySelector("#sheet .sbody"); return !!(s && s.getClientRects().length); };
    var closeSheet = function () { if (sheetOpen()) { var b = $1('#va [data-act="sheetToggle"]'); if (b) b.click(); } };
    var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var until = async function (f, ms) { var t = Date.now(); while (Date.now() - t < (ms || 15000)) { var ok = false; try { ok = f(); } catch (e) {} if (ok) return true; await sleep(150); } return false; };
    var base = 0, tourSid = null;
    var Q = "Why are our sales falling in Lagos?";
    var NEED = "Why are our sales falling in Lagos? Check whether small shops stock our 1L cooking oil, its shelf price, and whether a cheaper rival is on the shelf.";
    async function ensureAnswer() { toChat(); closeSheet(); if (answers()) return; ask(Q); await until(function () { return answers() > 0; }, 20000); await sleep(600); }
    async function openInv(h, re) { inv(h); await until(function () { return fw() && re.test(fhash()); }, 15000); await sleep(500); }
    var CH = ["Ask and check", "Test an idea", "Voice and sharing", "Send SavoScouts", "Follow the evidence coming in", "Evidence and briefing", "Costs"];
    var PRE = {
      0: async function () { toChat(); closeSheet(); },
      1: async function () { await ensureAnswer(); },
      2: async function () { await ensureAnswer(); },
      3: async function () { closeSheet(); },
      4: async function () { closeSheet(); if (!tourSid) tourSid = fv("(surveys().find(function(s){return s.status==='active'&&!s.practice&&!s.sample})||surveys().find(function(s){return s.status==='active'&&!s.practice})||{}).id") || null; if (!tourSid) { await openInv("c-surveys", /^c-surveys/); tourSid = fv("(surveys().find(function(s){return s.status==='active'&&!s.practice})||{}).id") || "svx1"; } await openInv("c-survey-" + tourSid + "~raw", new RegExp("^c-survey-" + tourSid)); },
      5: async function () { closeSheet(); },
      6: async function () { closeSheet(); }
    };
    var subsOf = function (sid) { return fv("subsOf('" + sid + "').map(function(x){return x.status})") || []; };
    var ALL = [
      /* 0 ask and check */
      { ch: 0, sel: function () { return $1('#va .sugg-chip[data-arg^="Why are our sales falling in Lagos"]') || $1("#composer"); }, t: "Ngozi asks her question", x: "Ngozi is Head of Sales at Sample Foods. Sales in Lagos are falling. She starts with the question on her mind, in plain words. Tap it.", go: "Ask it for me", enter: function () { base = answers(); }, act: function () { var c = $1('#va .sugg-chip[data-arg^="Why are our sales falling in Lagos"]'); if (c) c.click(); else ask(Q); }, until: function () { return answers() > base; }, wait: "Verisavo is working on it" },
      { ch: 0, sel: lastAns, t: "An answer she can check", x: "It tells her what seems to be happening, and where the understanding stops. Verisavo does not guess past its evidence." },
      { ch: 0, stay: true, sel: lastAns, t: "The numbers behind it", x: "One tap shows a chart: how often her product and the rival are on the shelf, by type of outlet.", go: "Show the chart", act: function () { var la = lastAns(), b = (la && la.querySelector('[data-act="chart"]')) || $1('#va .ans [data-act="chart"]'); if (b && !/Hide chart/.test(b.textContent || "")) b.click(); }, until: function () { return /Hide chart/.test((lastAns() || {}).textContent || ""); }, wait: "Drawing the chart" },
      { ch: 0, sel: function () { return $1("#va .ans .srcbtn"); }, t: "What does it rest on?", x: "Before she trusts it, Ngozi checks the sources. Tap Sources.", go: "Open it for me", act: function () { var b = $1("#va .ans .srcbtn"); if (b) b.click(); }, until: sheetOpen, wait: "Opening the sources" },
      { ch: 0, sel: function () { var b = $1("#sheet .sbody"); return b ? (b.closest("#sheet > *") || b) : null; }, t: "Every source is labelled", x: "Company data, public records and evidence from people on the ground are kept apart, so she can judge how far to trust each one.", leave: closeSheet },
      { ch: 0, sel: function () { var r = $1('#va [data-act="sugg"][data-arg$="|compare"]'); return r ? (r.parentElement || r) : null; }, enter: closeSheet, t: "What to ask next", x: "Verisavo suggests follow-ups: why smaller shops run out, which areas are worst affected, or how Lagos compares with Abuja. She asks the comparison.", go: "Ask it for me", act: function () { base = answers(); var r = $1('#va [data-act="sugg"][data-arg$="|compare"]'); if (r) r.click(); else ask("How does Lagos compare with Abuja?"); }, until: function () { return answers() > base; }, wait: "Verisavo is comparing" },
      { ch: 0, sel: lastAns, t: "Side by side", x: "The comparison shows where the problem is clearer, and where the evidence still has gaps." },
      /* 1 test an idea */
      { ch: 1, sel: function () { return $1('#va [data-act="sugg"][data-arg$="|scenario"]') || $1("#composer"); }, t: "She tests an idea first", x: "Before committing, Ngozi tests an idea, such as moving stock or matching the rival\u2019s price. She asks a what-if.", go: "Ask it for me", act: function () { base = answers(); var c = $1('#va [data-act="sugg"][data-arg$="|scenario"]'); if (c) c.click(); else ask("What if we matched the rival’s price?"); }, until: function () { return answers() > base; }, wait: "Verisavo is working on it" },
      { ch: 1, sel: lastAns, t: "A range, not a promise", x: "She gets a likely outcome, a range and the assumptions behind it. If an assumption is weak, the answer says so, and says how to check it." },
      /* 2 voice and sharing */
      { ch: 2, sel: function () { return $1("#vmic"); }, t: "Or she can just talk", x: "On the road, Ngozi taps the microphone, asks out loud and hears the answer read back." },
      { ch: 2, sel: function () { return $1('#va .ans [data-act="toast"]') ; }, t: "Copy with its sources", x: "She copies an answer into an email or a report, and the sources come with it." },
      { ch: 2, sel: function () { return $1('#va .va-top [data-act="pdfChat"]') || $1('#va [data-act="pdfChat"]'); }, t: "Download the conversation", x: "The download icon saves the whole conversation, with charts and sources, as a PDF she can share." },
      { ch: 2, sel: function () { return $1('#va [data-act="recentMenu"]'); }, t: "Her recent questions", x: "Every question she has asked is kept, so she can pick up where she left off." },
      /* 3 send SavoScouts */
      { ch: 3, sel: function () { var e = $1('#vsn [data-vsn="c-builder"]'), r = e && e.getBoundingClientRect(); if (r && r.width && r.right > 0 && r.left < innerWidth) return e; return $1("#va-open-side") || e; }, t: "When she needs eyes on the ground", x: "Some things an answer cannot confirm. For those, Ngozi asks SavoScouts to go and look. Open Investigate.", go: "Open it for me", enter: function () { toChat(); }, act: function () { inv("c-builder"); }, until: function () { return /^c-builder/.test(fhash()) && !!f1("#b-ai"); }, wait: "Opening Investigate", after: function () { fv("if(typeof B==='undefined'||!B||B.wiz||B.step>0||B.id){newBuilder();render();}if(window.vsWalletReset)vsWalletReset();"); } },
      { ch: 3, fel: function () { return f1("#app .dx-box") || f1("#b-ai"); }, t: "She describes it in plain words", x: "No forms to fill. She writes what she needs to understand, or picks a common investigation such as comparing prices or checking availability.", go: "Write it for me", act: function () { var w = fw(), t = w && w.document.getElementById("b-ai"); if (!t) return; try { t.scrollIntoView({ block: "center" }); } catch (x) {} t.value = NEED; t.dispatchEvent(new w.Event("input", { bubbles: true })); setTimeout(function () { fClick("prepare"); }, 900); }, until: function () { return !!f1('#app [data-act="wizgo"]'); }, wait: "Verisavo is reading it" },
      { ch: 3, fel: function () { return fText(/Investigation summary/) ; }, t: "Verisavo plans it", x: "It recommends who should take part, how, where, and what evidence to collect, such as photos, price labels and a location check. She can change any of it.", go: "Generate the investigation", act: function () { fClick("wizgo"); }, until: function () { return !!fText(/Step 2 of 4/, "#app *"); }, wait: "Writing the questions" },
      { ch: 3, fel: function () { return fText(/Generated questions/) || fFirst("#app .card"); }, t: "The questions, ready to edit", x: "Verisavo writes the questions and the instructions SavoScouts will receive. She can edit, reorder or add questions, and preview the task exactly as a SavoScout sees it.", go: "Continue", act: function () { fClick("bstep", 2); }, until: function () { return !!fText(/Step 3 of 4/, "#app *"); }, wait: "Opening the configuration" },
      { ch: 3, fel: function () { return fText(/How many SavoScouts/) || fFirst("#app .card"); }, t: "Scale and timing", x: "She chooses how many SavoScouts, how many responses each, and when she needs the results. Verisavo checks that the plan is realistic.", go: "Continue", act: function () { fClick("bstep", 3); }, until: function () { return !!fText(/Step 4 of 4/, "#app *"); }, wait: "Preparing the summary" },
      { ch: 3, fel: function () { return fText(/Estimated cost/) || fFirst("#app .card"); }, t: "Check the cost, then pay and launch", x: "The estimate is a ceiling. Her account was funded with $100, so she pays from her Verisavo balance. The cost is held, she is charged only for verified responses, and the rest goes back. She could also pay by card, mobile money or invoice.", go: "Pay and launch for me", act: function () { var w = fw(); if (!fClick("paymethod", "balance")) fClick("paymethod", "invoice"); setTimeout(function () { var set = function (id, v) { var e = w.document.getElementById(id); if (e) { e.value = v; e.dispatchEvent(new w.Event("input", { bubbles: true })); } }; set("pay-co", "Sample Foods Ltd"); set("pay-em", "finance@samplefoods.example"); set("pay-po", "PO-2026-118"); var ok = w.document.getElementById("pay-ok"); if (ok && !ok.checked) ok.click(); setTimeout(function () { fClick("publish"); }, 500); }, 600); }, until: function () { var m = /^c-survey-([^~]+)/.exec(fhash()); if (m) tourSid = m[1]; return !!m; }, wait: "Launching the investigation" },
      { ch: 3, fel: function () { return fText(/Sent to SavoScouts/) || fFirst("#app .card"); }, t: "Sent to SavoScouts", x: "The task goes to SavoScouts near the places she chose, on WhatsApp. She can follow it from Deployed to Completed." },
      /* 4 follow the evidence coming in */
      { ch: 4, fel: function () { return fText(/Responses submitted/) || fFirst("#app .card"); }, t: "Responses arrive", x: "Each SavoScout response arrives with answers, photos and a confirmed location.", go: "Bring in responses", act: function () { var w = fw(); if (w && w.vsTourAddResponses && tourSid) w.vsTourAddResponses(tourSid, 4); }, until: function () { return subsOf(tourSid).length >= 4; }, wait: "SavoScouts are responding" },
      { ch: 4, fel: function () { return fFirst("#app table") || fText(/Response activity/); }, enter: function () { if (tourSid && !/~raw/.test(fhash())) inv("c-survey-" + tourSid + "~raw"); }, t: "What each SavoScout sent", x: "She can open any response to see the photos, the location and every answer." },
      { ch: 4, fel: function () { return fText(/Awaiting review/) || fFirst("#app .card"); }, t: "Only verified evidence counts", x: "Each response is checked: location, photos and whether it agrees with other SavoScouts. Only verified responses count as evidence, and only those are charged.", go: "Verify them for me", act: function () { fv("subsOf('" + tourSid + "').filter(function(x){return x.status==='pending'}).forEach(function(x){patch('submissions',x.id,{status:'approved',reviewedAt:Date.now()})});setTimeout(render,300)"); }, until: function () { var l = subsOf(tourSid); return l.length && l.indexOf("pending") < 0; }, wait: "Checking the responses" },
      { ch: 4, sel: function () { return $1('#vsn [data-vsn="c-overview"]'); }, fel2: function () { return f1('#app [data-go="c-overview"]'); }, t: "Everything in one place", x: "Overview shows her investigations, the responses coming in and the verification rate. Each number opens what it counts.", go: "Open it for me", act: function () { inv("c-overview"); }, until: function () { return /^c-overview/.test(fhash()); }, wait: "Opening the overview" },
      /* 5 evidence and briefing */
      { ch: 5, sel: function () { return $1('#vsn [data-vsn="c-surveys"]'); }, fel2: function () { return f1('#app [data-go="c-surveys"]'); }, t: "Her investigations", x: "Every investigation she has run, live or finished, in one list.", go: "Open it for me", act: function () { inv("c-surveys"); }, until: function () { return /^c-surveys/.test(fhash()); }, wait: "Opening investigations" },
      { ch: 5, fel: function () { var r = f1('tr[data-go="c-survey-case-kano"]'); return r; }, t: "One she ran last month", x: "Detergent sales slowed in Kano. Ngozi sent that question to SavoScouts. Open it.", go: "Open it for me", act: function () { inv("c-survey-case-kano~raw"); }, until: function () { return /^c-survey-case-kano/.test(fhash()); }, wait: "Opening it" },
      { ch: 5, fel: function () { return fText(/Responses submitted/) || fFirst("#app .card"); }, t: "Where it stands", x: "How many SavoScouts it went to, responses submitted, those awaiting review and those verified, with what has been charged so far." },
      { ch: 5, fel: function () { return f1(".tabs"); }, t: "Three views of the evidence", x: "Responses shows what each SavoScout sent. Evidence overview adds it all up. AI briefing explains what it means.", go: "Open the evidence overview", act: function () { inv("c-survey-case-kano~processed"); }, until: function () { return /~processed/.test(fhash()); }, wait: "Adding it up" },
      { ch: 5, fel: function () { var t = f1(".tabs"); var c = t && t.parentElement && t.parentElement.nextElementSibling; return c && c.getClientRects().length ? c : fFirst("#app .card"); }, t: "The evidence, added up", x: "Answers are totalled across every verified response, so she can see patterns by area and by type of outlet." },
      { ch: 5, fel: function () { return f1(".card.brief .head") || f1(".card.brief"); }, enter: function () { inv("c-survey-case-kano~brief"); }, t: "The briefing she takes to the board", x: "Key findings with how confident Verisavo is in each, where SavoScouts agree, what is still unknown, and what to do next." },
      { ch: 5, fel: function () { return fFirst('#app [data-act="ref"]'); }, t: "Every finding shows its evidence", x: "Each finding cites the responses behind it, such as SUB-KN0001, so she can check any claim herself." },
      { ch: 5, fel: function () { return f1('#app [data-act="pdfbrief"]'); }, t: "Download and share", x: "She downloads the briefing as a PDF for the board." },
      /* 6 costs */
      { ch: 6, sel: function () { return $1('#vsn [data-vsn="c-billing"]'); }, fel2: function () { return f1('#app [data-go="c-billing"]'); }, t: "What it costs", x: "Billing shows everything she has spent, investigation by investigation. Open it.", go: "Open it for me", act: function () { inv("c-billing"); }, until: function () { return /^c-billing/.test(fhash()); }, wait: "Opening billing" },
      { ch: 6, fel: function () { return f1("#app .bal-card") || fFirst("#app .card"); }, t: "Her Verisavo balance", x: "Her account started with $100. The investigation she just launched holds its maximum cost from it. Each verified response is charged, and anything unused comes back when it closes." },
      { ch: 6, fel: function () { return f1("#app .bal-card") || fFirst("#app .card"); }, t: "Top up with a card", x: "When she needs more, she adds a card once on the payment provider's secure page, then adds funds in a tap. The money is there straight away.", go: "Add $100 for me", act: function () { fClick("baladd"); setTimeout(function () { fClick("balamt", "100"); if (!f1('#app [data-act="balpay"]')) { fClick("balcard"); setTimeout(function () { fClick("balcardok"); setTimeout(function () { fClick("baladd"); setTimeout(function () { fClick("balamt", "100"); fClick("balpay"); }, 400); }, 1300); }, 400); } else fClick("balpay"); }, 400); }, until: function () { return !!fText(/Funds added/, "#app *"); }, wait: "Adding funds" },
      { ch: 6, fel: function () { return fText(/Charged to date/) || fFirst("#app .card"); }, t: "She pays for verified responses only", x: "Charged to date covers verified responses only. Responses awaiting review are charged only if they pass. The rest is authorised, and released when an investigation closes." },
      { ch: 6, fel: function () { return fFirst("#app table"); }, t: "Each investigation’s charges", x: "For every investigation: how she paid, how many responses were verified, what was charged and what is still authorised." }
    ];
    var sel = CH.map(function () { return true; }), STEPS = [], i = -1, tm = null, ring, tip, dim, found = false, since = 0, running = false, held = null, drag = null, busy = false;
    var START = { card: true, start: true, t: "Follow Ngozi through a real decision", x: "Ngozi is Head of Sales at Sample Foods. Sales in Lagos are falling, and she has to decide what to do. Take the full tour, or tick the parts you want to see. The data is sample data. The screens are the real product.", go: "Start the tour" };
    var END = { card: true, end: true, t: "Ngozi can decide", x: "She understands what is happening in Lagos, what it rests on and what is still unknown.", list: ["Answers that show their sources", "Answers that name what is unknown", "Ideas tested before committing", "Evidence from SavoScouts, verified", "A briefing she can share", "Paid for verified responses only"], go: "Request a demo" };
    function plan() { STEPS = [START].concat(ALL.filter(function (s) { return sel[s.ch]; }), [END]); }
    function host() { var d = document.querySelectorAll("dialog[open]"); return d.length ? d[d.length - 1] : document.body; }
    function build() {
      if (ring) return;
      var css = document.createElement("style");
      css.textContent = "#vst-ring{position:fixed;z-index:2147483500;pointer-events:none;border-radius:12px;box-shadow:0 0 0 2px #fff,0 0 0 5px #80AADC,0 0 22px 6px rgba(128,170,220,.45),0 0 0 9999px rgba(15,20,40,.42);transition:left .25s,top .25s,width .25s,height .25s}#vst-dim{position:fixed;inset:0;z-index:2147483500;background:rgba(15,20,40,.42)}#vst-ring[hidden],#vst-dim[hidden],#vst-tip[hidden]{display:none!important}" +
        "#vst-tip{position:fixed;z-index:2147483501;width:min(320px,calc(100vw - 24px));box-sizing:border-box;background:#fff;color:#1F273F;border:1px solid #DFDFDF;border-radius:14px;box-shadow:0 18px 50px rgba(31,39,63,.28);padding:16px;font:400 14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;text-align:left}#vst-tip.vst-card{width:min(420px,calc(100vw - 24px));padding:22px}#vst-tip .vst-n{margin:0 0 4px;font-size:12px;color:#454E63}#vst-tip h2{margin:0 0 6px;font:600 17px/1.3 inherit;color:#1F273F}#vst-tip.vst-card h2{font-size:21px}#vst-tip p.vst-x{margin:0!important;position:static!important;width:auto!important;max-width:none!important;color:#3D4559;font-size:14px}#vst-tip p.vst-w{margin:8px 0 0;font-size:12.5px;color:#3A5292}" +
        "#vst-tip .vst-a{display:flex;align-items:center;gap:8px;margin-top:14px;flex-wrap:wrap}#vst-tip .vst-a .vst-sp{flex:1}#vst-tip button{font:500 13.5px/1 inherit;font-family:inherit;border-radius:9px;padding:10px 14px;cursor:pointer;border:1px solid #DFDFDF;background:#fff;color:#1F273F}#vst-tip button.vst-p{background:#1F273F;border-color:#1F273F;color:#fff}#vst-tip button.vst-p:hover{background:#2C3656}#vst-tip button.vst-q{border:0;background:none;padding:10px 4px;color:#454E63;text-decoration:underline;text-underline-offset:2px}#vst-tip button:focus-visible{outline:2px solid #3A5292;outline-offset:2px}" +
        "#vst-ring{animation:vst-pulse 1.8s ease-in-out infinite}@keyframes vst-pulse{0%,100%{box-shadow:0 0 0 2px #fff,0 0 0 5px #80AADC,0 0 22px 6px rgba(128,170,220,.45),0 0 0 9999px rgba(15,20,40,.42)}50%{box-shadow:0 0 0 2px #fff,0 0 0 7px rgba(128,170,220,.8),0 0 30px 10px rgba(128,170,220,.35),0 0 0 9999px rgba(15,20,40,.42)}}#vst-tip ul.vst-l{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:6px}#vst-tip ul.vst-l li{padding-left:22px;position:relative;font-size:14px;color:#1F273F}#vst-tip ul.vst-l li::before{content:\"\";position:absolute;left:2px;top:6px;width:10px;height:6px;border-left:2px solid #3A5292;border-bottom:2px solid #3A5292;transform:rotate(-45deg)}#vst-tip .vst-c{margin:14px 0 0;display:grid;gap:6px}#vst-tip .vst-c p{margin:0;font-size:12px;color:#454E63}#vst-tip .vst-c button{display:flex;justify-content:space-between;align-items:center;text-align:left;width:100%;background:#F9FAFE}#vst-tip .vst-c button:hover{border-color:#3A5292;background:#EEF1F6}#vst-tip .vst-c button small{font-size:12px;color:#454E63;font-weight:400}#vst-tip{cursor:grab;touch-action:none}#vst-tip.vst-drag{cursor:grabbing;box-shadow:0 26px 70px rgba(31,39,63,.4);transition:none}#vst-tip button{cursor:pointer}#vst-tip #vst-close{position:absolute;top:10px;right:10px;width:32px;height:32px;min-height:0;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;color:#454E63;cursor:pointer}#vst-tip #vst-close:hover{background:#EEF1F6;color:#1F273F}#vst-tip #vst-close:focus-visible{outline:2px solid #3A5292;outline-offset:2px}#vst-tip #vst-bar{margin-right:34px}#vst-tip>h2{padding-right:22px}#vst-tip #vst-close svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}#vst-grip{display:block;width:36px;height:4px;border-radius:4px;background:#DFDFDF;margin:-6px auto 10px}#vst-hint{display:flex;align-items:center;justify-content:center;gap:8px;margin:-4px 0 10px;font-size:12.5px;font-weight:500;color:#3A5292;overflow:hidden;max-height:40px;animation:vstHintOut .45s ease 5.2s forwards}#vst-hint svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;animation:vstHand 1.3s ease-in-out 3}#vst-grip.vst-gon{background:#80AADC;animation:vstGrip 1.3s ease-in-out 3}@keyframes vstHand{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}@keyframes vstGrip{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.6)}}@keyframes vstHintOut{to{opacity:0;max-height:0;margin:0}}@media (prefers-reduced-motion:reduce){#vst-hint,#vst-hint svg,#vst-grip.vst-gon{animation:none}}#vst-bar{height:3px;border-radius:3px;background:#EEF1F6;margin:0 0 12px;overflow:hidden}#vst-bar i{display:block;height:100%;background:#3A5292;transition:width .25s}@media (prefers-reduced-motion:reduce){#vst-ring,#vst-bar i{transition:none}#vst-ring{animation:none}}" + "#vst-tip .vst-ck{display:grid;gap:6px;margin-top:14px}#vst-tip .vst-ck p{margin:0 0 2px;font-size:12px;color:#454E63}#vst-tip .vst-ck label{display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid #DFDFDF;border-radius:10px;font-size:14px;color:#1F273F;cursor:pointer}#vst-tip .vst-ck label:has(input:checked){border-color:#80AADC;background:#F4F7FC}#vst-tip .vst-ck input{width:17px;height:17px;accent-color:#1F273F;margin:0;flex:none}#vst-tip .vst-ck small{margin-left:auto;color:#454E63;font-size:12px}#vst-tip .vst-all{display:flex;gap:14px;margin-top:2px}#vst-tip .vst-all button{border:0;background:none;padding:4px 0;color:#3A5292;text-decoration:underline;text-underline-offset:2px;font-size:13px}#vst-tip.vst-card{max-height:calc(100vh - 24px);overflow:auto}html.vst-run [id^=\"vsdg\"]{display:none!important}";
      document.head.appendChild(css);
      dim = document.createElement("div"); dim.id = "vst-dim"; ring = document.createElement("div"); ring.id = "vst-ring";
      tip = document.createElement("div"); tip.id = "vst-tip"; tip.setAttribute("role", "dialog"); tip.setAttribute("aria-live", "polite"); tip.setAttribute("aria-label", "Guided tour");
      tip.addEventListener("change", function (e) { var c = e.target.closest("input[data-c]"); if (!c) return; sel[+c.getAttribute("data-c")] = c.checked; tip._h = ""; paint(); });
      tip.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return; e.stopPropagation();
        var k = b.getAttribute("data-k"), s = STEPS[i];
        if (k === "all" || k === "none") { sel = sel.map(function () { return k === "all"; }); tip._h = ""; paint(); return; }
        if (k === "skip") return stop();
        if (k === "back") return show(Math.max(0, i - 1), true);
        if (k === "go") {
          if (s.end) { stop(); if (window.vsGoDemo) window.vsGoDemo(); return; }
          if (s.start) { if (!sel.some(Boolean)) return; seen = {}; plan(); return show(1); }
          if (s.stay && s._done) return show(i + 1);
          if (s.act && s.until) { if (s._done && !s.stay) return; /* already done: the tour is about to move on by itself */ var met = false; try { met = !!s._acted && s.until(); } catch (x) {} if (met) { if (s.stay) { s._done = true; tip._h = ""; paint(); return; } return show(i + 1); } if (s._acted && Date.now() - s._acted < 4000) return; try { s.act(); } catch (x) {} since = Date.now(); s._acted = since; paint(); return; }
          return show(i + 1);
        }
        if (k === "more") { var pick = [].slice.call(tip.querySelectorAll("input[data-m]:checked")).map(function (c) { return +c.getAttribute("data-m"); }); if (!pick.length) { var bx = tip.querySelector(".vst-more p"); if (bx) bx.textContent = "Tick at least one part first"; return; } sel = CH.map(function (c, k) { return pick.indexOf(k) >= 0; }); plan(); return show(1); }
        if (k === "done") return stop();
        if (k === "again") { STEPS = [START]; return show(0); }
      });
      tip.addEventListener("pointerdown", function (e) { if (e.button > 0 || e.target.closest("button,label,input")) return; var r = tip.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId }; try { tip.setPointerCapture(e.pointerId); } catch (x) {} tip.classList.add("vst-drag"); e.preventDefault(); });
      tip.addEventListener("pointermove", function (e) { if (!drag || e.pointerId !== drag.id) return; var vw = window.innerWidth, vh = window.innerHeight, x = Math.max(8, Math.min(vw - tip.offsetWidth - 8, e.clientX - drag.dx)), y = Math.max(8, Math.min(vh - tip.offsetHeight - 8, e.clientY - drag.dy)); held = { x: x, y: y }; tip.style.left = x + "px"; tip.style.top = y + "px"; });
      var drop = function () { if (!drag) return; try { tip.releasePointerCapture(drag.id); } catch (x) {} drag = null; tip.classList.remove("vst-drag"); };
      tip.addEventListener("pointerup", drop); tip.addEventListener("pointercancel", drop);
      document.addEventListener("keydown", function (e) {
        if (!running) return; if (e.key === "Escape") return stop();
        var tg = e.target, typing = tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable); if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "ArrowRight") { var nb = tip.querySelector('button[data-k="go"]'); if (nb) { e.preventDefault(); nb.click(); } }
        if (e.key === "ArrowLeft") { var bb = tip.querySelector('button[data-k="back"]'); if (bb) { e.preventDefault(); bb.click(); } }
      });
    }
    var seen = {};
    function more() { var rest = CH.map(function (c, k) { return k; }).filter(function (k) { return !seen[k]; }); if (!rest.length) return ""; return '<div class="vst-ck vst-more"><p>Want to see more? Tick the parts you have not seen yet</p>' + rest.map(function (k) { return '<label><input type="checkbox" data-m="' + k + '"><span>' + esc(CH[k]) + "</span><small>" + count(k) + " steps</small></label>"; }).join("") + '<div class="vst-all"><button type="button" data-k="more">Show the parts I ticked</button></div></div>'; }
    function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
    function frameT(fn, s) {
      var f = frame(); if (!f || !f.getClientRects().length) return null;
      var fr = f.getBoundingClientRect(), e = null; try { e = fn(); } catch (x) {}
      if (!e || !e.getClientRects().length) return null;
      if (!found) { found = true; try { var big = e.getBoundingClientRect().height > fr.height * 0.5; e.scrollIntoView({ block: big ? "start" : "center", inline: "nearest" }); } catch (x) {} }
      var r = e.getBoundingClientRect(), L = Math.max(fr.left, fr.left + r.left), T = Math.max(fr.top, fr.top + r.top), R = Math.min(fr.right, fr.left + r.right), B = Math.min(fr.bottom, fr.top + r.bottom);
      if (R - L < 4 || B - T < 4) return null;
      return { el: e, r: { left: L, top: T, width: R - L, height: B - T } };
    }
    function mainT(s) {
      var el = null; try { el = s.sel(); } catch (x) {} if (!el || !el.getClientRects().length) return null;
      if (!found) { found = true; try { el.scrollIntoView({ block: el.getBoundingClientRect().height > window.innerHeight * 0.5 ? "start" : "center", inline: "nearest" }); } catch (x) {} }
      var rr = el.getBoundingClientRect(), vh = window.innerHeight, vw = window.innerWidth;
      var T = Math.max(0, rr.top), B = Math.min(vh, rr.bottom), L = Math.max(0, rr.left), R = Math.min(vw, rr.right); if (B - T < 4 || R - L < 4) return null;
      var ok = function (c) { return !!c && (el.contains(c) || (tip && tip.contains(c)) || (ring && ring.contains(c))); };
      var c = document.elementFromPoint(L + (R - L) / 2, T + Math.min((B - T) / 2, 40));
      if (!ok(c)) { /* the top may sit under a sticky bar: look lower, and start the ring below that bar */
        var cb = c ? c.getBoundingClientRect().bottom : T, hit = false;
        [100, 160, (B - T) / 2].forEach(function (o) { if (!hit && ok(document.elementFromPoint(L + (R - L) / 2, T + Math.min(o, (B - T) / 2)))) hit = true; });
        if (!hit) return null; /* covered or off-screen, such as the sidebar on a phone */
        if (cb > T && cb < B - 40) T = cb;
      }
      return { el: el, r: { left: L, top: T, width: R - L, height: B - T } };
    }
    function target(s) {
      if (s.card) return null;
      var t = s.sel ? mainT(s) : null;
      if (!t && s.fel) t = frameT(s.fel, s);
      if (!t && s.fel2) t = frameT(s.fel2, s);
      return t;
    }
    function count(k) { return ALL.filter(function (z) { return z.ch === k; }).length; }
    function paint() {
      var s = STEPS[i]; if (!s) return;
      var h = host(); if (tip.parentNode !== h) { h.appendChild(dim); h.appendChild(ring); h.appendChild(tip); }
      var waiting = busy || !!(s.until && since && Date.now() - since < 30000);
      var head = s.card ? "" : '<p class="vst-n">' + esc(CH[s.ch] || "") + " · Step " + i + " of " + (STEPS.length - 2) + "</p>";
      if (!s.card && window.__vstHintAt == null) window.__vstHintAt = i; var vh1 = !s.card && window.__vstHintAt === i;
      var html = '<button type="button" id="vst-close" data-k="skip" aria-label="Close the tour" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><span id="vst-grip" class="' + (vh1 ? 'vst-gon' : '') + '" aria-hidden="true" title="Drag to move"></span>' + (vh1 ? '<p id="vst-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V10m0-.500V4.500a1.500 1.500 0 0 1 3 0V10m0-1a1.500 1.500 0 0 1 3 0v4.500a6.500 6.500 0 0 1-6.500 6.500h-.400a6 6 0 0 1-4.600-2.200L4.300 14.800a1.600 1.600 0 0 1 2.300-2.200L9 15V11"/></svg><span>Drag me if I\'m in the way</span></p>' : '') + '<div id="vst-bar"><i style="width:' + Math.round((i + 1) / STEPS.length * 100) + '%"></i></div>' + head + "<h2>" + esc(s.t) + '</h2><p class="vst-x">' + esc(s.x) + "</p>" + (s.list ? '<ul class="vst-l">' + s.list.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" : "") + (waiting ? '<p class="vst-w">' + esc(busy ? "Getting the screen ready" : (s.wait || "One moment")) + "…</p>" : "") +
        (s.start ? '<div class="vst-ck"><p>Choose what to see</p>' + CH.map(function (c, k) { return '<label><input type="checkbox" data-c="' + k + '"' + (sel[k] ? " checked" : "") + "><span>" + esc(c) + "</span><small>" + count(k) + " steps</small></label>"; }).join("") + '<div class="vst-all"><button type="button" data-k="all">Full tour</button><button type="button" data-k="none">Clear</button></div></div>' : "") +
        (s.end ? more() : "") + '<div class="vst-a">' + (i > 0 && !s.end ? '<button type="button" class="vst-q" data-k="skip">End tour</button>' : "") + (s.end ? '<button type="button" data-k="done">Keep exploring</button><button type="button" data-k="again">Replay</button>' : "") + '<span class="vst-sp"></span>' + (i > 1 && !s.end ? '<button type="button" data-k="back">Back</button>' : "") + (waiting ? "" : '<button type="button" class="vst-p" data-k="go"' + (s.start && !sel.some(Boolean) ? " disabled" : "") + ">" + esc(s.stay && s._done ? "Next" : (s.go || "Next")) + "</button>") + "</div>";
      if (tip._h !== html) { tip.innerHTML = html; tip._h = html; }
      tip.className = s.card ? "vst-card" : ""; tip.hidden = false;
      var t = busy ? null : target(s), vw = window.innerWidth, vh = window.innerHeight, tw = tip.offsetWidth, th = tip.offsetHeight;
      if (!t) { ring.hidden = true; dim.hidden = !s.card; if (held) { tip.style.left = Math.max(8, Math.min(vw - tw - 8, held.x)) + "px"; tip.style.top = Math.max(8, Math.min(vh - th - 8, held.y)) + "px"; return; } tip.style.left = Math.max(12, (vw - tw) / 2) + "px"; tip.style.top = Math.max(12, s.card ? (vh - th) / 2 : vh - th - 24) + "px"; return; }
      dim.hidden = true;
      var r = t.r, pad = 6; if (r.height > vh * 0.5) { /* a tall area: ring its top, so the box has room below, and end the ring between lines, never through them */
        var lim = r.top + Math.max(vh * 0.42, vh - r.top - th - 40);
        try { var oy = 0; if (t.el && t.el.ownerDocument !== document) { var fe = typeof frame === "function" ? frame() : null; oy = fe ? fe.getBoundingClientRect().top : 0; }
          var all = t.el ? t.el.querySelectorAll("*") : [];
          for (var pass = 0; pass < 2; pass++) { var moved = false;
            for (var q = 0; q < all.length; q++) { var br = all[q].getBoundingClientRect(); if (!br.height || br.height > 140 || all[q].childElementCount > 2) continue; var tp = br.top + oy, bt = br.bottom + oy;
              if (tp < lim - 2 && bt > lim + 2 && tp > r.top + 40) { lim = tp - 4; moved = true; } }
            if (!moved) break; } } catch (x) {}
        r = { left: r.left, top: r.top, width: r.width, height: Math.max(80, lim - r.top) }; }
      var L = Math.max(4, r.left - pad), T = Math.max(4, r.top - pad), W = Math.min(vw - L - 4, r.width + pad * 2), H = Math.min(vh - T - 4, r.height + pad * 2);
      ring.hidden = false; ring.style.left = L + "px"; ring.style.top = T + "px"; ring.style.width = W + "px"; ring.style.height = H + "px";
      var x = Math.min(vw - tw - 12, Math.max(12, L + W / 2 - tw / 2)), y;
      if (T + H + 12 + th < vh) y = T + H + 12; else if (T - 12 - th > 0) y = T - 12 - th; else { y = vh - th - 16; if (L + W + 12 + tw < vw) { x = L + W + 12; y = Math.max(12, Math.min(vh - th - 12, T)); } else if (L - 12 - tw > 0) { x = L - 12 - tw; y = Math.max(12, Math.min(vh - th - 12, T)); } }
      if (held) { x = Math.max(8, Math.min(vw - tw - 8, held.x)); y = Math.max(8, Math.min(vh - th - 8, held.y)); }
      if (!drag) { tip.style.left = x + "px"; tip.style.top = y + "px"; }
    }
    function tick() {
      var s = STEPS[i]; if (!s || busy) return paint();
      if (s.until && s._acted) { var ok = false; try { ok = s.until(); } catch (x) {} if (ok) { s._acted = 0; s._done = true; since = 0; if (s.after) { try { s.after(); } catch (x) {} } if (s.stay) { found = false; tip._h = ""; } else { var n = i; setTimeout(function () { if (i === n) show(n + 1); }, 700); } } }
      paint();
    }
    async function show(n, back) {
      var prev = STEPS[i]; if (prev && prev.leave) { try { prev.leave(); } catch (x) {} }
      if (n >= STEPS.length) return stop();
      i = n; found = false; since = 0; tip._h = ""; held = null; drag = null;
      var s = STEPS[i]; s._acted = 0; s._done = false; if (!s.card) seen[s.ch] = 1;
      var first = !s.card && (!prev || prev.card || prev.ch !== s.ch);
      if (first && !back && PRE[s.ch]) { busy = true; paint(); try { await PRE[s.ch](); } catch (x) {} busy = false; }
      if (!back && s.enter) { try { s.enter(); } catch (x) {} }
      paint(); var b = tip.querySelector("button.vst-p"); if (b && s.card) b.focus();
    }
    function stop() { document.documentElement.classList.remove("vst-run"); running = false; clearInterval(tm); i = -1; busy = false; if (ring) { ring.hidden = true; tip.hidden = true; dim.hidden = true; } }
    window.vsStartTour = function () {
      var u = null; try { u = JSON.parse(sessionStorage.getItem("verisavo-user") || "null"); } catch (e) {}
      try { sessionStorage.setItem("vs-company-skip", "1"); if (!u || u.role === "scout") sessionStorage.setItem("verisavo-user", JSON.stringify({ name: "Ngozi Adeyemi", email: "ngozi.adeyemi@example.com", organisation: "Sample Foods Ltd", tour: true })); } catch (e) {}
      var begin = function () { build(); document.documentElement.classList.add("vst-run"); running = true; clearInterval(tm); tm = setInterval(tick, 250); STEPS = [START]; i = -1; show(0); };
      if (vaT.getClientRects().length) begin(); else { try { if (window.vaOpen) window.vaOpen(); } catch (e) {} setTimeout(begin, 900); }
    };
    if (want === "1") { var tries = 0; (function go() { if (window.vaOpen || tries++ > 40) window.vsStartTour(); else setTimeout(go, 100); })(); }
  })();
  /* <<< guided tour */

  /* brand mark beside the wordmark */
  var word = side.querySelector(".va-word");
  if (word && !side.querySelector(".vsn-mark")) {
    var bl = document.createElement("span"); bl.className = "vsn-bl";
    bl.innerHTML = '<svg class="vsn-mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1F273F"></rect><path d="M17 19h7.2l7.8 21.5L39.8 19H47L35.6 47h-7.2z" fill="#FFFFFF"></path><circle cx="47" cy="45" r="3.2" fill="#8CA9D0"></circle></svg>';
    word.parentNode.insertBefore(bl, word); bl.appendChild(word);
  }

  /* the grouped navigation replaces Search, Investigations and Company knowledge */
  var nav = document.createElement("nav"); nav.className = "vsn"; nav.id = "vsn"; nav.setAttribute("aria-label", "Workspace");
  nav.innerHTML =
    '<p class="vsn-h">Dashboard</p><ul>' + item("c-overview", "Overview", "grid") + "</ul>" +
    '<p class="vsn-h">Market research</p><ul>' + item("c-surveys", "Investigations", "clip") + item("c-builder", "Create a task", "task") + item("c-billing", "Billing", "card") + "</ul>" +
    '<p class="vsn-h">Intelligence assistance</p><ul>' + item("chat", "Verisavo Assistant", "bot") + '</ul>' +
    '<p class="vsn-h">Simulation</p><ul><li><span class="va-nav vsn-i vsn-soon" aria-disabled="true">' + svg("sim") + '<span>Market Simulator</span><em>Coming soon</em></span></li><li><span class="va-nav vsn-i vsn-soon" aria-disabled="true">' + svg("agents") + '<span>Market Agent</span><em>Coming soon</em></span></li></ul>' +
    '<p class="vsn-h">Company</p><ul><li><button type="button" class="va-nav vsn-i" id="vsn-kb">' + svg("db") + "<span>Knowledge Base</span></button></li></ul>";
  /* Billing lives with the account: it opens from the profile panel, so its sidebar row stays in the page but out of sight */
  (function () { var bb = nav.querySelector('[data-vsn="c-billing"]'), li = bb && bb.closest("li"); if (li) { li.hidden = true; li.style.display = "none"; } })();
  var oldList = side.querySelector(".va-list:not(.va-recent)"), newBtn = document.getElementById("va-new");
  var kb = document.getElementById("kb-nav");
  if (newBtn) newBtn.insertAdjacentElement("afterend", nav); else side.insertBefore(nav, side.firstChild);
  var kbItem = nav.querySelector("#vsn-kb");
  if (kbItem) kbItem.addEventListener("click", function () { if (window.vsKbs && window.vsKbs.manage) window.vsKbs.manage(); else if (window.vsOpenKb) window.vsOpenKb(); });
  if (oldList) oldList.style.display = "none";
  var search = document.getElementById("va-search"); if (search) search.hidden = true;

  /* Company knowledge moves into the account menu so it stays reachable */
  var gm = document.getElementById("va-gear-menu");
  if (kb && gm) {
    kb.className = "vsn-menu"; kb.setAttribute("role", "menuitem"); kb.textContent = "Knowledge Base";
    gm.insertBefore(kb, gm.firstChild);
    kb.addEventListener("click", function () { gm.hidden = true; var g = document.getElementById("va-gear"); if (g) g.setAttribute("aria-expanded", "false"); });
  }

  /* plan line under the name */
  var user = side.querySelector(".va-user");
  if (user) { var sub = user.querySelector(".va-who small"); if (sub) sub.textContent = "Verisavo plan"; }
  if (user) user.style.marginTop = "auto";

  /* which item is current */
  var curHash = "";
  window.addEventListener("message", function (e) {
    if (!e.data) return;
    if (e.data.vs === "inv-hash") { curHash = String(e.data.h || ""); mark(); }
    if (e.data.vs === "back-chat") { closeInv(); closeDrawer(); setTimeout(function () { mark(); var t = document.getElementById("ask") || document.getElementById("va-in"); if (t) t.focus(); }, 30); }
  });
  var frameHash = function () { var f = main.querySelector(".va-inv iframe"); try { var h = f && f.contentWindow ? f.contentWindow.location.hash.slice(1) : ""; return h || curHash; } catch (e) { return curHash; } };
  function mark() {
    var cur = "chat";
    if (main.classList.contains("inv-on")) {
      var h = frameHash();
      cur = /^c-(surveys?|responses)/.test(h) ? "c-surveys" : /^c-builder/.test(h) ? "c-builder" : h === "c-billing" ? "c-billing" : h === "c-overview" || !h ? "c-overview" : "";
    } else if (main.classList.contains("brief-on")) cur = "gaps";
    else if (main.classList.contains("kb-on")) cur = "";
    [].forEach.call(nav.querySelectorAll("[data-vsn]"), function (b) {
      if (b.dataset.vsn === cur) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
  }
  function watchFrame() {
    var f = main.querySelector(".va-inv iframe"); if (!f || f.dataset.vsnWatch) return;
    f.dataset.vsnWatch = "1";
    f.addEventListener("load", function () { mark(); try { f.contentWindow.addEventListener("hashchange", mark); } catch (e) {} });
  }
  new MutationObserver(function () { watchFrame(); mark(); }).observe(main, { attributes: true, attributeFilter: ["class"], childList: true });

  function closeDrawer() { var app = va.querySelector(".va-app"), scrim = document.getElementById("va-scrim"); if (app && app.classList.contains("va-drawer") && scrim) scrim.click(); }
  function closeKb() { [].forEach.call(main.querySelectorAll(":scope > .kb"), function (p) { p.remove(); }); main.classList.remove("kb-on"); }
  function closeBrief() { var bp = document.getElementById("va-brief"); main.classList.remove("brief-on"); if (bp) bp.hidden = true; }
  function closeInv() { window.postMessage({ vs: "close-platform" }, "*"); }

  /* window capture phase: runs before the Assistant's own (document, capture) sidebar handler, so switching views never tears the panel down */
  window.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#vsn [data-vsn]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var k = b.dataset.vsn; closeKb();
    if (k === "gaps") { closeInv(); closeDrawer(); if (window.vsOpenBrief) window.vsOpenBrief("gaps"); setTimeout(mark, 30); return; }
    closeBrief();
    if (k === "chat") { closeInv(); closeDrawer(); setTimeout(function () { mark(); var t = document.getElementById("ask") || document.getElementById("va-in"); if (t) t.focus(); }, 30); return; }
    var f = main.classList.contains("inv-on") && main.querySelector(".va-inv iframe");
    curHash = k;
    if (f && f.src && f.src.indexOf("about:blank") !== 0) {
      /* same page, new fragment: the view changes without reloading (works even when the frame cannot be read) */
      var base = f.src.split("#")[0]; if (f.src !== base + "#" + k) f.src = base + "#" + k; closeDrawer();
    } else if (window.vsInvestigations) window.vsInvestigations(k);
    setTimeout(mark, 30);
  }, true);
  /* Intelligence Gaps page wording matches the sidebar */
  var bp0 = document.getElementById("va-brief");
  window.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#va-brief [data-gaps-close]")) { e.stopPropagation(); closeBrief(); setTimeout(mark, 30); var i = document.getElementById("ask") || document.getElementById("va-in"); if (i) i.focus(); } }, true);
  /* On the Intelligence Gaps page: Investigate this gap opens Set up a task with the gap filled in; the other links go to the current views */
  window.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest || !t.closest("#va-brief")) return;
    var an = t.closest(".vs-an[data-gap]"), to = t.closest("[data-to]");
    var bp = document.getElementById("va-brief"); if (!bp || bp.hidden) return;
    var gapView = !!bp.querySelector(".vs-gap, .vs-empty") && !bp.querySelector(".vb-card");
    if (!gapView || (!an && !to)) return;
    var dest = an ? "c-builder" : to.dataset.to === "new" ? "c-builder" : to.dataset.to === "home" ? "c-surveys" : "";
    if (!dest) return;
    e.preventDefault(); e.stopPropagation();
    var gap = "", ctx = null;
    if (an) { var li = an.closest(".vs-gap"), h = li && li.querySelector(".vs-gap-h"); gap = h ? h.textContent.trim() : ""; try { ctx = an.dataset.gapCtx ? JSON.parse(an.dataset.gapCtx) : null; } catch (er) { ctx = null; } }
    closeBrief(); curHash = dest;
    if (window.vsInvestigations) window.vsInvestigations(dest, gap, ctx);
    setTimeout(mark, 30);
  }, true);
  mark();
  /* the navigation and Recent scroll on their own; the logo, New question and the account stay put */
  (function () {
    var side = va.querySelector(".va-side"), first = side && side.querySelector("#vsn"); if (!side || !first || side.querySelector(".vsn-scroll")) return;
    var w = document.createElement("div"); w.className = "vsn-scroll"; side.insertBefore(w, first);
    var n = w.nextSibling; while (n && !(n.classList && n.classList.contains("va-user"))) { var nx = n.nextSibling; w.appendChild(n); n = nx; }
    var edge = function () { w.classList.toggle("vsn-shadow-t", w.scrollTop > 2); w.classList.toggle("vsn-shadow-b", w.scrollTop + w.clientHeight < w.scrollHeight - 2); };
    w.addEventListener("scroll", edge, { passive: true }); window.addEventListener("resize", edge);
    if (window.MutationObserver) new MutationObserver(edge).observe(w, { childList: true, subtree: true });
    edge();
  })();
})();
/* <<< assistant sidenav v1 */
}
