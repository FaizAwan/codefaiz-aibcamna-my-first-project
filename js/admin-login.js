// Handles the admin login form.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("login-form");
  const errorEl = document.getElementById("login-error");

  // If already signed in, go straight to the dashboard.
  if (LJAuth.isLoggedIn()) {
    location.replace("index.html");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (LJAuth.login(username, password)) {
      location.replace("index.html");
    } else {
      errorEl.classList.add("show");
      document.getElementById("password").value = "";
      document.getElementById("password").focus();
    }
  });
});