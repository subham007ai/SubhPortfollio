export type Theme = "dark" | "light";
const storageKey = "subham-theme";

// Apply before first paint; defaults to dark (Chiaroscuro Gallery) unless user chose light.
export const themeInitScript = `try {
  var saved = localStorage.getItem('${storageKey}');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved;
  }
} catch {}`;

export function restoreTheme() {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
  } catch {
    // Retain the in-memory preference if storage is unavailable.
  }
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // A blocked storage API should only affect persistence.
  }
}
