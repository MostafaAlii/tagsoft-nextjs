export const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'}catch(e){}`;

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}
