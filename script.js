document.addEventListener("DOMContentLoaded", () => {
  // Set current copyright year automatically
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu when clicking a navigation link
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight active navigation link on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav .nav-link");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Refresh Web TV iframe button (useful if stream buffers)
  const reloadTvBtn = document.getElementById("reloadTvBtn");
  const tvFrame = document.getElementById("vionexTvFrame");

  if (reloadTvBtn && tvFrame) {
    reloadTvBtn.addEventListener("click", () => {
      const streamUrl = tvFrame.getAttribute("src");
      reloadTvBtn.textContent = "Refreshing...";
      tvFrame.setAttribute("src", "");

      setTimeout(() => {
        tvFrame.setAttribute("src", streamUrl);
        reloadTvBtn.textContent = "↻ Refresh Player";
      }, 250);
    });
  }
});
