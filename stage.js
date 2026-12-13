(function () {
  if (!document.body.classList.contains("home")) return;

  (function tuneMobileTrack() {
    var track = document.querySelector(".argos-cards");
    if (!track) return;
    var cards = track.querySelectorAll(".fan-card");
    var label = document.querySelector(".argos-fan [data-chap]");
    var ticks = document.querySelectorAll(".argos-fan .ticks i");
    var mq = window.matchMedia("(max-width: 1023px) and (prefers-reduced-motion: no-preference)");

    function update() {
      if (!mq.matches) {
        cards.forEach(function (card) { card.style.transform = ""; });
        return;
      }
      var edge = track.getBoundingClientRect().left + 18;
      var best = 0;
      var bestDist = Infinity;
      cards.forEach(function (card, i) {
        var dist = Math.abs(card.getBoundingClientRect().left - edge);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      cards.forEach(function (card, i) {
        var tilt = i === best ? 0 : (i < best ? -2 : 2);
        card.style.transform = "rotate(" + tilt + "deg)";
      });
      if (label) label.textContent = "ARGOS".charAt(best);
      ticks.forEach(function (tick, n) {
        tick.classList.toggle("is-on", n === best);
      });
    }

    track.addEventListener("scroll", update, { passive: true });
    if (mq.addEventListener) mq.addEventListener("change", update);
    update();
  })();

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

    return function () {
      document.documentElement.classList.remove("stage-motion");
    };
  });

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", function () {
    var stage = document.querySelector(".argos-fan-stage");
    var wheel = document.querySelector(".argos-wheel");
    if (!stage || !wheel) return;
    var spokes = gsap.utils.toArray(stage.querySelectorAll(".spoke"));
    var label = stage.querySelector("[data-chap]");
    var ticks = stage.querySelectorAll(".ticks i");
    var spacing = 30;
    var turn = 120;

    document.documentElement.classList.add("fan-motion");

    function measure() {
      var w = Math.round(Math.min(376, Math.max(360, window.innerWidth * 0.25)));
      w = w - (w % 8);
      var h = 408;
      var radius = Math.round(w * 2.9);
      var center = Math.round(window.innerHeight * 0.47) + 136;
      var pivot = center + radius;
      stage.style.setProperty("--card-w", w + "px");
      stage.style.setProperty("--card-h", h + "px");
      stage.style.setProperty("--radius", radius + "px");
      wheel.style.top = pivot + "px";
    }

    function layout(phi) {
      var active = 0;
      var nearest = Infinity;
      spokes.forEach(function (spoke, i) {
        var theta = i * spacing + phi;
        spoke.style.transform = "rotate(" + theta + "deg)";
        var abs = Math.abs(theta);
        var d = Math.min(1, abs / spacing);
        var card = spoke.querySelector(".fan-card");
        var opacity = abs <= 30 ? 1 - (abs / 30) * 0.22 : Math.max(0, 0.78 * (1 - (abs - 30) / 15));
        card.style.setProperty("--d", d.toFixed(3));
        card.style.opacity = opacity.toFixed(3);
        card.style.pointerEvents = abs > 45 ? "none" : "";
        card.style.borderColor = "rgba(212,178,106," + (0.62 - d * 0.32).toFixed(3) + ")";
        var r1 = Math.round(34 + (28 - 34) * d);
        var g1 = Math.round(44 + (36 - 44) * d);
        var b1 = Math.round(38 + (32 - 38) * d);
        var r2 = Math.round(12 + (10 - 12) * d);
        var g2 = Math.round(15 + (12 - 15) * d);
        var b2 = Math.round(12 + (10 - 12) * d);
        card.style.background = "linear-gradient(155deg, rgba(" + r1 + "," + g1 + "," + b1 + "," + (0.72 - d * 0.06).toFixed(3) + "), rgba(" + r2 + "," + g2 + "," + b2 + "," + (0.62 - d * 0.06).toFixed(3) + "))";
        var body = card.querySelector("p");
        if (body) body.style.color = d < 0.45 ? "#9AA39C" : "#AEB5AF";
        if (Math.abs(theta) < nearest) {
          nearest = Math.abs(theta);
          active = i;
        }
      });
      if (label) label.textContent = "ARGOS".charAt(active);
      ticks.forEach(function (tick, n) {
        tick.classList.toggle("is-on", n === active);
      });
    }

    measure();
    layout(0);

    spokes.forEach(function (spoke, i) {
      var card = spoke.querySelector(".fan-card");
      card.addEventListener("focus", function () {
        var st = ScrollTrigger.getById("argos-fan");
        if (!st) return;
        var y = st.start + (st.end - st.start) * (i / (spokes.length - 1));
        window.scrollTo(0, y);
      });
    });

    function onRefresh() { measure(); }

    ScrollTrigger.addEventListener("refreshInit", onRefresh);
    ScrollTrigger.create({
      id: "argos-fan",
      trigger: stage,
      start: "top top",
      end: function () { return "+=" + Math.round(window.innerHeight * 0.6 * (spokes.length - 1)); },
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      snap: {
        snapTo: 1 / (spokes.length - 1),
        duration: 0.35,
        delay: 0.1,
        ease: "power1.inOut"
      },
      onUpdate: function (self) {
        layout(-self.progress * turn);
      }
    });

    return function () {
      ScrollTrigger.removeEventListener("refreshInit", onRefresh);
      document.documentElement.classList.remove("fan-motion");
    };
  });
  }
})();
