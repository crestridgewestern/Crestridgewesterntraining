/* Crestridge Western Training — shared behaviour */
(function () {
  "use strict";

  /* ---- Mobile navigation ---- */
  var nav = document.querySelector(".nav");
  var burger = document.querySelector(".burger");
  var menu = document.querySelector(".menu");
  if (burger && menu && nav) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      nav.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        // don't close when tapping a parent dropdown toggle on mobile
        if (a.getAttribute("href") === "#" || a.getAttribute("href") === "javascript:void(0);") return;
        menu.classList.remove("open");
        nav.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".qa > button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var ans = item.querySelector(".ans");
      var isOpen = item.classList.toggle("open");
      ans.style.maxHeight = isOpen ? ans.scrollHeight + "px" : null;
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });

  /* ---- About page tabs ---- */
  var tabs = document.querySelectorAll(".tab");
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-tab");
        document.querySelectorAll(".tab").forEach(function (t) { t.classList.remove("active"); });
        document.querySelectorAll(".tabpanel").forEach(function (p) { p.classList.remove("active"); });
        tab.classList.add("active");
        var panel = document.getElementById(target);
        if (panel) panel.classList.add("active");
      });
    });
  }

  /* ---- Newsletter + contact: friendly front-end confirmation ---- */
  document.querySelectorAll("form[data-confirm]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      // contact-handler.php handles real submission; this is a graceful fallback
      // only intercept if no action set (e.g. newsletter demo)
      if (!form.getAttribute("action")) {
        e.preventDefault();
        var msg = form.getAttribute("data-confirm");
        var note = form.querySelector(".js-confirm");
        if (note) { note.textContent = msg; note.style.display = "block"; }
        form.reset();
      }
    });
  });

  /* ---- Footer year ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

  /* ---- Sliders (announcements + testimonials) ---- */
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var track = slider.querySelector(".slider-track");
    if (!track) return;
    var gap = 24;

    function step(dir) {
      var first = track.firstElementChild;
      var stepW = first ? first.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
      var maxScroll = track.scrollWidth - track.clientWidth - 4;
      if (dir > 0 && track.scrollLeft >= maxScroll) {
        track.scrollTo({ left: 0, behavior: "smooth" });      // loop back to start
      } else if (dir < 0 && track.scrollLeft <= 4) {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        track.scrollBy({ left: dir * stepW, behavior: "smooth" });
      }
    }

    var auto = parseInt(slider.getAttribute("data-autoplay"), 10);
    var timer = null;
    function start() { if (auto) { stop(); timer = setInterval(function () { step(1); }, auto); } }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    slider.querySelectorAll(".slider-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        step(parseInt(btn.getAttribute("data-dir"), 10) || 1);
        start(); // reset the auto-advance timer after a manual click
      });
    });

    if (auto) {
      start();
      slider.addEventListener("mouseenter", stop);
      slider.addEventListener("mouseleave", start);
    }
  });

  /* ---- Programs filter ---- */
  var grid = document.getElementById("courseGrid");
  if (grid) {
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var f = btn.getAttribute("data-filter");
        grid.querySelectorAll(".course").forEach(function (card) {
          var show = f === "all" ||
                     card.getAttribute("data-year") === f ||
                     card.getAttribute("data-type") === f;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }
