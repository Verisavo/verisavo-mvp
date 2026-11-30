/* Desktop top navigation: on computers the menu items sit in the header (Product, Resources, Community, Company, Docs, Request a demo)
   instead of behind the Menu button. Phones and tablets keep the Menu button. Built from the site menu, so both stay in step. */
(function () {
  if (window.__vsTopNav) return; window.__vsTopNav = 1;
  var MQ = "(min-width: 1024px)";
  var css = '@media ' + MQ + '{' +
    'html body header.top .vs-tn{display:flex;align-items:center;gap:4px;margin:0 auto;font:500 15px/1 "Inter","Inter Fallback","Red Hat Text",-apple-system,sans-serif;letter-spacing:-.005em}' +
    'html body header.top .vs-tn>.vs-tn-i{position:relative}' +
    'html body header.top .vs-tn .vs-tn-t{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;transition:background-color .15s ease}' +
    'html body header.top .vs-tn .vs-tn-t:hover,html body header.top .vs-tn>.vs-tn-i.open>.vs-tn-t{background:rgba(31,39,63,.06)}' +
    'html body header.top .vs-tn .vs-tn-t:focus-visible{outline:2px solid #80AADC;outline-offset:2px}' +
    'html body header.top .vs-tn .vs-tn-t svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s ease;opacity:.75}' +
    'html body header.top .vs-tn>.vs-tn-i.open>.vs-tn-t svg{transform:rotate(180deg)}' +
    'html body header.top .vs-tn .vs-tn-dd{position:absolute;top:calc(100% + 8px);left:50%;min-width:220px;padding:8px;margin:0;list-style:none;background:#fff;border:1px solid #DFDFDF;border-radius:14px;box-shadow:0 18px 40px -18px rgba(31,39,63,.35),0 2px 6px rgba(31,39,63,.06);opacity:0;visibility:hidden;transform:translate(-50%,-4px);transition:opacity .16s ease,transform .16s ease,visibility 0s .16s;z-index:60}' +
    'html body header.top .vs-tn>.vs-tn-i.open>.vs-tn-dd{opacity:1;visibility:visible;transform:translate(-50%,0);transition:opacity .16s ease,transform .16s ease,visibility 0s}' +
    'html body header.top .vs-tn .vs-tn-dd button{display:block;width:100%;padding:11px 14px;border:0;border-radius:9px;background:none;text-align:left;font:500 15px/1.2 "Inter","Inter Fallback","Red Hat Text",-apple-system,sans-serif;color:#1F273F;cursor:pointer}' +
    'html body header.top .vs-tn .vs-tn-dd button:hover,html body header.top .vs-tn .vs-tn-dd button:focus-visible{background:#EEF1F6;outline:none}' +
    'html body header.top .vs-tn-cta:not(#a#b#c#d#e#f#g#h#i#j#k#l#m#n#o#p#q#r#s#t){display:inline-flex!important;align-items:center;height:40px;padding:0 18px;border:0;border-radius:999px;background:#1F273F!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:none!important;font:600 14.5px/1 "Inter","Inter Fallback","Red Hat Text",-apple-system,sans-serif;cursor:pointer;white-space:nowrap;transition:background-color .15s ease}' +
    'html body header.top.vs-tn-dark .vs-tn-cta:not(#a#b#c#d#e#f#g#h#i#j#k#l#m#n#o#p#q#r#s#t#u){background:#fff!important;color:#1F273F!important;-webkit-text-fill-color:#1F273F!important}html body header.top.vs-tn-dark .vs-tn .vs-tn-t:hover,html body header.top.vs-tn-dark .vs-tn>.vs-tn-i.open>.vs-tn-t{background:rgba(255,255,255,.12)}'+'html body header.top .vs-tn-cta:hover:not(#a#b#c#d#e#f#g#h#i#j#k#l#m#n#o#p#q#r#s#t){background:#3A5292!important}' +
    'html body header.top :is(#menu-btn,#vmenu-btn):not(#a#b#c#d#e#f#g#h#i#j#k#l#m#n#o#p#q#r#s#t){display:none!important}' +
    '}' +
    '@media not all and ' + MQ + '{html body header.top .vs-tn,html body header.top .vs-tn-cta{display:none!important}}' +
    '@media (prefers-reduced-motion:reduce){html body header.top .vs-tn *{transition:none!important}}';
  var CHEV = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';

  function build() {
    var top = document.querySelector("header.top"), menu = document.getElementById("menu") || document.getElementById("vmenu");
    if (!top || !menu || top.querySelector(".vs-tn")) return !!(top && top.querySelector(".vs-tn"));
    var big = menu.querySelector(".mnav-big");
    if (!big || !big.querySelector(".rm-head, .cmu-head, .cmn-head") || !big.querySelector(".mol-demo")) return false;
    if (!document.getElementById("vs-tn-css")) { var st = document.createElement("style"); st.id = "vs-tn-css"; st.textContent = css; document.head.appendChild(st); }
    var nav = document.createElement("nav"); nav.className = "vs-tn"; nav.setAttribute("aria-label", "Main");
    var demo = null, n = 0;
    Array.prototype.forEach.call(big.children, function (li) {
      if (li.classList.contains("mol-contact") || li.querySelector('[data-page="contact"], a[href$="#contact"]')) return;
      if (li.classList.contains("mol-demo")) { demo = li.querySelector("button"); return; }
      var head = li.querySelector(":scope > button[aria-controls]"), a = li.querySelector(":scope > a"), sub = li.querySelector(":scope > ul");
      var item = document.createElement("div"); item.className = "vs-tn-i";
      if (!a && !sub && li.querySelector(":scope > button")) {
        var ob0 = li.querySelector(":scope > button"), pb = document.createElement("button"); pb.type = "button"; pb.className = "vs-tn-t"; pb.textContent = ob0.textContent.trim();
        pb.addEventListener("click", function () { closeAll(); ob0.click(); setTimeout(closeMenu, 0); }); item.appendChild(pb);
      } else if (a) {
        var l = document.createElement("a"); l.className = "vs-tn-t"; l.href = a.getAttribute("href"); l.textContent = a.textContent.trim(); item.appendChild(l);
      } else if (head && sub) {
        var id = "vs-tn-dd-" + (n++);
        var b = document.createElement("button"); b.type = "button"; b.className = "vs-tn-t"; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", id);
        b.innerHTML = '<span></span>' + CHEV; b.firstChild.textContent = head.textContent.trim(); item.appendChild(b);
        var dd = document.createElement("ul"); dd.className = "vs-tn-dd"; dd.id = id;
        Array.prototype.forEach.call(sub.querySelectorAll("button"), function (ob) {
          var x = document.createElement("li"), c = document.createElement("button"); c.type = "button"; c.textContent = ob.textContent.trim();
          c.addEventListener("click", function () { closeAll(); ob.click(); setTimeout(closeMenu, 0); });
          x.appendChild(c); dd.appendChild(x);
        });
        item.appendChild(dd);
        var t = null;
        item.addEventListener("mouseenter", function () { clearTimeout(t); open(item); });
        item.addEventListener("mouseleave", function () { t = setTimeout(function () { shut(item); }, 140); });
        b.addEventListener("click", function () { item.classList.contains("open") ? shut(item) : open(item); });
      } else return;
      nav.appendChild(item);
    });
    var logo = top.querySelector(".logo"); logo.insertAdjacentElement("afterend", nav);
    if (demo) {
      var cta = document.createElement("button"); cta.type = "button"; cta.className = "vs-tn-cta"; cta.textContent = demo.textContent.trim() || "Request a demo";
      cta.addEventListener("click", function () { closeAll(); demo.click(); setTimeout(closeMenu, 0); });
      var pill = top.querySelector(".pill, .nav-cta"); (pill || top).insertBefore(cta, pill ? pill.firstChild : null);
    }
    return true;
  }
  function open(item) { closeAll(item); item.classList.add("open"); var b = item.querySelector(".vs-tn-t"); if (b) b.setAttribute("aria-expanded", "true"); }
  function shut(item) { item.classList.remove("open"); var b = item.querySelector(".vs-tn-t"); if (b && b.hasAttribute("aria-expanded")) b.setAttribute("aria-expanded", "false"); }
  function closeAll(except) { Array.prototype.forEach.call(document.querySelectorAll("header.top .vs-tn-i.open"), function (i) { if (i !== except) shut(i); }); }
  function closeMenu() {
    var m = document.getElementById("menu") || document.getElementById("vmenu"), mb = document.getElementById("menu-btn") || document.getElementById("vmenu-btn");
    if (m && mb && (mb.getAttribute("aria-expanded") === "true" || m.classList.contains("open"))) mb.click();
  }
  document.addEventListener("click", function (e) { if (!(e.target.closest && e.target.closest(".vs-tn"))) closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
  /* build once the menu is ready, rebuild if the header is replaced, and follow the header's own text colour (it changes on dark pages) */
  var tick = function () { build(); var top = document.querySelector("header.top"), nav = top && top.querySelector(".vs-tn"), logo = top && top.querySelector(".logo"); if (nav && logo) { var c = getComputedStyle(logo).color; if (nav.style.color !== c) nav.style.color = c; var m = c.match(/\d+/g) || [0, 0, 0], dark = (+m[0] * .2126 + +m[1] * .7152 + +m[2] * .0722) > 160; top.classList.toggle("vs-tn-dark", dark); } };
  tick(); setInterval(tick, 400);
})();
