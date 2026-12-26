(function () {
  "use strict";

  // Sticky nav background on scroll
  var nav = document.getElementById("nav");
  var onScroll = function () {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu: closes from its button, the backdrop, Escape or any link
  var DESKTOP_NAV = "(min-width:1081px)"; // keep in step with the nav breakpoint in style.css
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  var backdrop = document.getElementById("nav-backdrop");
  var behindMenu = document.querySelectorAll("main, .footer, .whatsapp-float");
  var setMenu = function (open) {
    links.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
    behindMenu.forEach(function (el) { el.inert = open; });
  };
  toggle.addEventListener("click", function () {
    var open = !links.classList.contains("open");
    links.classList.add("animated");
    setMenu(open);
    if (open) links.querySelector("a").focus();
  });
  backdrop.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !links.classList.contains("open")) return;
    setMenu(false);
    toggle.focus();
  });
  links.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });
  window.matchMedia(DESKTOP_NAV).addEventListener("change", function () { setMenu(false); });

  // Reveal-on-scroll
  var revealEls = document.querySelectorAll(".reveal");
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.getAttribute("data-reveal-delay") || 0;
          entry.target.style.transitionDelay = delay + "ms";
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach(function (el) {
    io.observe(el);
  });

  // Count-up stat (years of experience)
  var countEls = document.querySelectorAll(".count");
  var counted = new WeakSet();
  var countIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !counted.has(entry.target)) {
          counted.add(entry.target);
          var target = parseInt(entry.target.getAttribute("data-count"), 10);
          var current = 0;
          var step = function () {
            current += 1;
            entry.target.textContent = current;
            if (current < target) requestAnimationFrame(function () {
              setTimeout(step, 120);
            });
          };
          step();
        }
      });
    },
    { threshold: 0.6 }
  );
  countEls.forEach(function (el) {
    countIo.observe(el);
  });

  // Click ripple feedback on buttons
  document.querySelectorAll(".btn, .icon-btn").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 2;
      var ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = event.clientX - rect.left - size / 2 + "px";
      ripple.style.top = event.clientY - rect.top - size / 2 + "px";
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", function () {
        ripple.remove();
      });
    });
  });

  // Book a Consultation -> hand the details to WhatsApp (static site, no backend)
  var form = document.getElementById("appointment-form");
  var status = document.getElementById("form-status");
  var CHECKED = ["name", "phone", "email", "date"];
  var now = new Date();
  var today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(function (n) { return String(n).padStart(2, "0"); })
    .join("-");
  document.getElementById("date").min = today;

  var showErrors = function (errors, names) {
    names.forEach(function (name) {
      document.getElementById(name + "-error").textContent = errors[name] || "";
      document.getElementById(name).setAttribute("aria-invalid", Boolean(errors[name]));
    });
  };
  var readForm = function () { return Object.fromEntries(new FormData(form)); };

  // Once a field has been flagged, clear its message as soon as it is fixed
  form.addEventListener("input", function (event) {
    if (event.target.getAttribute("aria-invalid") !== "true") return;
    showErrors(Booking.validate(readForm(), today), [event.target.name]);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var booking = readForm();
    var errors = Booking.validate(booking, today);
    showErrors(errors, CHECKED);
    var firstBad = CHECKED.find(function (name) { return errors[name]; });
    if (firstBad) {
      status.textContent = "";
      document.getElementById(firstBad).focus();
      return;
    }
    var url = "https://wa.me/918668711889?text=" + encodeURIComponent(Booking.message(booking));
    status.innerHTML =
      "<p><strong>One step left: press Send in WhatsApp.</strong></p>" +
      "<p>Your details are filled in, but Sejal only gets them once you send the message.</p>" +
      '<a target="_blank" rel="noopener">WhatsApp didn\'t open? Open it here</a>';
    status.querySelector("a").href = url;
    status.scrollIntoView({ block: "nearest" });
    window.open(url, "_blank", "noopener");
  });
})();
