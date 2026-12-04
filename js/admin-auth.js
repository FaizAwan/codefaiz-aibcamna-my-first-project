// Demo authentication for the admin panel.
// Credentials: username "admin", password "admin" (changeable in Settings).
// NOTE: front-end login is for demonstration only. Anyone can read this file.
// For real client data, move authentication to a server with hashed passwords.
(function () {
  const SESSION_KEY = "lj_admin_session";
  const CRED_KEY = "lj_admin_credentials";
  const DEFAULT_USER = "admin";
  const DEFAULT_PASS = "admin";

  function getCredentials() {
    try {
      const saved = JSON.parse(localStorage.getItem(CRED_KEY));
      if (saved && saved.username && saved.password) return saved;
    } catch (e) { /* ignore corrupt data */ }
    return { username: DEFAULT_USER, password: DEFAULT_PASS };
  }

  function login(username, password) {
    const creds = getCredentials();
    if (username === creds.username && password === creds.password) {
      sessionStorage.setItem(SESSION_KEY, "1");
      return true;
    }
    return false;
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  }

  function setCredentials(username, password) {
    localStorage.setItem(CRED_KEY, JSON.stringify({ username: username, password: password }));
  }

  // Redirect to the login page if the visitor is not signed in.
  function requireAuth() {
    if (!isLoggedIn()) {
      const onLogin = location.pathname.split("/").pop() === "login.html";
      if (!onLogin) location.replace("login.html");
    }
  }

  window.LJAuth = {
    login: login,
    logout: logout,
    isLoggedIn: isLoggedIn,
    requireAuth: requireAuth,
    setCredentials: setCredentials,
    getCredentials: getCredentials
  };

  // Protect every admin page except the login page itself.
  if (location.pathname.split("/").pop() !== "login.html") {
    requireAuth();
  }
})();