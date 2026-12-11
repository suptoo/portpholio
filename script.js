/**
 * Umor Faruk Supto — portfolio interactions.
 * Yarn theme, mobile nav, active link, knit-in reveal, counters, 3D tilt, headline flip, scroll stitches, contact form.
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

  var ORDER = ["y0", "y1", "y2", "y3"];
  var titleEl = document.getElementById("hero-title");
  var autoBtn = document.getElementById("yarnAuto");
  var autoOn = false;
  var autoTimer = 0;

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

  /* Colour changes re-spin the headline letters in 3D */
  function wave() {
    if (reduceMotion || !titleEl) return;
    titleEl.classList.remove("is-wave");
    void titleEl.offsetWidth;
    titleEl.classList.add("is-wave");
  }

  function nextYarn() {
    var i = ORDER.indexOf(doc.getAttribute("data-yarn"));
    applyYarn(ORDER[(i + 1) % ORDER.length], false);
    wave();
  }

  function setAuto(on) {
    autoOn = on && !reduceMotion;
    clearInterval(autoTimer);
    if (autoOn)
      autoTimer = setInterval(function () {
        if (!document.hidden) nextYarn();
      }, 5200);
    if (autoBtn) autoBtn.setAttribute("aria-pressed", autoOn ? "true" : "false");
  }

  var saved = null;
  try {
    saved = localStorage.getItem("yarn");
  } catch (e) {
    saved = null;
  }
  applyYarn(doc.getAttribute("data-yarn") || "y0", false);
  yarnInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      applyYarn(input.value, true);
      setAuto(false); /* choosing a colour yourself stops the cycling */
      wave();
    });
  });
  if (autoBtn) {
    autoBtn.addEventListener("click", function () {
      setAuto(!autoOn);
      if (autoOn) nextYarn();
    });
  }
  /* Cycle by default, unless the visitor has chosen a colour before or prefers reduced motion */
  setAuto(!saved);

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
          entry.target.addEventListener("animationend", function onEnd(e) {
            if (e.target !== this) return;
            this.classList.add("is-done");
            this.removeEventListener("animationend", onEnd);
          });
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

  /* Headline: split into letters that flip in (the h1 keeps one accessible label) */
  var title = document.getElementById("hero-title");
  if (title && !reduceMotion) {
    var label = title.textContent.replace(/\s+/g, " ").trim();
    title.setAttribute("aria-label", label);
    var n = 0;
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(" "));
              return;
            }
            var word = document.createElement("span");
            word.style.display = "inline-block";
            word.setAttribute("aria-hidden", "true");
            part.split("").forEach(function (letter) {
              var ch = document.createElement("span");
              ch.className = "ch";
              ch.style.setProperty("--i", String(n++));
              ch.textContent = letter;
              word.appendChild(ch);
            });
            frag.appendChild(word);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          child.setAttribute("aria-hidden", "true");
          split(child);
        }
      });
    })(title);
  }

  /* Scroll progress: a stitched line that sews itself along the header */
  var progress = document.getElementById("progress");
  if (progress && !reduceMotion) {
    var ticking = false;
    var setProgress = function () {
      var max = doc.scrollHeight - window.innerHeight;
      progress.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : "0");
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(setProgress);
        }
      },
      { passive: true },
    );
    setProgress();
  }

  /* 3D tilt on cards and the portrait (fine pointers only) */
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".card, .frame").forEach(function (el) {
      var max = el.classList.contains("frame") ? 7 : 5;
      el.classList.add("tilt");
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (x * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * max * 2).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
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
