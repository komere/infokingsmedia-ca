(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");

  function setOpen(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  }

  toggle?.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav?.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) setOpen(false);
  });

  function onScroll() {
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const range = document.querySelector("#q-service-minutes");
  const output = document.querySelector("#minutesValue");
  if (range && output) {
    const sync = function () {
      output.textContent = range.value;
    };
    range.addEventListener("input", sync);
    sync();
  }

  document.querySelectorAll("form[action*='formsubmit.co']").forEach(function (form) {
    form.addEventListener("submit", function () {
      const button = form.querySelector("[type='submit']");
      if (button && !button.disabled) {
        button.disabled = true;
        button.textContent = "Sending…";
      }
    });
  });
})();
