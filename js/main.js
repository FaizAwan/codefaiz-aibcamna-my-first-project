// Shared behaviour for every page: mobile menu, dropdown, active link, scroll reveal, footer year.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");

  // Mobile menu toggle
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = open ? "&#10005;" : "&#9776;";
    });
  }

  // Dropdown menus (click on touch / keyboard, hover handled by CSS on desktop).
  // Clicking one dropdown closes the others so the mobile accordion stays tidy.
  document.querySelectorAll(".has-dropdown > .dropdown-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = btn.parentElement;
      const isOpen = parent.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      document.querySelectorAll(".has-dropdown.open").forEach((item) => {
        if (item !== parent) {
          item.classList.remove("open");
          const other = item.querySelector(".dropdown-btn");
          if (other) other.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    document.querySelectorAll(".has-dropdown.open").forEach((item) => {
      if (!item.contains(e.target)) {
        item.classList.remove("open");
        const btn = item.querySelector(".dropdown-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Close with the Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-dropdown.open").forEach((item) => {
      item.classList.remove("open");
      const btn = item.querySelector(".dropdown-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    if (links && links.classList.contains("open") && toggle) {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = "&#9776;";
    }
  });

  // Highlight the current page (including pages inside the "More" dropdown)
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[href]").forEach((a) => {
    if (a.getAttribute("href") === current) {
      a.classList.add("active");
      const parentDropdown = a.closest(".has-dropdown");
      if (parentDropdown) {
        const btn = parentDropdown.querySelector(".dropdown-btn");
        if (btn) btn.classList.add("active");
      }
    }
  });

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Scroll reveal (respects reduced motion)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".card, .faq-item, .stat, .panel, .info-item, .step");
  if (!reduce && "IntersectionObserver" in window) {
    items.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }
});