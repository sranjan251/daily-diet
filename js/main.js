(function () {
  "use strict";

  // Sticky nav background on scroll
  var nav = document.getElementById("nav");
  var onScroll = function () {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.innerHTML = open
      ? '<svg width="24" height="24"><use href="#i-close"/></svg>'
      : '<svg width="24" height="24"><use href="#i-menu"/></svg>';
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
      toggle.innerHTML = '<svg width="24" height="24"><use href="#i-menu"/></svg>';
    });
  });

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

  // Book a Consultation -> send details via WhatsApp (static site, no backend)
  var form = document.getElementById("appointment-form");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var lines = [
      "New consultation request from dailydiet.neovertx.com:",
      "Name: " + document.getElementById("name").value,
      "Phone: " + document.getElementById("phone").value,
      "Email: " + document.getElementById("email").value,
      "Preferred date: " + document.getElementById("date").value,
      "Service: " + document.getElementById("service-select").value,
      "Message: " + document.getElementById("message").value,
    ];
    var text = encodeURIComponent(lines.join("\n"));
    window.location.href = "https://wa.me/918668711889?text=" + text;
  });
})();
