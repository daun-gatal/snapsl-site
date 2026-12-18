/* Applies a saved Light or Dark choice before the page paints. */
try {
  const theme = localStorage.getItem("snapsl-theme");
  if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
} catch (_) { /* storage may be off */ }
