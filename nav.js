(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setOpen(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 1079px)").matches) setOpen(false);
      });
    });
  }

  if (new URLSearchParams(window.location.search).get("sent") === "1") {
    var note = document.getElementById("sent-note");
    if (note) note.hidden = false;
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("motion");
  var bands = document.querySelectorAll("main .band + .band");
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      watcher.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  bands.forEach(function (band) { watcher.observe(band); });

  var pillarGrid = document.querySelector(".pillar-grid");
  if (pillarGrid) {
    var pillarWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        pillarGrid.querySelectorAll("li").forEach(function (item) {
          item.classList.add("is-in");
        });
        pillarWatch.unobserve(pillarGrid);
      });
    }, { threshold: 0.28 });
    pillarWatch.observe(pillarGrid);
  }
})();
