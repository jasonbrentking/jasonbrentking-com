(function () {
  if (!document.body.classList.contains("home")) return;

  var query = "(min-width: 860px) and (prefers-reduced-motion: no-preference)";
  var media = window.matchMedia(query);

  function load(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  function boot() {
    if (!media.matches || window.__stageBooted) return;
    window.__stageBooted = true;
    load("/assets/vendor/gsap.min.js")
      .then(function () { return load("/assets/vendor/ScrollTrigger.min.js"); })
      .then(start)
      .catch(function () { window.__stageBooted = false; });
  }

  boot();
  if (media.addEventListener) media.addEventListener("change", boot);

  function start() {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var mm = gsap.matchMedia();
  mm.add("(min-width: 860px) and (prefers-reduced-motion: no-preference)", function () {
    document.documentElement.classList.add("stage-motion");

    var hero = document.querySelector(".home .hero");
    var world = hero && hero.querySelector(".stage-world");
    var photo = hero && hero.querySelector(".hero-cutout");
    if (hero && world && photo) {
      gsap.fromTo([world, photo], { scale: 1 }, {
        scale: 1.045,
        ease: "none",
        transformOrigin: "62% 100%",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: function () { return "+=" + Math.round(window.innerHeight * 0.42); },
          pin: true,
          scrub: 0.35,
          anticipatePin: 1
        }
      });
    }

    var chapters = document.querySelector(".argos-chapters");
    if (chapters) {
      var steps = gsap.utils.toArray(chapters.querySelectorAll(".steps li"));
      var label = chapters.querySelector("[data-chap]");
      var ticks = chapters.querySelectorAll(".ticks i");
      var current = 0;

      function show(index) {
        steps.forEach(function (step, n) {
          step.classList.toggle("is-on", n === index);
        });
        ticks.forEach(function (tick, n) {
          tick.classList.toggle("is-on", n === index);
        });
        if (label) label.textContent = String(index + 1).padStart(2, "0");
      }

      show(0);
      ScrollTrigger.create({
        trigger: chapters,
        start: "top top",
        end: function () { return "+=" + window.innerHeight * Math.max(steps.length - 1, 1); },
        pin: true,
        anticipatePin: 1,
        onUpdate: function (self) {
          var index = Math.round(self.progress * (steps.length - 1));
          if (index === current) return;
          current = index;
          show(index);
        }
      });
    }

    return function () {
      document.documentElement.classList.remove("stage-motion");
    };
  });
  }
})();
