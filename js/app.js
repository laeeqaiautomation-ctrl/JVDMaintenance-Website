(() => {
  "use strict";

  const WHATSAPP_NUMBER = "27657402295";
  const form = document.getElementById("quote-form");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  const serviceSelect = document.getElementById("service");
  const description = document.getElementById("description");
  const charCount = document.getElementById("char-count");

  const setMenu = (open) => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("is-open") &&
          !nav.contains(event.target) &&
          !menuToggle.contains(event.target)) setMenu(false);
    });
  }

  document.querySelectorAll(".service-quote").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("data-service");
      if (selected && serviceSelect) serviceSelect.value = selected;
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => document.getElementById("customer-name")?.focus({ preventScroll: true }), 450);
    });
  });

  if (description && charCount) {
    const updateCount = () => { charCount.textContent = `${description.value.length} / 600`; };
    description.addEventListener("input", updateCount);
    updateCount();
  }

  const fields = {
    name: document.getElementById("customer-name"),
    suburb: document.getElementById("suburb"),
    service: serviceSelect,
    description
  };

  const errorElements = {
    name: document.getElementById("name-error"),
    suburb: document.getElementById("suburb-error"),
    service: document.getElementById("service-error"),
    description: document.getElementById("description-error")
  };

  function setError(key, message) {
    const field = fields[key];
    const error = errorElements[key];
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
  }

  function cleanText(value) {
    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  }

  function validate() {
    const values = {
      name: cleanText(fields.name.value),
      suburb: cleanText(fields.suburb.value),
      service: fields.service.value,
      urgency: document.getElementById("urgency").value,
      description: cleanText(fields.description.value)
    };
    let valid = true;

    const checks = [
      ["name", values.name.length >= 2 && values.name.length <= 70, "Enter your name (2–70 characters)."],
      ["suburb", values.suburb.length >= 2 && values.suburb.length <= 70, "Enter your suburb (2–70 characters)."],
      ["service", Boolean(values.service), "Choose the service you need."],
      ["description", values.description.length >= 5 && values.description.length <= 600, "Describe the job (5–600 characters)."]
    ];

    checks.forEach(([key, passes, message]) => {
      setError(key, passes ? "" : message);
      if (!passes) valid = false;
    });

    return { valid, values };
  }

  Object.entries(fields).forEach(([key, field]) => {
    field?.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") setError(key, "");
    });
    field?.addEventListener("change", () => {
      if (field.getAttribute("aria-invalid") === "true") setError(key, "");
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.getElementById("form-status");
      const result = validate();

      if (!result.valid) {
        status.textContent = "Please check the highlighted fields.";
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      const { values } = result;
      const message = [
        "JVD GENERAL MAINTENANCE INSTALLERS — NEW JOB REQUEST",
        "",
        `Customer: ${values.name}`,
        `Suburb: ${values.suburb}`,
        `Service: ${values.service}`,
        `Urgency: ${values.urgency}`,
        "",
        "Job description:",
        values.description,
        "",
        "I can send photographs of the job in this WhatsApp conversation.",
        "",
        "Please let me know the next steps. Thank you."
      ].join("\n");

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      status.textContent = "Opening WhatsApp. Review your message and press Send there.";
      window.location.assign(url);
    });
  }

  // The button starts disabled so the form can never submit without this script.
  const submit = form?.querySelector('button[type="submit"]');
  if (submit) submit.disabled = false;
  const fallback = document.getElementById("form-fallback");
  if (fallback) fallback.hidden = true;

  // The fixed bar would cover the form, so hide it while the form is in view.
  const actionBar = document.querySelector(".mobile-action-bar");
  if (form && actionBar && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      actionBar.classList.toggle("is-hidden", entry.isIntersecting);
    }, { rootMargin: "0px 0px -35% 0px" }).observe(form);
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
