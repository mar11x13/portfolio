/* ==========================================================================
   AMMAR ABDULHAFEZ — PORTFOLIO · main.js
   Progressive enhancement only — every feature here degrades gracefully.
   The page is fully readable and navigable without this file.

   1 · Environment flag (no-js → js)
   2 · Mobile menu
   3 · Scroll-spy (current-section highlighting)
   4 · Reveal on scroll (guarded by reduced-motion + IntersectionObserver)
   5 · Copy email address
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  var REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     2 · MOBILE MENU
     ------------------------------------------------------------------ */

  var toggle = document.querySelector(".menu-toggle");
  var panel = document.getElementById("menu-panel");
  var toggleText = toggle ? toggle.querySelector(".menu-toggle-text") : null;

  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.classList.toggle("is-open", open);
    /* the icon already rotates + → ×; the label states the action too */
    if (toggleText) toggleText.textContent = open ? "Close" : "Menu";
  }

  function menuIsOpen() {
    return !!(toggle && toggle.getAttribute("aria-expanded") === "true");
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setMenu(!menuIsOpen());
    });

    /* close after choosing a section */
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    /* close on Escape and return focus to the toggle */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuIsOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    /* close when clicking outside (the panel itself is covered by the
       toggle's own click handler above) */
    document.addEventListener("pointerdown", function (event) {
      if (
        menuIsOpen() &&
        event.target instanceof Element &&
        !event.target.closest(".site-nav")
      ) {
        setMenu(false);
      }
    });

    /* if the viewport grows past the mobile breakpoint while the drawer
       is open, close it so it never re-opens unexpectedly on shrink */
    var desktop = window.matchMedia("(min-width: 880.02px)");
    desktop.addEventListener("change", function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     3 · SCROLL-SPY — highlight the section currently in view
     ------------------------------------------------------------------ */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-link")
  );

  var linkById = {};
  navLinks.forEach(function (link) {
    var id = (link.getAttribute("href") || "").replace("#", "");
    if (id) linkById[id] = link;
  });

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      link.removeAttribute("aria-current");
    });
    if (id && linkById[id]) linkById[id].setAttribute("aria-current", "true");
  }

  if ("IntersectionObserver" in window && navLinks.length) {
    var sections = ["work", "about", "contact"]
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    var visibleIds = {};

    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visibleIds[entry.target.id] = entry.isIntersecting;
        });

        /* the last section in document order that crosses the middle
           band of the viewport is the current one */
        var currentId = null;
        sections.forEach(function (section) {
          if (visibleIds[section.id]) currentId = section.id;
        });

        setCurrent(currentId);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ------------------------------------------------------------------
     4 · REVEAL ON SCROLL
     Only armed when the browser supports IntersectionObserver and the
     visitor has not asked for reduced motion. Without JS, nothing is
     ever hidden (see styles.css §14).
     ------------------------------------------------------------------ */

  if ("IntersectionObserver" in window && !REDUCED_MOTION.matches) {
    var revealEls = Array.prototype.slice.call(
      document.querySelectorAll(
        ".section-head, .plate, .about-grid, .workflow, .contact-grid"
      )
    );

    revealEls.forEach(function (el) {
      el.classList.add("reveal");
    });

    root.classList.add("reveal-ready");

    var revealer = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );

    revealEls.forEach(function (el) {
      revealer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     5 · COPY EMAIL ADDRESS
     ------------------------------------------------------------------ */

  var copyButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-copy]")
  );

  /* returns true only if the copy verifiably succeeded; on failure the
     button keeps its label and the mailto link remains the fallback */
  function legacyCopy(text) {
    var helper = document.createElement("textarea");
    var ok = false;
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(helper);
    return ok;
  }

  copyButtons.forEach(function (button) {
    /* capture the label once — a click during the "Copied" window must
       not treat "Copied" as the original label */
    var label = button.textContent;
    var resetTimer = null;

    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy");
      var status = document.querySelector(".copy-status");

      if (resetTimer) window.clearTimeout(resetTimer);

      function restore() {
        button.textContent = label;
        if (status) status.textContent = "";
      }

      function done(ok) {
        if (status) status.textContent = ok ? "Copied — ready to paste" : "";
        button.textContent = ok ? "Copied" : label;
        if (resetTimer) window.clearTimeout(resetTimer);
        if (ok) resetTimer = window.setTimeout(restore, 2400);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            done(true);
          },
          function () {
            done(legacyCopy(text));
          }
        );
      } else {
        done(legacyCopy(text));
      }
    });
  });
})();
