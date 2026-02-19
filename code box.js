// =========================
// Code Box - script.js (Ready)
// WhatsApp: 01022467539 -> International: 201022467539
// =========================

// Helpers
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

// رقم الشركة على واتساب (مصر: 20 + بدون الصفر الأول)
const COMPANY_WHATSAPP = "201022467539";

// =========================
// Mobile Nav
// =========================
const navToggle = $("#navToggle");
const navList = $("#navList");

navToggle?.addEventListener("click", () => {
  const open = navList.classList.toggle("show");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

$$('#navList a').forEach(a => {
  a.addEventListener("click", () => navList.classList.remove("show"));
});

// =========================
// Year
// =========================
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// =========================
// Reveal on scroll
// =========================
const revealEls = $$(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => io.observe(el));

// =========================
// Counters
// =========================
const counters = $$("[data-counter]");
const counterIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;

      const el = e.target;
      const target = parseInt(el.getAttribute("data-counter"), 10) || 0;
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const val = Math.floor(p * target);
        el.textContent = val.toString();
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toString();
      }

      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  },
  { threshold: 0.35 }
);

counters.forEach((c) => counterIO.observe(c));

// =========================
// Form Validation
// =========================
function validate(form) {
  let ok = true;

  $$(".field", form).forEach((field) => {
    const input = $("input, select, textarea", field);
    const err = $(".err", field);
    if (!input) return;

    const value = (input.value || "").trim();
    let message = "";

    if (input.hasAttribute("required") && !value) {
      message ="This field is required";
    }

    if (!message && input.name === "whatsapp") {
      // يسمح من 10 إلى 14 رقم (مع تجاهل أي رموز)
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 14) message = "Invalid WhatsApp number";
    }

    if (err) err.textContent = message;
    if (message) ok = false;
  });

  return ok;
}

// =========================
// WhatsApp Sender
// =========================
function openWhatsApp(messageText) {
  const url = `https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(messageText)}`;
  // يفتح في تبويب جديد
  window.open(url, "_blank");
  // لو عايزه في نفس الصفحة بدل تبويب جديد:
  // window.location.href = url;
}

// =========================
// Contact Form -> WhatsApp
// =========================
const contactForm = $("#contactForm");
const formHint = $("#formHint");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (formHint) formHint.textContent = "";

  if (!validate(contactForm)) {
    if (formHint) formHint.textContent = "Please review the data and try again.";
    return;
  }

  const data = Object.fromEntries(new FormData(contactForm).entries());

  const msg =
` Peace be upon you, it's me${data.name}
WhatsApp number: ${data.whatsapp}
Required service: ${data.type}

details:
${data.message}
`;

  openWhatsApp(msg);

  if (formHint) formHint.textContent = "WhatsApp has been opened. ✅";
  contactForm.reset();
});

// =========================
// Modal (Course Booking)
// =========================
const modal = $("#modal");
const modalTitle = $("#modalTitle");
const courseName = $("#courseName");
const courseHint = $("#courseHint");
const courseForm = $("#courseForm");

function openModal(title) {
  if (modalTitle) modalTitle.textContent = "Book a Course";
  if (courseName) courseName.value = title;
  if (courseHint) courseHint.textContent = "";
  modal?.classList.add("show");
  modal?.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal?.classList.remove("show");
  modal?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$$("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const title = btn.getAttribute("data-open-modal") || "Course";
    openModal(title);
  });
});

$$("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("show")) closeModal();
});

// =========================
// Course Form -> WhatsApp
// =========================
courseForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (courseHint) courseHint.textContent = "";

  if (!validate(courseForm)) {
    if (courseHint) courseHint.textContent = "Review the data and try again.";
    return;
  }

  const data = Object.fromEntries(new FormData(courseForm).entries());

  const msg =
` Peace be upon you, it's me ${data.name}
WhatsApp number: ${data.whatsapp}
I want to book the course: ${data.course}
`;

  openWhatsApp(msg);

  if (courseHint) courseHint.textContent = "WhatsApp has been opened. ✅";
  courseForm.reset();

  // اقفل المودال بعد ثواني بسيطة
  setTimeout(closeModal, 600);
});
