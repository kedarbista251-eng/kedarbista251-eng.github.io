/* Kedar Bista — Portfolio interactions (vanilla JS, no dependencies) */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Year ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header border on scroll ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const toggle = $("#nav-toggle");
  const links = $("#nav-links");
  const setNav = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", links).forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 6, 5) * 40}ms`;
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Active nav link ---------- */
  const navMap = new Map($$(".nav-links a").map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = navMap.get(entry.target.id);
          if (link && entry.isIntersecting) {
            navMap.forEach((l) => l.classList.remove("is-current"));
            link.classList.add("is-current");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => spy.observe(s));
  }

  /* ---------- Project filter ---------- */
  const filters = $$(".filter");
  const projects = $$(".project");
  const empty = $("#empty-state");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      let shown = 0;
      projects.forEach((card) => {
        const match = f === "all" || card.dataset.cats.split(" ").includes(f);
        card.classList.toggle("is-hidden", !match);
        card.classList.remove("is-entering");
        if (match) {
          shown++;
          card.classList.add("is-visible");
          void card.offsetWidth; // restart animation
          card.classList.add("is-entering");
        }
      });
      empty.hidden = shown !== 0;
    });
  });

  /* ---------- Email button + contact form ---------- */
  const emailBtn = $("#email-btn");
  const email = (emailBtn.dataset.email || "").trim();
  const isPlaceholder = !email || email === "hello@example.com";

  if (!isPlaceholder) {
    emailBtn.href = `mailto:${email}`;
  } else {
    // Placeholder email not yet configured — guide visitors to the form instead.
    emailBtn.addEventListener("click", (e) => {
      e.preventDefault();
      $("#cf-name").focus();
    });
  }

  const form = $("#contact-form");
  const status = $("#form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = ["cf-name", "cf-email", "cf-message"].map((id) => $("#" + id));
    let valid = true;
    fields.forEach((input) => {
      const ok = input.checkValidity() && input.value.trim() !== "";
      input.parentElement.classList.toggle("has-error", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      status.textContent = "Please fill in all fields with a valid email.";
      status.classList.add("is-error");
      return;
    }
    status.classList.remove("is-error");

    if (isPlaceholder) {
      status.textContent = "Email isn't configured yet — reach out on GitHub for now.";
      return;
    }

    const [name, from, message] = fields.map((f) => f.value.trim());
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email client…";
  });

  $$("#contact-form input, #contact-form textarea").forEach((el) =>
    el.addEventListener("input", () => el.parentElement.classList.remove("has-error"))
  );
})();
