/* Storm Theory reading room — shared engine for every volume. */
(function () {
  "use strict";
  var root = document.documentElement;
  var body = document.body;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- math ---------- */
  function renderMath() {
    if (!window.katex) return;
    var opts = { throwOnError: false, errorColor: "#cc0000", strict: "ignore", trust: false };
    document.querySelectorAll(".math-inline").forEach(function (el) {
      if (el.dataset.rendered) return;
      katex.render(el.textContent, el, Object.assign({ displayMode: false }, opts));
      el.dataset.rendered = "1";
    });
    document.querySelectorAll(".math-display").forEach(function (el) {
      if (el.dataset.rendered) return;
      katex.render(el.textContent, el, Object.assign({ displayMode: true }, opts));
      el.dataset.rendered = "1";
    });
  }


  /* ---------- display-equation auto-fit ----------
     Wide display equations are scaled down so they fit the reading column
     instead of scrolling sideways. On narrow (mobile) screens the scale never
     drops below FIT_MIN_MOBILE, so extreme equations stay legible and fall back
     to smooth sideways scrolling inside their own box only if still too wide. */
  var FIT_MIN_MOBILE = 0.64;
  var FIT_MOBILE_MQ = "(max-width: 699px)";
  function eqAvail(block) {
    var st = window.getComputedStyle(block);
    return block.clientWidth - (parseFloat(st.paddingLeft) || 0) - (parseFloat(st.paddingRight) || 0);
  }
  function eqNeed(k) { return k.scrollWidth; }
  function fitEquation(block) {
    var k = block.querySelector(".katex-display > .katex") || block.querySelector(".katex");
    if (!k) return;
    k.style.fontSize = "";
    block.classList.remove("eq-fitted", "eq-scroll");
    block.removeAttribute("data-fit-scale");
    var avail = eqAvail(block);
    if (avail <= 0) return; /* not laid out / hidden */
    var need = eqNeed(k);
    if (need <= avail + 1) { block.classList.add("eq-fitted"); return; }
    var base = parseFloat(window.getComputedStyle(k).fontSize);
    if (!base) return;
    var scale = avail / need;
    if (window.matchMedia(FIT_MOBILE_MQ).matches && scale < FIT_MIN_MOBILE) {
      k.style.fontSize = (base * FIT_MIN_MOBILE).toFixed(3) + "px";
      block.setAttribute("data-fit-scale", FIT_MIN_MOBILE.toFixed(3));
      block.classList.add(block.scrollWidth <= block.clientWidth + 1 ? "eq-fitted" : "eq-scroll");
      return;
    }
    for (var i = 0; i < 6; i++) {
      k.style.fontSize = (base * scale).toFixed(3) + "px";
      need = eqNeed(k);
      if (need <= avail) break;
      scale *= (avail - 1) / need;
    }
    block.setAttribute("data-fit-scale", scale.toFixed(3));
    block.classList.add(block.scrollWidth <= block.clientWidth + 1 ? "eq-fitted" : "eq-scroll");
  }
  function fitAllEquations() {
    var blocks = document.querySelectorAll(".equation");
    for (var i = 0; i < blocks.length; i++) fitEquation(blocks[i]);
  }
  var fitRaf = null, fitLate = null;
  function scheduleFit(laterMs) {
    if (fitRaf) cancelAnimationFrame(fitRaf);
    fitRaf = requestAnimationFrame(function () { fitRaf = null; fitAllEquations(); });
    if (laterMs) { clearTimeout(fitLate); fitLate = setTimeout(fitAllEquations, laterMs); }
  }
  var fitResizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(fitResizeTimer);
    fitResizeTimer = setTimeout(function () { scheduleFit(0); }, 120);
  });
  window.addEventListener("orientationchange", function () { scheduleFit(250); });

  /* ---------- theme ---------- */
  var themeBtns = document.querySelectorAll("[data-theme-set]");
  function setTheme(t) {
    if (!/^(obsidian|paper|sepia)$/.test(t)) t = "paper";
    root.setAttribute("data-theme", t);
    store.set("st-reader-theme", t);
    themeBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.themeSet === t ? "true" : "false"); });
  }
  themeBtns.forEach(function (b) { b.addEventListener("click", function () { setTheme(b.dataset.themeSet); }); });
  setTheme(root.getAttribute("data-theme") || "paper");

  /* ---------- text size ---------- */
  var MIN = 0, MAX = 5;
  function setSize(n) {
    n = Math.max(MIN, Math.min(MAX, n));
    root.setAttribute("data-size", String(n));
    store.set("st-reader-size", String(n));
    closePop();
    scheduleFit(0);
  }
  function curSize() { var n = parseInt(root.getAttribute("data-size"), 10); return isNaN(n) ? 1 : n; }
  document.querySelectorAll("[data-size-step]").forEach(function (b) {
    b.addEventListener("click", function () {
      var step = parseInt(b.dataset.sizeStep, 10);
      setSize(step === 0 ? 1 : curSize() + step);
    });
  });
  setSize(curSize());

  /* ---------- contents drawer ---------- */
  var tocToggle = document.getElementById("toc-toggle");
  var scrim = document.getElementById("toc-scrim");
  function narrow() { return window.matchMedia("(max-width: 1024px)").matches; }
  function setToc(open) {
    body.classList.toggle("toc-open", open);
    tocToggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (scrim) scrim.hidden = !(open && narrow());
    store.set("st-reader-toc", open ? "1" : "0");
  }
  var savedToc = store.get("st-reader-toc");
  setToc(narrow() ? false : savedToc !== "0");
  tocToggle.addEventListener("click", function () { setToc(!body.classList.contains("toc-open")); });
  tocToggle.addEventListener("click", function () { scheduleFit(360); });
  if (scrim) scrim.addEventListener("click", function () { scheduleFit(360); });
  if (scrim) scrim.addEventListener("click", function () { setToc(false); });
  document.querySelectorAll(".toc a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (narrow()) setToc(false);
      var href = a.getAttribute("href") || "";
      if (href.charAt(0) === "#") {
        var el = document.getElementById(decodeURIComponent(href.slice(1)));
        if (el && Math.abs(el.getBoundingClientRect().top) > 3000) {
          e.preventDefault();
          history.pushState(null, "", href);
          el.scrollIntoView({ behavior: "instant", block: "start" });
          onScroll();
        }
      }
    });
  });
  window.addEventListener("resize", function () { if (scrim) scrim.hidden = !(body.classList.contains("toc-open") && narrow()); });

  /* ---------- progress + active section ---------- */
  var bar = document.getElementById("progress-bar");
  var sections = Array.prototype.slice.call(document.querySelectorAll("section.chapter"));
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc-list > li > a[data-target]"));
  var topSec = document.getElementById("topbar-section");
  var ticking = false;
  function labelFor(slug) {
    var a = tocLinks.filter(function (x) { return x.dataset.target === slug; })[0];
    return a ? a.textContent : "";
  }
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
    var y = window.scrollY + 120;
    var active = null;
    sections.forEach(function (s) { if (s.offsetTop <= y) active = s; });
    var slug = active ? active.dataset.slug : null;
    tocLinks.forEach(function (a) {
      var on = a.dataset.target === slug;
      a.classList.toggle("active", on);
      a.parentElement.classList.toggle("current", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (topSec) topSec.textContent = slug ? labelFor(slug) : "";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- pager ---------- */
  sections.forEach(function (s, i) {
    var nav = s.querySelector(".pager");
    if (!nav) return;
    var prev = sections[i - 1], next = sections[i + 1];
    var h = "";
    if (prev) h += '<a class="prev" href="#' + prev.id + '"><small>← Previous</small>' + escapeHtml(labelFor(prev.dataset.slug)) + "</a>";
    if (next) h += '<a class="next" href="#' + next.id + '"><small>Next →</small>' + escapeHtml(labelFor(next.dataset.slug)) + "</a>";
    nav.innerHTML = h;
    if (!h) nav.remove();
  });
  function escapeHtml(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- footnote popovers ---------- */
  var pop = document.getElementById("fn-pop");
  var popNum = document.getElementById("fn-pop-num");
  var popBody = document.getElementById("fn-pop-body");
  var popAll = document.getElementById("fn-pop-all");
  var popClose = document.getElementById("fn-pop-close");
  var currentRef = null;
  var popLock = false;

  function closePop() {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    if (currentRef) { currentRef.classList.remove("open"); currentRef.setAttribute("aria-expanded", "false"); }
    currentRef = null;
  }
  function openPop(ref) {
    var id = ref.dataset.fn;
    var li = document.getElementById("fn-" + id);
    if (!li) return;
    if (currentRef === ref) { closePop(); return; }
    closePop();
    var src = li.querySelector(".note-body");
    popBody.innerHTML = src ? src.innerHTML : "";
    popNum.textContent = "Note " + id;
    var details = li.closest("details");
    if (details) {
      popAll.hidden = false;
      popAll.onclick = function () { details.open = true; closePop(); };
      popAll.setAttribute("href", "#fn-" + id);
    } else {
      popAll.hidden = true;
    }
    pop.hidden = false;
    currentRef = ref;
    popLock = true;
    setTimeout(function () { popLock = false; }, 900);
    ref.classList.add("open");
    ref.setAttribute("aria-expanded", "true");
    positionPop(ref);
  }
  function positionPop(ref) {
    var r = ref.getBoundingClientRect();
    var sx = window.scrollX, sy = window.scrollY;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    var left = r.left + sx + r.width / 2 - pw / 2;
    left = Math.max(sx + 12, Math.min(left, sx + vw - pw - 12));
    var top = r.bottom + sy + 10;
    if (r.bottom + 10 + ph > vh - 12 && r.top - ph - 10 > 64) top = r.top + sy - ph - 10;
    if (ph > vh - 80) { pop.style.maxHeight = (vh - 80) + "px"; pop.style.overflowY = "auto"; }
    else { pop.style.maxHeight = ""; pop.style.overflowY = ""; }
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
  }
  document.addEventListener("click", function (e) {
    var ref = e.target.closest && e.target.closest("a.fn-ref");
    if (ref) {
      e.preventDefault();
      openPop(ref);
      return;
    }
    if (pop && !pop.hidden && !pop.contains(e.target)) closePop();
  });
  if (popClose) popClose.addEventListener("click", function () { var r = currentRef; closePop(); if (r) r.focus(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (pop && !pop.hidden) { var r = currentRef; closePop(); if (r) r.focus(); }
      else if (narrow() && body.classList.contains("toc-open")) setToc(false);
    }
  });
  window.addEventListener("resize", function () { if (currentRef) positionPop(currentRef); });
  window.addEventListener("scroll", function () {
    if (!currentRef || popLock) return;
    var r = currentRef.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) closePop();
  }, { passive: true });

  /* open the notes list when arriving via #fn-N */
  function openTargetNotes() {
    var h = location.hash;
    if (/^#fn-\d+$/.test(h)) {
      var li = document.querySelector(h);
      if (li) { var d = li.closest("details"); if (d) d.open = true; li.scrollIntoView(); }
    }
  }
  window.addEventListener("hashchange", openTargetNotes);

  function jumpToHash() {
    var h = location.hash;
    if (!h || h.length < 2) return;
    var el = document.getElementById(decodeURIComponent(h.slice(1)));
    if (el) {
      el.scrollIntoView({ behavior: "instant", block: "start" });
      onScroll();
    }
  }

  function init() {
    renderMath();
    fitAllEquations();
    jumpToHash();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitAllEquations(); jumpToHash(); });
    window.addEventListener("load", function () { fitAllEquations(); });
    onScroll();
    openTargetNotes();
    document.documentElement.dataset.readerReady = "1";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
