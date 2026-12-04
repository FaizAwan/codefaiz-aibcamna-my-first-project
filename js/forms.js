// Client-side validation for the contact and booking forms.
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
      form.reset();
      if (success) success.style.display = "block";
    } else if (success) {
      success.style.display = "none";
    }
  });
});

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});