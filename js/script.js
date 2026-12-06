document.documentElement.classList.add("js-enabled");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeNavigation() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavigation();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 701px)").matches) closeNavigation();
  });
}

const form = document.querySelector("#contact-form");
const formNotice = document.querySelector("#form-notice");
const fields = [
  { input: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name (at least 2 characters)." },
  { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { input: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please enter a message of at least 10 characters." },
];

function getFieldError(field) {
  const value = field.input.value.trim();
  if (!value) return field.message;
  if (field.input.type === "email" && !field.input.validity.valid) return field.message;
  if (field.input.minLength > 0 && value.length < field.input.minLength) return field.message;
  return "";
}

function validateField(field) {
  const message = getFieldError(field);
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  field.error.textContent = message;
  return !message;
}

if (form && formNotice) {
  fields.forEach((field) => {
    field.input.addEventListener("input", () => validateField(field));
    field.input.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      formNotice.classList.remove("is-success");
      formNotice.textContent = "Please correct the highlighted fields. Your message has not been sent.";
      fields.find((field) => getFieldError(field))?.input.focus();
      return;
    }

    formNotice.classList.add("is-success");
    formNotice.textContent = "Your details look valid. This portfolio has no message-delivery service yet, so nothing was sent or stored.";
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll(".section-heading, .about-copy, .interest-card, .skill-card, .project-card, .education-card, .development-column, .contact-form");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((element) => element.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
}
