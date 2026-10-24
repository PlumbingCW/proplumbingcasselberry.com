(function () {
  "use strict";
  var BP = 768;
  var root = document.documentElement;
  root.className += " js";

  /* mobile drawer */
  var hamb = document.getElementById("hamb");
  var drawer = document.getElementById("drawer");
  function setDrawer(open) {
    if (!drawer || !hamb) { return; }
    if (open) { drawer.classList.add("open"); root.style.overflow = "hidden"; }
    else { drawer.classList.remove("open"); root.style.overflow = ""; }
    hamb.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      var c = drawer.querySelector(".drawer-close");
      if (c) { c.focus(); }
    } else { hamb.focus(); }
  }
  if (hamb && drawer) {
    hamb.addEventListener("click", function () { setDrawer(!drawer.classList.contains("open")); });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || (e.target.closest && e.target.closest(".drawer-close"))) { setDrawer(false); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) { setDrawer(false); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > BP && drawer.classList.contains("open")) { setDrawer(false); }
    });
  }

  /* desktop dropdown buttons (touch and keyboard) */
  var drops = document.querySelectorAll(".navdrop");
  Array.prototype.forEach.call(drops, function (d) {
    var b = d.querySelector("button");
    if (!b) { return; }
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var was = d.classList.contains("open");
      Array.prototype.forEach.call(drops, function (x) { x.classList.remove("open"); x.querySelector("button").setAttribute("aria-expanded", "false"); });
      if (!was) { d.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
    });
  });
  document.addEventListener("click", function () {
    Array.prototype.forEach.call(drops, function (x) { x.classList.remove("open"); x.querySelector("button").setAttribute("aria-expanded", "false"); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      Array.prototype.forEach.call(drops, function (x) { x.classList.remove("open"); x.querySelector("button").setAttribute("aria-expanded", "false"); });
    }
  });

  /* FAQ accordion (max-height) */
  var items = document.querySelectorAll(".faqitem");
  Array.prototype.forEach.call(items, function (it) {
    var btn = it.querySelector("button");
    var ans = it.querySelector(".faqa");
    if (!btn || !ans) { return; }
    btn.addEventListener("click", function () {
      var open = it.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0px";
    });
  });
  window.addEventListener("resize", function () {
    Array.prototype.forEach.call(document.querySelectorAll(".faqitem.open .faqa"), function (a) { a.style.maxHeight = a.scrollHeight + "px"; });
  });

  /* ARIA tabs */
  var tabsets = document.querySelectorAll("[data-tabs]");
  Array.prototype.forEach.call(tabsets, function (set) {
    var tabs = Array.prototype.slice.call(set.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
    function select(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.setAttribute("tabindex", on ? "0" : "-1");
        if (panels[k]) { panels[k].hidden = !on; }
      });
      if (focus) { tabs[i].focus(); }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") { n = (i + 1) % tabs.length; }
        else if (e.key === "ArrowLeft") { n = (i - 1 + tabs.length) % tabs.length; }
        else if (e.key === "Home") { n = 0; }
        else if (e.key === "End") { n = tabs.length - 1; }
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
    select(0, false);
  });
})();
