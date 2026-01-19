// main.js - Highlight active menu link + footer year
(function () {
  const path = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
