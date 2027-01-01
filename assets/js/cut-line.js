// "Cut the line": makes the failover diagram on the VPN case study something visitors can try.
// Without this script the page keeps the plain diagram. Looks live in cut-line.css.
(function () {
  var fig = document.getElementById("cut-line");
  var svg = fig && fig.querySelector("svg");
  var label1 = document.getElementById("cut-label-1");
  var label2 = document.getElementById("cut-label-2");
  if (!svg || !label1 || !label2) return;

  var NS = "http://www.w3.org/2000/svg";
  function shape(name, attrs) {
    var el = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    svg.appendChild(el);
  }
  shape("path", { "class": "cut-x", d: "M155 39 L165 49 M165 39 L155 49" });
  label1.setAttribute("y", 33); // room for the cross
  [[1, 44], [2, 66]].forEach(function (l) {
    [1, 2, 3].forEach(function (n) { shape("circle", { "class": "cut-dot cut-dot-" + l[0] + " n" + n, cx: 104, cy: l[1], r: 3.5 }); });
  });

  // For each state: label on line 1, label on line 2, headline, sentence, button.
  // The short waits between states are only there to be seen. They are not real measurements.
  var WAIT = 1800;
  var STATES = {
    up: ["Primary · line 1", "Backup · line 2", "Branch online", "Traffic uses line 1. Line 2 watches it and waits.", "Cut line 1"],
    checking: ["Line 1 · down", "Backup · line 2", "Branch offline", "Line 1 is down. The firewall has noticed and is bringing up line 2.", "Repair line 1"],
    backup: ["Line 1 · down", "Line 2 · in use", "Branch online", "Line 2 took over. The firewall did it by itself, with no branch server involved.", "Repair line 1"],
    back: ["Line 1 · back up", "Line 2 · in use", "Branch online", "Line 1 works again. The firewall is moving the traffic back.", "Cut line 1"]
  };
  var NEXT = { checking: "backup", back: "up" };

  var panel = document.createElement("div");
  panel.className = "cut-panel";
  panel.innerHTML = '<p class="cut-status" role="status" aria-atomic="true"><strong></strong> <span></span></p>' +
    '<div class="cut-btns"><button class="cut-btn main" type="button"></button>' +
    '<button class="cut-btn quiet" type="button">Pause</button></div>';
  svg.parentNode.insertBefore(panel, svg.nextSibling);
  var head = panel.querySelector("strong");
  var text = panel.querySelector("span");
  var main = panel.querySelector(".main");
  var pause = panel.querySelector(".quiet");
  pause.setAttribute("aria-label", "Pause the moving dots");

  var state, timer;
  function show(next) {
    clearTimeout(timer);
    state = next;
    var s = STATES[next];
    fig.setAttribute("data-state", next);
    label1.textContent = s[0];
    label2.textContent = s[1];
    head.textContent = s[2];
    text.textContent = s[3];
    main.textContent = s[4];
    if (NEXT[next]) timer = setTimeout(function () { show(NEXT[next]); }, WAIT);
  }
  main.addEventListener("click", function () {
    // Cutting while line 2 still carries the traffic leaves line 2 in use, so the branch never drops.
    // Repairing before line 2 took over goes straight back to line 1.
    show(state === "up" ? "checking" : state === "checking" ? "up" : state === "back" ? "backup" : "back");
  });
  pause.addEventListener("click", function () {
    var on = fig.classList.toggle("paused");
    pause.textContent = on ? "Play" : "Pause";
    pause.setAttribute("aria-label", on ? "Play the moving dots" : "Pause the moving dots");
  });
  show("up");
})();
