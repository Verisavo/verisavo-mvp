// Homepage: workflow explainer (six steps, autoplay while in view)
export default function initWorkflow() {
/* >>> workflow explainer */
(function () {
  /* Workflow explainer: six steps play in turn while the window is in view. A cursor shows where a person would act.
     Clicking a step in the sidebar jumps to it. */
  var root = document.getElementById("workflow"); if (!root || root.__wf) return; root.__wf = 1;
  var main = root.querySelector(".wf-main"), cur = root.querySelector(".wf-cur");
  var btns = [].slice.call(root.querySelectorAll(".wf-side button")), scs = [].slice.call(root.querySelectorAll(".wf-sc"));
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var Q = "Why are our cooking oil sales slowing in Accra?";
  var DUR = [7800, 3800, 5000, 4600, 5200, 4000];
  var NAR = ["", "", "", "", "", ""];
  var nar = root.querySelector(".wf-nar"), prog = [].slice.call(root.querySelectorAll(".wf-prog li"));
  var FOCUS = [null, null, null, null, null, null];
  var run = 0, cur_i = 0, vis = false, timers = [], paused = reduced;
  /* playback is optional: a visible control pauses and resumes the steps */
  var pb = document.createElement("button"); pb.type = "button"; pb.className = "wf-play";
  var setPb = function () { pb.textContent = paused ? "Play steps" : "Pause steps"; pb.setAttribute("aria-pressed", String(!paused)); };
  setPb(); pb.addEventListener("click", function () { paused = !paused; setPb(); show(cur_i, !paused); });
  /* the play/pause control is kept off the page */
  var later = function (ms, fn, id) { timers.push(setTimeout(function () { if (id === run) fn(); }, ms)); };
  function point(sel, scene, id, click, then) {
    var t = scene.querySelector(sel); if (!t || !cur) return; t.classList.add("wf-lift");
    var m = main.getBoundingClientRect(), r = t.getBoundingClientRect();
    cur.style.setProperty("--cx", (r.left - m.left + Math.min(r.width * .55, 90)) + "px");
    cur.style.setProperty("--cy", (r.top - m.top + r.height * .55) + "px");
    cur.classList.add("on");
    if (click) later(520, function () { cur.classList.add("tap"); t.classList.add("tap"); later(160, function () { cur.classList.remove("tap"); t.classList.remove("tap"); if (then) then(t); }, id); }, id);
  }
  function count(scene, id) {
    [].forEach.call(scene.querySelectorAll(".wf-n"), function (n) {
      var to = +n.dataset.to, t0 = null;
      if (reduced) { n.textContent = to; return; }
      var step = function (ts) { if (id !== run) return; if (!t0) t0 = ts; var k = Math.min(1, (ts - t0 - 300) / 1600); n.textContent = Math.max(0, Math.round(to * k)); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function show(i, auto) {
    timers.forEach(clearTimeout); timers = []; var id = ++run; cur_i = i;
    btns.forEach(function (b, k) { b.classList.toggle("past", k < i); b.classList.toggle("on", k === i); if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    scs.forEach(function (s, k) { s.classList.toggle("on", k === i); s.classList.remove("go", "asked", "out"); [].forEach.call(s.querySelectorAll(".wf-pop, .wf-lift"), function (x) { x.classList.remove("wf-pop", "wf-lift"); }); });
    main.classList.remove("pop");
    var sc = scs[i]; cur.classList.remove("on");
    var cc = root.querySelector(".wf-cur-c"), bc = btns[i].querySelector(".wf-bc"); if (cc && bc) cc.textContent = bc.textContent;
    if (nar) { nar.querySelector(".wf-nn").textContent = "0" + (i + 1); nar.querySelector(".wf-nt").textContent = (btns[i].querySelector(".wf-bl") || btns[i]).textContent.trim(); nar.querySelector(".wf-nd").textContent = NAR[i]; }
    
    if (prog[i]) { prog[i].style.setProperty("--t", (vis && auto !== false && !reduced ? DUR[i] : 0) + "ms"); requestAnimationFrame(function () { requestAnimationFrame(function () { if (id === run) prog[i].className = "on"; }); }); }
    [].forEach.call(sc.querySelectorAll(".wf-n"), function (n) { n.textContent = "0"; });
    var inv = sc.querySelector(".wf-inv"), gopt = sc.querySelector(".wf-gopt"); if (inv) inv.classList.remove("done", "en"); if (gopt) gopt.classList.remove("on");
    var typed = sc.querySelector(".wf-typed");
    if (typed) typed.textContent = Q;   /* shown in full; step 1 types it out below */
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (id === run) sc.classList.add("go"); }); });
    if (reduced) { if (i === 0) { sc.classList.add("asked"); var rc = sc.querySelector(".wfc"); if (rc) rc.classList.add("ty", "s1", "s2", "s3", "s4"); } if (gopt) gopt.classList.add("on"); if (inv) inv.classList.add("en", "done"); count(sc, id); return; }
    /* zoom in on the part that matters, then back out before the next step */
    /* the part being talked about pops out; everything else fades back */
    later(450, function () { var f = FOCUS[i] && sc.querySelector(FOCUS[i]); if (!f) return; var mw = main.clientWidth; f.style.setProperty("--ps", Math.max(1.02, Math.min(1.08, (mw - 20) / f.offsetWidth)).toFixed(3)); f.classList.add("wf-pop"); main.classList.add("pop"); }, id);
    later(DUR[i] - 700, function () { main.classList.remove("pop"); [].forEach.call(sc.querySelectorAll(".wf-pop"), function (x) { x.classList.remove("wf-pop"); }); cur.classList.remove("on"); }, id);
    /* Ask a question: type it, send it, think, then answer with a chart */
    if (i === 0) {
      var chat = sc.querySelector(".wfc"); if (chat) chat.className = "wfc"; if (typed) typed.textContent = "";
      for (var t = 1; t <= Q.length; t++) (function (t) { later(350 + t * 30, function () { typed.textContent = Q.slice(0, t); if (t === 1) chat.classList.add("ty"); }, id); })(t);
      later(450 + Q.length * 30, function () { point(".wfc-send", sc, id, true, function () { cur.classList.remove("on"); chat.classList.add("s1"); later(1100, function () { chat.classList.add("s2"); }, id); later(1500, function () { chat.classList.add("s3"); }, id); later(3100, function () { chat.classList.add("s4"); }, id); }); }, id);
    }
    /* Market Understanding: tick the unknown, then set up a task from it, as in the Assistant */
    if (i === 2) { later(900, function () { point(".wf-gq", sc, id, true, function () { gopt.classList.add("on"); inv.classList.add("en"); }); }, id); later(2000, function () { point(".wf-inv", sc, id, true, function (t) { t.classList.add("done"); }); }, id); }
    if (i === 3) count(sc, id);
    if (i === 4) count(sc, id);
    if (i === 5) later(1000, function () { point(".wf-new", sc, id, true); }, id);
    var side = btns[i]; if (side && side.parentNode.scrollWidth > side.parentNode.clientWidth) side.parentNode.scrollTo({ left: side.offsetLeft - 10, behavior: "smooth" });
    if (auto !== false && vis && !paused) { later(DUR[i] - 450, function () { sc.classList.add("out"); }, id); later(DUR[i], function () { show((i + 1) % scs.length); }, id); }
  }
  btns.forEach(function (b, k) { b.addEventListener("click", function () { paused = true; setPb(); show(k, false); }); });
  show(0, false);
  if (!("IntersectionObserver" in window)) { vis = true; show(0); return; }
  new IntersectionObserver(function (es) {
    var v = es[0].isIntersecting;
    if (v && !vis) { vis = true; show(cur_i); }
    else if (!v && vis) { vis = false; timers.forEach(clearTimeout); timers = []; run++; }
  }, { threshold: .3 }).observe(root.querySelector(".wf-win"));
})();
/* <<< workflow explainer */
}
