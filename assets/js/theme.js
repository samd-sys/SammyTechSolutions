
(function () {
  "use strict";

  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");

  function updateTheme(theme) {
    root.setAttribute("data-theme", theme);

    localStorage.setItem("sammytech-theme", theme);

    if (toggle) {
      const isDark = theme === "dark";

      toggle.textContent = isDark ? "☀" : "☾";

      toggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );

      toggle.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    const metaTheme = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#0b1220" : "#ffffff"
      );
    }
  }

  // Initialize selected theme
  const savedTheme = localStorage.getItem("sammytech-theme");

  const preferredTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches ? "dark" : "light";

  updateTheme(savedTheme || preferredTheme);

  // Toggle theme
  if (toggle) {
    toggle.addEventListener("click", function () {
      const currentTheme = root.getAttribute("data-theme");

      updateTheme(
        currentTheme === "dark" ? "light" : "dark"
      );
    });
  }
})();
