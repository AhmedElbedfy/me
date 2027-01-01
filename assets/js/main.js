// Small, dependency-free helpers for the site.
(function () {
  var root = document.documentElement;
  var ar = root.lang === "ar"; // Arabic pages get Arabic button labels
  var mq = function (q) { return window.matchMedia ? window.matchMedia(q) : { matches: false }; };
  var reduceMotion = mq("(prefers-reduced-motion: reduce)").matches;
  var finePointer = mq("(hover: hover) and (pointer: fine)").matches;

  // ---- Theme (follows the device until the visitor picks one, then remembers it) ----
  var themeBtn = document.getElementById("theme-toggle");
  function setThemeIcon() {
    if (!themeBtn) return;
    var light = root.getAttribute("data-theme") === "light";
    themeBtn.setAttribute("aria-label", ar ? (light ? "المظهر الداكن" : "المظهر الفاتح") : light ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.innerHTML = light
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  }
  function toggleTheme() {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    setThemeIcon();
    return next;
  }
  setThemeIcon();
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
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

  // ---- Shield logo: the A lifts it on hover or keyboard focus, and puts it back after ----
  (function () {
    var brand = document.querySelector(".brand");
    var shield = brand && brand.querySelector(".brand-shield");
    var letter = brand && brand.querySelector(".brand-a");
    if (!shield || !letter || !shield.animate || !shield.getAnimations) return;
    var held = false, dot = null, timer = 0;

    // Each move starts from where the part is now, so a change of mind halfway never jumps.
    function move(el, frames, ms) {
      var now = getComputedStyle(el).transform;
      el.getAnimations().forEach(function (x) { x.cancel(); });
      el.animate([{ offset: 0, transform: now === "none" ? "translate(0,0) rotate(0deg)" : now, easing: "ease-in-out" }].concat(
        frames.map(function (f) { return { offset: f[0], transform: f[1], easing: "ease-in-out" }; })), { duration: ms, fill: "forwards" });
    }
    function em() { return parseFloat(getComputedStyle(brand).fontSize); }
    function at(x, y, r) { return "translate(" + x + "px," + y + "px) rotate(" + r + "deg)"; }
    // From the shield's place to the middle of the A (the shield's drawing ends at 96.9% of its box).
    function reach() { return letter.offsetLeft + letter.offsetWidth / 2 - shield.offsetLeft - shield.offsetWidth * 0.969; }

    function lift() {
      if (held || mq("(prefers-reduced-motion: reduce)").matches) return;
      held = true;
      clearTimeout(timer);
      brand.classList.add("hold");
      var x = reach(), e = em();
      move(shield, [[0.2, at(x * 0.7, 0.28 * e, -26)], [0.45, at(x, -0.08 * e, 3)], [0.55, at(x, 0, 0)], [0.68, at(x, 0, 0)],
        [0.74, at(x + 0.12 * e, 0, 5)], [1, at(x, 0, 0)]], 1900);
      move(letter, [[0.24, "rotate(-13deg)"], [0.45, "rotate(2deg)"], [0.55, "rotate(-5deg)"], [0.68, "rotate(-5deg)"],
        [0.74, "rotate(3deg)"], [1, "rotate(-5deg)"]], 1900);
      if (dot) dot.cancel();
      try {
        dot = brand.animate([
          { offset: 0, opacity: 0, transform: "none" },
          { offset: 0.52, opacity: 0, transform: "none" },
          { offset: 0.55, opacity: 1, transform: "none" },
          { offset: 0.69, opacity: 1, transform: "translate(" + (x + 0.08 * e) + "px,0)" },
          { offset: 0.9, opacity: 0, transform: "translate(" + -0.1 * e + "px," + -0.8 * e + "px)" },
          { offset: 1, opacity: 0, transform: "none" }
        ], { duration: 1900, pseudoElement: "::before" });
      } catch (err) { dot = null; }
    }
    function drop() {
      if (!held) return;
      held = false;
      var x = reach(), e = em();
      if (dot) dot.cancel();
      move(shield, [[0.45, at(x * 0.55, 0.24 * e, -18)], [0.8, at(-0.05 * e, -0.04 * e, 4)], [1, at(0, 0, 0)]], 950);
      move(letter, [[0.42, "rotate(-11deg)"], [0.8, "rotate(2deg)"], [1, "rotate(0deg)"]], 950);
      timer = setTimeout(function () { brand.classList.remove("hold"); }, 380);
    }
    function keyboardFocus() { try { return brand.matches(":focus-visible"); } catch (err) { return false; } }

    brand.addEventListener("mouseenter", lift);
    brand.addEventListener("mouseleave", function () { if (!keyboardFocus()) drop(); });
    brand.addEventListener("focus", function () { if (keyboardFocus()) lift(); });
    brand.addEventListener("blur", function () { if (!brand.matches(":hover")) drop(); });
    window.addEventListener("pageshow", function (ev) { if (ev.persisted && !brand.matches(":hover") && !keyboardFocus()) drop(); });
  })();

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    return true;
  }

  // ---- Interactive terminal (home page) ----
  var term = document.querySelector(".terminal:not(.static)");
  var termBody = term && term.querySelector(".term-body");
  var termPre = termBody && termBody.querySelector("pre");
  if (termPre) {
    var EMAIL = "akelbedfy@gmail.com";
    var SECTIONS = ["about", "experience", "skills", "projects", "writing", "education", "contact"];
    var ALIASES = { blog: "writing", credentials: "education", certs: "education" };
    var io = document.createElement("div");
    io.className = "term-io";
    io.setAttribute("role", "log");
    io.setAttribute("aria-live", "polite");
    var form = document.createElement("form");
    form.className = "term-form";
    form.setAttribute("autocomplete", "off");
    form.innerHTML = '<span class="p" aria-hidden="true">$</span><label class="sr-only" for="term-input">Type a terminal command, for example help</label>' +
      '<input class="term-input" id="term-input" type="text" spellcheck="false" autocapitalize="off" autocorrect="off" enterkeyhint="go" placeholder="type help">';
    var input = form.querySelector("input");
    var quick = document.createElement("div");
    quick.className = "term-quick";
    quick.innerHTML = "<span>Try:</span>";
    ["help", "whoami", "skills", "certs", "ping", "contact"].forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = c;
      b.addEventListener("click", function () { finishIntro(); run(c); });
      quick.appendChild(b);
    });

    var line = function (parts, cls) {
      var div = document.createElement("div");
      if (cls) div.className = cls;
      (Array.isArray(parts) ? parts : [parts]).forEach(function (p) {
        if (typeof p === "string") { div.appendChild(document.createTextNode(p)); return; }
        var a = document.createElement("a");
        a.textContent = p.text;
        a.href = p.href;
        if (/^https?:/.test(p.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        if (p.download) a.setAttribute("download", "");
        div.appendChild(a);
      });
      io.appendChild(div);
    };
    var out = function (lines, cls) { lines.forEach(function (l) { line(l, cls); }); };
    var scrollEnd = function () { termBody.scrollTop = termBody.scrollHeight; };

    var COMMANDS = {
      help: function () {
        out(["Commands:",
          "  whoami      who I am",
          "  skills      what I work with",
          "  certs       certifications",
          "  experience  where I've worked",
          "  ls, cd      list and jump to sections (cd projects)",
          "  contact     how to reach me",
          "  cv          download my CV",
          "  ping        check I'm reachable",
          "  theme       switch light / dark",
          "  clear       clear the screen"]);
      },
      whoami: function () { out(["Ahmed Khaled Elbedfy", "Network Security Engineer · FortiGate specialist · Egypt"]); },
      skills: function () {
        out(["firewall  FortiGate policies, security profiles, IPS, HA",
          "vpn       IPsec / SSL, site-to-site and remote access, SD-WAN",
          "secops    DMZ and zones, segmentation, least-privilege access",
          "wireless  WPA3 Enterprise, staff / device / guest separation",
          "tools     Wireshark, EVE-NG, Proxmox, Packet Tracer"]);
      },
      certs: function () {
        out(["[ OK ] ISC2 Certified in Cybersecurity (CC)",
          "[EXP] Fortinet Certified Associate in Cybersecurity (FCA), expired Dec 22, 2026",
          "[ OK ] FortiGate 7.4 Operator",
          "[EXP] Fortinet NSE 3 (expired)",
          "[ .. ] CCNA 200-301 (in progress)"]);
      },
      experience: function () {
        out(["2024-now   Network Security Engineer · Abdullah Al-Othaim Markets",
          "2023-2024  IT Specialist · Abdullah Al-Othaim Markets",
          "2024-2025  Freelance Web Developer"]);
      },
      ls: function () { out(["about  experience  skills  projects  blog  credentials  contact"]); },
      cd: function (arg) {
        if (!arg || arg === "~" || arg === "/") { out(["Going home."]); scrollToId("top"); return; }
        var id = ALIASES[arg] || arg;
        if (SECTIONS.indexOf(id) === -1) { line("cd: no such section: " + arg + "  (try ls)", "err"); return; }
        out(["Opening " + arg + "..."]);
        setTimeout(function () { scrollToId(id); }, 250);
      },
      contact: function () {
        line(["email     ", { text: EMAIL, href: "mailto:" + EMAIL }]);
        line(["linkedin  ", { text: "linkedin.com/in/ahmedelbedfy", href: "https://www.linkedin.com/in/ahmedelbedfy" }]);
        line(["github    ", { text: "github.com/AhmedElbedfy", href: "https://github.com/AhmedElbedfy" }]);
      },
      cv: function () { line(["CV (PDF): ", { text: "download", href: "Ahmed_Khaled_Network_Security_Engineer_CV.pdf", download: true }]); },
      ping: function () {
        var replies = ["64 bytes from ahmed: icmp_seq=1 ttl=64 time=0.42 ms", "64 bytes from ahmed: icmp_seq=2 ttl=64 time=0.39 ms", "64 bytes from ahmed: icmp_seq=3 ttl=64 time=0.41 ms"];
        line("PING ahmed (open to opportunities): 56 data bytes");
        var i = 0;
        var tick = function () {
          if (i < replies.length) { line(replies[i++]); scrollEnd(); setTimeout(tick, reduceMotion ? 0 : 350); return; }
          line(["3 packets sent, 3 received, 0% loss. Say hi: ", { text: EMAIL, href: "mailto:" + EMAIL }]);
          scrollEnd();
        };
        setTimeout(tick, reduceMotion ? 0 : 350);
      },
      theme: function () { out(["Theme set to " + toggleTheme() + "."]); },
      clear: function () { io.textContent = ""; termPre.hidden = true; },
      sudo: function () { line("ahmed is not in the sudoers file. This incident will be reported.", "err"); },
      rm: function () { line("Denied by policy: implicit deny. Please open a change request.", "err"); },
      exit: function () { out(["The session stays open. Type contact to reach me."]); },
      date: function () { out([new Date().toString()]); },
      echo: function (arg, raw) { out([raw]); }
    };
    COMMANDS.exp = COMMANDS.experience;
    COMMANDS.man = COMMANDS.help;
    COMMANDS.projects = function () { COMMANDS.cd("projects"); };
    COMMANDS.blog = function () { COMMANDS.cd("blog"); };
    COMMANDS.about = function () { COMMANDS.cd("about"); };

    var history = [];
    var hIndex = 0;
    var run = function (raw) {
      raw = String(raw).trim().slice(0, 120);
      line(["$ " + raw], "cmd");
      if (raw) {
        history.push(raw);
        hIndex = history.length;
        var parts = raw.split(/\s+/);
        var fn = Object.prototype.hasOwnProperty.call(COMMANDS, parts[0].toLowerCase()) ? COMMANDS[parts[0].toLowerCase()] : null;
        if (fn) fn((parts[1] || "").toLowerCase(), parts.slice(1).join(" "));
        else line("command not found: " + parts[0] + "  (type help)", "err");
      }
      scrollEnd();
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      run(input.value);
      input.value = "";
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && history.length) {
        hIndex = Math.max(0, hIndex - 1); input.value = history[hIndex]; e.preventDefault();
      } else if (e.key === "ArrowDown" && history.length) {
        hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; e.preventDefault();
      } else if (e.key === "Tab" && input.value) {
        var typed = input.value.toLowerCase();
        var hit = Object.keys(COMMANDS).filter(function (c) { return c.indexOf(typed) === 0; });
        if (hit.length === 1) { input.value = hit[0] + " "; e.preventDefault(); }
      }
    });
    term.addEventListener("click", function (e) {
      // Clicking the terminal body puts the cursor in the prompt (mouse and trackpad only, so phones don't pop up a keyboard).
      if (finePointer && !e.target.closest("a, button, input") && !String(window.getSelection())) input.focus({ preventScroll: true });
    });

    var introDone = false;
    var introTimer = null;
    var full = termPre.innerHTML;
    var srCopy = null;
    var finishIntro = function () {
      if (introDone) return;
      introDone = true;
      clearTimeout(introTimer);
      termPre.innerHTML = full;
      termPre.style.minHeight = "";
      termPre.removeAttribute("aria-hidden");
      if (srCopy && srCopy.parentNode) srCopy.parentNode.removeChild(srCopy);
    };
    termBody.appendChild(io);
    termBody.appendChild(form);
    term.appendChild(quick);

    if (reduceMotion) {
      introDone = true;
    } else {
      // Keep the full text for screen readers while the visible copy types out.
      srCopy = termPre.cloneNode(true);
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
        if (introDone) return;
        if (li >= lines.length) { finishIntro(); return; }
        var ln = lines[li++];
        if (ln.indexOf(prompt) === 0) {
          var cmd = ln.slice(prompt.length);
          var ci = 0;
          var typeChar = function () {
            if (introDone) return;
            ci++;
            draw(prompt + cmd.slice(0, ci));
            if (ci < cmd.length) introTimer = setTimeout(typeChar, 45 + Math.random() * 50);
            else { shown += ln + "\n"; introTimer = setTimeout(nextLine, 380); }
          };
          draw(prompt);
          introTimer = setTimeout(typeChar, 250);
        } else {
          shown += ln + "\n";
          draw("");
          introTimer = setTimeout(nextLine, ln ? 110 : 40);
        }
      };
      input.addEventListener("focus", finishIntro);
      introTimer = setTimeout(nextLine, 500);
    }
  }

  // ---- Section labels "decode" like a terminal when they appear or are hovered ----
  var GLYPHS = "!<>-_\\/[]{}=+*^?#01";
  var decode = function (el) {
    if (el._decoding) return;
    var text = el._text;
    var start = null;
    var dur = 450;
    el._decoding = true;
    var frame = function (t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / dur);
      var fixed = Math.floor(text.length * k);
      var s = text.slice(0, fixed);
      for (var i = fixed; i < text.length; i++) s += text[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = s;
      if (k < 1) requestAnimationFrame(frame);
      else { el.textContent = text; el._decoding = false; }
    };
    requestAnimationFrame(frame);
  };
  var labels = document.querySelectorAll(".section-head .eyebrow, .page-head .eyebrow");
  if (!reduceMotion && labels.length) {
    labels.forEach(function (el) {
      el._text = el.textContent;
      var head = el.closest(".section-head, .page-head");
      if (finePointer && head) head.addEventListener("mouseenter", function () { decode(el); });
    });
    if ("IntersectionObserver" in window) {
      var labelIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { labelIO.unobserve(en.target); decode(en.target); }
        });
      }, { threshold: 1 });
      labels.forEach(function (el) { labelIO.observe(el); });
    }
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

  // ---- Pointer spotlight on cards and the hero (mouse and trackpad only) ----
  var hero = document.querySelector(".hero");
  if (finePointer) {
    var pending = null;
    var paint = function () {
      var e = pending;
      pending = null;
      if (!e) return;
      var card = e.target && e.target.closest ? e.target.closest(".card") : null;
      if (card) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      }
      if (hero && !reduceMotion) {
        var h = hero.getBoundingClientRect();
        var inside = e.clientY >= h.top && e.clientY <= h.bottom;
        hero.classList.toggle("lit", inside);
        if (inside) {
          hero.style.setProperty("--hx", (e.clientX - h.left) + "px");
          hero.style.setProperty("--hy", (e.clientY - h.top) + "px");
        }
      }
    };
    document.addEventListener("pointermove", function (e) {
      if (!pending) requestAnimationFrame(paint);
      pending = e;
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", function () { if (hero) hero.classList.remove("lit"); });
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

  // ---- Scroll: progress line, header shadow, back-to-top ----
  var header = document.querySelector(".site-header");
  var bar = null;
  if (header) {
    bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    header.appendChild(bar);
  }
  var toTop = document.getElementById("to-top");
  var ticking = false;
  var onScroll = function () {
    ticking = false;
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.classList.toggle("show", y > 500);
  };
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // ---- Copy helpers: code blocks and the email address ----
  var copyText = function (text, btn, idle) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = "Copied";
      btn.classList.add("done");
      setTimeout(function () { btn.textContent = idle; btn.classList.remove("done"); }, 1500);
    });
  };
  document.querySelectorAll(".prose pre").forEach(function (pre) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", function () {
      var code = pre.querySelector("code");
      copyText(code ? code.innerText : pre.innerText, btn, "Copy");
    });
    pre.appendChild(btn);
  });
  if (navigator.clipboard) {
    document.querySelectorAll(".copy-mail").forEach(function (btn) {
      btn.hidden = false;
      btn.setAttribute("aria-live", "polite");
      btn.title = "Copy email address";
      btn.addEventListener("click", function () { copyText(btn.getAttribute("data-copy"), btn, "Copy"); });
    });
  }

  // ---- Highlight the section in view (home page) ----
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"], .nav-links a[data-section]');
  if (navAnchors.length && "IntersectionObserver" in window) {
    var map = {};
    navAnchors.forEach(function (a) { map[a.getAttribute("data-section") || a.getAttribute("href").slice(1)] = a; });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          navAnchors.forEach(function (a) { a.removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navIO.observe(el);
    });
  }

  // ---- A hello for anyone who opens the developer tools ----
  if (window.console && termPre) {
    console.log("%cHi there, fellow engineer.%c\nThe terminal on this page takes commands. Try: help", "color:#2dd4bf;font-weight:700", "color:inherit");
  }
})();
