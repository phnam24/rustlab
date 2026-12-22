(() => {
  const key = "rustlab-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const isTheme = value => value === "light" || value === "dark";
  let preference;
  let button;
  try {
    preference = localStorage.getItem(key);
  } catch {
    // The theme can still change for the current page.
  }

  function render() {
    const theme = isTheme(preference) ? preference : systemTheme.matches ? "dark" : "light";
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", theme === "dark" ? "#151e1a" : "#fcfdf9"
    );
    if (button) {
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.querySelector("[aria-hidden]").textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  render();
  systemTheme.addEventListener("change", render);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      render();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    button = document.querySelector("#theme-toggle");
    button.hidden = false;
    render();
    button.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Keep the session preference if storage is blocked.
      }
      render();
    });
  });
})();
