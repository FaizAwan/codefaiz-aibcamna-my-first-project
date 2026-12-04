// Client-side validation for every form marked data-validate.
// Valid submissions are saved to the admin panel:
//   data-type="booking"  -> saved as a booking
//   any other type       -> saved as an enquiry (source = data-source or page name)
// Fields are read by their name attributes, so the mapping is explicit.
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
      const saved = saveSubmission(form);
      form.reset();
      if (success) {
        success.textContent = saved
          ? "Thank you! Your request has been received and we will contact you shortly."
          : success.textContent;
        success.style.display = "block";
      }
    } else if (success) {
      success.style.display = "none";
    }
  });
});

// Read a field value by its name attribute.
function fieldValue(form, name) {
  const el = form.querySelector('[name="' + name + '"]');
  return el ? el.value.trim() : "";
}

// Save a valid submission to the admin data store.
// Returns true when the submission was stored.
function saveSubmission(form) {
  if (typeof LJData === "undefined") return false;

  const type = form.getAttribute("data-type") || "enquiry";
  const source = form.getAttribute("data-source") || document.title.split("|")[0].trim();

  if (type === "booking") {
    LJData.addBooking({
      name: fieldValue(form, "name"),
      email: fieldValue(form, "email"),
      phone: fieldValue(form, "phone"),
      area: fieldValue(form, "area"),
      time: fieldValue(form, "time"),
      message: fieldValue(form, "message"),
      source: source
    });
    return true;
  }

  // Enquiries: contact form, partner applications, retainer requests, etc.
  const topic = fieldValue(form, "topic") || fieldValue(form, "type") || source;
  const company = fieldValue(form, "company");
  const message = fieldValue(form, "message");

  LJData.addEnquiry({
    name: fieldValue(form, "name"),
    email: fieldValue(form, "email"),
    phone: fieldValue(form, "phone"),
    topic: topic,
    company: company,
    message: company ? "Company: " + company + "\n\n" + message : message,
    source: source
  });
  return true;
}

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});