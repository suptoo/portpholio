/** Umor Faruk Supto — portfolio. Footer year and contact form; the rest of the page is plain HTML and CSS. */
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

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
