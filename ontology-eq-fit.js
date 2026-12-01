/* Scale a typeset core equation down so it stays on one line and fits its box.
   Other equations keep their normal display size. On very narrow screens, a
   horizontal scrollbar is left if further shrinking would make the math too small. */
(function () {
  var MOBILE = "(max-width: 699px)";
  var MIN_MOBILE_SCALE = 0.72;
  var BASE_EM = 1.5;

  function availableWidth(block) {
    var style = window.getComputedStyle(block);
    var pad =
      (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
    return block.clientWidth - pad;
  }

  function mathWidth(block) {
    var el = block.querySelector(".katex") || block.querySelector(".katex-html");
    if (!el) return 0;
    var rect = el.getBoundingClientRect().width;
    return Math.max(el.scrollWidth, rect);
  }

  function fitBlock(block) {
    var katexEl = block.querySelector(".katex");
    if (!katexEl) return;

    block.classList.remove("is-fitted");
    katexEl.style.fontSize = "";

    var avail = availableWidth(block);
    var need = mathWidth(block);
    if (avail <= 0) return;
    if (need <= avail + 0.5) {
      block.classList.add("is-fitted");
      return;
    }

    var scale = avail / need;
    var mobile = window.matchMedia(MOBILE).matches;
    if (mobile && scale < MIN_MOBILE_SCALE) {
      katexEl.style.fontSize = BASE_EM * MIN_MOBILE_SCALE + "em";
      return;
    }

    for (var i = 0; i < 4; i++) {
      katexEl.style.fontSize = BASE_EM * scale + "em";
      need = mathWidth(block);
      if (need <= avail + 0.5) break;
      scale *= avail / need;
    }
    if (mathWidth(block) <= avail + 1) block.classList.add("is-fitted");
  }

  function fitAll() {
    var blocks = document.querySelectorAll(".equation-block.is-typeset");
    for (var i = 0; i < blocks.length; i++) fitBlock(blocks[i]);
  }

  var frame = null;
  function onResize() {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fitAll);
  }

  function start() {
    fitAll();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
  window.addEventListener("resize", onResize);
})();
