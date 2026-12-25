/* Synchronous OS-auto theme init (zero FOUC): manual override > OS prefers-color-scheme */
(function () {
  var theme;
  try {
    theme = localStorage.getItem("zvirox-theme");
  } catch (e) {}
  if (theme !== "light" && theme !== "dark") {
    theme =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#160709" : "#FFFFFF");
})();
