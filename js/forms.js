// Client-side validation for the contact and booking forms.
// Valid submissions are also saved as enquiries or bookings for the admin panel.
document.querySelectorAll("form[data-validate]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll("[required]").forEach((field) => {
      const errorEl = field.parentElement.querySelector(".error-text");
      let ok = field.value.trim() !== "";

      if (ok && field.type === "email") {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      }
      if (ok && field.type === "tel") {
        ok = /^[0-9+\-\s()]{7,}$/.test(field.value.trim());
      }

      field.classList.toggle("invalid", !ok);
      if (errorEl) errorEl.style.display = ok ? "none" : "block";
      if (!ok) valid = false;
    });

    const success = form.parentElement.querySelector(".form-success");
    if (valid) {
      saveSubmission(form);
      form.reset();
      if (success) success.style.display = "block";
    } else if (success) {
      success.style.display = "none";
    }
  });
});

// Save a valid submission to the admin data store (if it is loaded on this page).
function saveSubmission(form) {
  if (typeof LJData === "undefined") return;

  const get = (selector) => {
    const el = form.querySelector(selector);
    return el ? el.value.trim() : "";
  };

  const isBooking = form.closest("body") && location.pathname.split("/").pop() === "book.html";

  if (isBooking) {
    LJData.addBooking({
      name: get('input[type="text"]'),
      email: get('input[type="email"]'),
      phone: get('input[type="tel"]'),
      area: get("select"),
      time: form.querySelectorAll("select")[1] ? form.querySelectorAll("select")[1].value : "",
      message: get("textarea")
    });
  } else {
    LJData.addEnquiry({
      name: get('input[type="text"]'),
      email: get('input[type="email"]'),
      topic: get("select"),
      message: get("textarea")
    });
  }
}

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});