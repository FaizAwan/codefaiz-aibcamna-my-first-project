// Settings page: firm details, admin password change and data tools.
document.addEventListener("DOMContentLoaded", function () {
  const SETTINGS_KEY = "lj_firm_settings";

  // Load saved firm details
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    if (saved) {
      if (saved.firm) document.getElementById("s-firm").value = saved.firm;
      if (saved.email) document.getElementById("s-email").value = saved.email;
      if (saved.phone) document.getElementById("s-phone").value = saved.phone;
      if (saved.address) document.getElementById("s-address").value = saved.address;
    }
  } catch (e) { /* ignore */ }

  document.getElementById("settings-form").addEventListener("submit", function (e) {
    e.preventDefault();
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      firm: document.getElementById("s-firm").value.trim(),
      email: document.getElementById("s-email").value.trim(),
      phone: document.getElementById("s-phone").value.trim(),
      address: document.getElementById("s-address").value.trim()
    }));
    flash("settings-saved");
  });

  document.getElementById("password-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const errorEl = document.getElementById("password-error");
    const pass = document.getElementById("p-new").value;
    const confirmPass = document.getElementById("p-confirm").value;

    if (pass.length < 4) {
      errorEl.textContent = "Password must be at least 4 characters.";
      errorEl.classList.add("show");
      return;
    }
    if (pass !== confirmPass) {
      errorEl.textContent = "The passwords do not match.";
      errorEl.classList.add("show");
      return;
    }

    errorEl.classList.remove("show");
    const current = LJAuth.getCredentials();
    LJAuth.setCredentials(current.username, pass);
    this.reset();
    flash("password-saved");
  });

  document.getElementById("load-demo").addEventListener("click", function () {
    if (confirm("Replace current data with demo entries?")) {
      LJData.loadDemo();
      alert("Demo data loaded. Open Dashboard to see it.");
    }
  });

  document.getElementById("clear-data").addEventListener("click", function () {
    if (confirm("Delete ALL enquiries and bookings on this device? This cannot be undone.")) {
      LJData.clearAll();
      alert("All data cleared.");
    }
  });

  function flash(id) {
    const el = document.getElementById(id);
    el.hidden = false;
    setTimeout(function () { el.hidden = true; }, 2500);
  }
});