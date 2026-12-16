// Small, dependency-free helpers for the site.
(function () {
  var root = document.documentElement;

  // ---- Theme (follows the device until the visitor picks one, then remembers it) ----
  var themeBtn = document.getElementById("theme-toggle");
  function setThemeIcon() {
    if (!themeBtn) return;
    var light = root.getAttribute("data-theme") === "light";
    themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.innerHTML = light
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  }
  setThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      setThemeIcon();
    });
  }
  var lightQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  function storedTheme() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function followDevice(e) {
    if (storedTheme()) return;
    root.setAttribute("data-theme", e.matches ? "light" : "dark");
    setThemeIcon();
  }
  if (lightQuery) {
    if (lightQuery.addEventListener) lightQuery.addEventListener("change", followDevice);
    else if (lightQuery.addListener) lightQuery.addListener(followDevice);
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Typing terminal (home page) ----
  var termPre = document.querySelector(".terminal pre");
  if (termPre && !reduceMotion) {
    var full = termPre.innerHTML;
    // Keep the full text for screen readers while the visible copy types out.
    var srCopy = termPre.cloneNode(true);
    srCopy.className = "sr-only";
    termPre.parentNode.insertBefore(srCopy, termPre.nextSibling);
    termPre.setAttribute("aria-hidden", "true");
    termPre.style.minHeight = termPre.getBoundingClientRect().height + "px";
    var lines = full.split("\n");
    var prompt = '<span class="p">$</span> ';
    var cursor = '<span class="cursor"></span>';
    var shown = "";
    var li = 0;
    termPre.innerHTML = cursor;
    var draw = function (extra) { termPre.innerHTML = shown + extra + cursor; };
    var nextLine = function () {
      if (li >= lines.length - 1) { termPre.innerHTML = full; return; }
      var line = lines[li++];
      if (line.indexOf(prompt) === 0) {
        var cmd = line.slice(prompt.length);
        var ci = 0;
        var typeChar = function () {
          ci++;
          draw(prompt + cmd.slice(0, ci));
          if (ci < cmd.length) setTimeout(typeChar, 45 + Math.random() * 50);
          else { shown += line + "\n"; setTimeout(nextLine, 380); }
        };
        draw(prompt);
        setTimeout(typeChar, 250);
      } else {
        shown += line + "\n";
        draw("");
        setTimeout(nextLine, line ? 110 : 40);
      }
    };
    setTimeout(nextLine, 500);
  }

  // ---- Fade-in on scroll ----
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealEls = document.querySelectorAll("section.block .section-head, section.block .card");
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        revealIO.unobserve(el);
        el.classList.add("in");
        // Hand the element back to its normal styles (hover effects) once it has faded in.
        setTimeout(function () { el.classList.remove("reveal", "in"); el.style.transitionDelay = ""; }, 1200);
      });
    }, { threshold: 0.05 });
    revealEls.forEach(function (el) {
      var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.transitionDelay = (sibs % 4) * 70 + "ms";
      el.classList.add("reveal");
      revealIO.observe(el);
    });
  }

  // ---- Mobile menu ----
  var menuBtn = document.getElementById("menu-toggle");
  var links = document.getElementById("nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // ---- Footer year ----
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---- Back to top ----
  var toTop = document.getElementById("to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---- Copy buttons on code blocks ----
  document.querySelectorAll(".prose pre").forEach(function (pre) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", function () {
      var code = pre.querySelector("code");
      var text = code ? code.innerText : pre.innerText;
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      });
    });
    pre.appendChild(btn);
  });

  // ---- Highlight the section in view (home page) ----
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (navAnchors.length && "IntersectionObserver" in window) {
    var map = {};
    navAnchors.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          navAnchors.forEach(function (a) { a.removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "page");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();
