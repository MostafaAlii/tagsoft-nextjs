export type Theme = "light" | "dark";

// The visitor's saved choice wins; otherwise the project default applies.
export function applyTheme(fallback: Theme) {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {}
  document.documentElement.dataset.theme =
    saved === "dark" || saved === "light" ? saved : fallback;
}

export const getThemeScript = (fallback: Theme) =>
  `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t==='dark'||t==='light'?t:'${fallback}'})()`;

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}
