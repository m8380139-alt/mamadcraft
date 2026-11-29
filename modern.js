// MamadCraft modern layer: ورود تدریجی بخش‌ها + سایهٔ نوار بالا
(function () {
  try {
    var bar = document.querySelector(".topbar");
    if (bar) {
      var onScroll = function () { bar.classList.toggle("is-scrolled", window.scrollY > 20); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    var hero = document.querySelector(".hero");
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        hero.classList.toggle("mc-paused", !entries[entries.length - 1].isIntersecting);
      }).observe(hero);
    }
    if (!("IntersectionObserver" in window) ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;

    var sel = ".section-kicker,.section-heading,.feature-line,.gallery-item,.aparat-section,.capes-title,.capes-tabs,.dl-logo";
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("mc-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -4% 0px" });
    // محافظ: اگه چیزی به هر دلیل (مثلاً اسکرول افقی) ظاهر نشد، بعد از چند ثانیه نشونش بده
    setTimeout(function () {
      document.querySelectorAll(".mc-reveal:not(.mc-in)").forEach(function (el) { el.classList.add("mc-in"); });
    }, 3500);

    var seen = new WeakSet();
    function scan(root) {
      var i = 0;
      (root || document).querySelectorAll(sel).forEach(function (el) {
        if (seen.has(el)) return;
        seen.add(el);
        el.style.setProperty("--d", (i++ % 4) * 0.08 + "s");
        el.classList.add("mc-reveal");
        io.observe(el);
      });
    }
    scan();
    // کارت‌های کیپ بعد از لود داده‌ها ساخته می‌شن
    var mo = new MutationObserver(function () {
      document.querySelectorAll(".cape-card,.coll-card").forEach(function (el) {
        if (seen.has(el)) return;
        seen.add(el); el.classList.add("mc-reveal"); io.observe(el);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  } catch (e) { /* ظاهر اختیاریه؛ نباید سایت رو خراب کنه */ }
})();

// نمایشگر FPS گوشهٔ بالای صفحه (هر ثانیه یک‌بار به‌روز می‌شود)
(function () {
  var el = document.createElement("div");
  el.className = "fps-meter";
  el.setAttribute("aria-hidden", "true");
  el.textContent = "FPS --";
  document.body.appendChild(el);
  var frames = 0, start = 0;
  function tick(now) {
    if (!start) { start = now; }
    else {
      frames++;
      var passed = now - start;
      if (passed >= 1000) {
        // وقفهٔ طولانی (مثلاً برگشتن از تب دیگر) حساب نمی‌شود
        if (passed < 2000) el.textContent = "FPS " + Math.round(frames * 1000 / passed);
        frames = 0; start = now;
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// موقع اسکرول، انیمیشن‌های تزئینی چند لحظه مکث می‌کنند تا اسکرول روان‌تر شود
(function () {
  var root = document.documentElement, timer = 0;
  window.addEventListener("scroll", function () {
    if (!timer) root.classList.add("mc-scrolling");
    clearTimeout(timer);
    timer = setTimeout(function () { root.classList.remove("mc-scrolling"); timer = 0; }, 180);
  }, { passive: true });
})();
