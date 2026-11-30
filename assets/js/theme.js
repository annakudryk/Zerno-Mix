const THEME_STORAGE_KEY = "zerno-theme";

function getSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch (error) {
    console.warn("Unable to read the saved theme preference.", error);
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", `Увімкнути ${isDark ? "світлу" : "темну"} тему`);
    button.setAttribute("aria-pressed", String(isDark));
    button.querySelector("[data-theme-label]").textContent = isDark
      ? "Світла тема"
      : "Темна тема";
    button.querySelector('[data-theme-icon="sun"]').hidden = !isDark;
    button.querySelector('[data-theme-icon="moon"]').hidden = isDark;
  });
}

function toggleTheme() {
  const theme = document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";
  applyTheme(theme);

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn("Unable to save the theme preference.", error);
  }
}

window.getSavedTheme = getSavedTheme;
window.applyTheme = applyTheme;
window.toggleTheme = toggleTheme;

applyTheme(getSavedTheme());
document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", toggleTheme);
});
