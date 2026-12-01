/** localStorage key for the visitor's light/dark choice. */
export const THEME_KEY = "theme";

/*
 * Applies the saved (or system-preferred) theme before first paint so light
 * users never see a dark flash. Dark is the default, so no-JS visitors get
 * the core brand theme.
 */
export const themeInitScript = `try {
  var theme = localStorage.getItem("${THEME_KEY}");
  if (theme === "light" || (!theme && matchMedia("(prefers-color-scheme: light)").matches)) {
    document.documentElement.classList.add("light");
  }
} catch (e) {}`;
