/**
 * Umor Faruk Supto — portfolio interactions.
 * Yarn theme, mobile nav, active link, knit-in reveal, counters, contact form.
 * No dependencies.
 */
(function () {
  "use strict";

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var THEME_COLOURS = { y0: "#2a1a12", y1: "#16223d", y2: "#7e2418", y3: "#1d3d30" };

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Yarn colour theme (saved between visits) */
  var yarnInputs = document.querySelectorAll('input[name="yarn"]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyYarn(value, save) {
    if (!THEME_COLOURS[value]) return;
    doc.setAttribute("data-yarn", value);
    if (themeMeta) themeMeta.setAttribute("content", THEME_COLOURS[value]);
    yarnInputs.forEach(function (input) {
      input.checked = input.value === value;
    });
    if (save) {
      try {
        localStorage.setItem("yarn", value);
      } catch (e) {
        /* storage can be blocked; the theme still applies for this visit */
      }
    }
  }

  applyYarn(doc.getAttribute("data-yarn") || "y0", false);
  yarnInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      applyYarn(input.value, true);
    });
  });

  /* Mobile navigation */
  var toggle = document.getElementById("navToggle");
  var panel = document.getElementById("navLinks");

  function setNav(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* Highlight the nav link for the section in view */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  if ("IntersectionObserver" in window && navLinks.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            var active = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) sectionObserver.observe(section);
    });
  }

  /* Knit-in reveal + counters */
  var revealEls = document.querySelectorAll(".reveal");

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target) || reduceMotion) return;
    var start = performance.now();
    var duration = 1600;
    (function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4))).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          entry.target.querySelectorAll("[data-count]").forEach(animateCount);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -60px 0px" },
    );
    revealEls.forEach(function (el, i) {
      el.style.animationDelay = (i % 4) * 0.07 + "s";
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* Contact form (Formspree) */
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  var submit = document.getElementById("formSubmit");

  function say(message, kind) {
    if (!note) return;
    note.textContent = message;
    note.className = "form__note" + (kind ? " is-" + kind : "");
  }

  if (form && note && submit) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var honeypot = form.querySelector('input[name="_gotcha"]');
      if (honeypot && honeypot.value) return;

      var fields = {
        name: form.elements.name,
        email: form.elements.email,
        message: form.elements.message,
      };
      Object.keys(fields).forEach(function (k) {
        fields[k].removeAttribute("aria-invalid");
      });

      var problem = null;
      if (!fields.name.value.trim()) problem = ["Please enter your name.", fields.name];
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim()))
        problem = ["Please enter a valid email address.", fields.email];
      else if (fields.message.value.trim().length < 10) problem = ["Please write a message of at least 10 characters.", fields.message];

      if (problem) {
        problem[1].setAttribute("aria-invalid", "true");
        problem[1].focus();
        say(problem[0], "error");
        return;
      }

      submit.disabled = true;
      submit.setAttribute("aria-busy", "true");
      say("Sending…", "");

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          return res
            .json()
            .catch(function () {
              return {};
            })
            .then(function (data) {
              if (res.ok) {
                form.reset();
                say("Message sent — thank you! I’ll get back to you soon.", "ok");
              } else {
                var msg =
                  (data.errors &&
                    data.errors
                      .map(function (er) {
                        return er.message;
                      })
                      .join(" ")) ||
                  data.error ||
                  "Something went wrong. Please try again or use one of the links.";
                say(msg, "error");
              }
            });
        })
        .catch(function () {
          say("Network error. Please check your connection and try again.", "error");
        })
        .then(function () {
          submit.disabled = false;
          submit.removeAttribute("aria-busy");
        });
    });
  }
})();
