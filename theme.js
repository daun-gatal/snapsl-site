/* Runs before the page paints: a saved Light or Dark choice, and a saved language choice. */
try {
  const theme = localStorage.getItem("snapsl-theme");
  if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
  /* Only for visitors who tapped ID before. Nobody is moved on a guess, so search engines see every page. */
  if (localStorage.getItem("snapsl-lang") === "id" && document.documentElement.lang === "en" && document.querySelector('link[hreflang="id"]')) {
    location.replace("/id" + location.pathname + location.search + location.hash);
  }
} catch (_) { /* storage may be off */ }
