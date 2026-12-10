/**
 * Vionex Media Group — Official Website Script
 * Handles client-side multi-view navigation, dynamic SEO metadata,
 * active menu states, responsive mobile drawer accessibility, and Web TV controls.
 */

(function () {
  "use strict";

  const WEB_TV_STREAM_URL = "";
  const KICK_CHANNEL_URL = "https://kick.com/VionexMusicTV";
  const DEFAULT_ROUTE = "home";

  const PAGE_METADATA = {
    home: {
      title: "Vionex Media Group — Independent International Music & Media",
      description:
        "Vionex Media Group is an independent international media brand operating Vionex Music TV and Vionex Radio."
    },
    about: {
      title: "About Us — Vionex Media Group",
      description:
        "Learn about Vionex Media Group, our independent media identity, mission, and international digital broadcasting operations."
    },
    projects: {
      title: "Our Projects — Vionex Media Group",
      description:
        "Explore Vionex Media Group's flagship projects: Vionex Music TV on Web TV & Kick and Vionex Radio on IsMyRadio."
    },
    "music-tv": {
      title: "Vionex Music TV — Web TV & International Music Television | Vionex Media Group",
      description:
        "Watch Vionex Music TV live on Web TV or Kick. International music videos, contemporary hits, and curated thematic programming blocks."
    },
    radio: {
      title: "Vionex Radio — International Internet Radio | Vionex Media Group",
      description:
        "Listen live to Vionex Radio on IsMyRadio. Continuous international music streaming from Vionex Media Group."
    },
    contact: {
      title: "Contact — Vionex Media Group",
      description:
        "Official broadcast links and corporate contact information for Vionex Media Group."
    }
  };

  const views = document.querySelectorAll(".page-view");
  const navLinks = document.querySelectorAll(".nav-link");
  const routeTriggers = document.querySelectorAll("[data-route]");
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const metaDescriptionTag = document.querySelector('meta[name="description"]');
  const ogTitleTag = document.querySelector('meta[property="og:title"]');
  const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
  const yearSpan = document.getElementById("current-year");

  /* Web TV Stage & Transport Elements */
  const tvVideo = document.getElementById("vmgTvVideo");
  const tvPosterStage = document.getElementById("vmgTvPosterStage");
  const tvReloadBtn = document.getElementById("vmgTvReloadBtn");
  const tvPlayPauseBtn = document.getElementById("vmgTvPlayPauseBtn");
  const tvTimeLabel = document.getElementById("vmgTvTimeLabel");
  const tvSeekBar = document.getElementById("vmgTvSeekBar");
  const tvMuteBtn = document.getElementById("vmgTvMuteBtn");
  const tvVolumeBar = document.getElementById("vmgTvVolumeBar");
  const tvPipBtn = document.getElementById("vmgTvPipBtn");
  const tvFullscreenBtn = document.getElementById("vmgTvFullscreenBtn");
  const tvScreenArea = document.querySelector(".vmg-tv-screen-area");

  function closeMobileMenu() {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMobileMenu() {
    if (!primaryNav || !menuToggle) return;
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("open", !isExpanded);
  }

  function updateSeoMetadata(routeKey) {
    const meta = PAGE_METADATA[routeKey] || PAGE_METADATA[DEFAULT_ROUTE];
    document.title = meta.title;

    if (metaDescriptionTag) {
      metaDescriptionTag.setAttribute("content", meta.description);
    }
    if (ogTitleTag) {
      ogTitleTag.setAttribute("content", meta.title);
    }
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute("content", meta.description);
    }
  }

  function activateRoute(rawRoute, options = { updateHash: true, scrollTop: true }) {
    const routeKey = Object.prototype.hasOwnProperty.call(PAGE_METADATA, rawRoute)
      ? rawRoute
      : DEFAULT_ROUTE;

    views.forEach((section) => {
      const isMatch = section.getAttribute("data-view") === routeKey;
      section.hidden = !isMatch;
      section.classList.toggle("active", isMatch);
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-route") === routeKey;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    updateSeoMetadata(routeKey);
    closeMobileMenu();

    if (options.updateHash && window.location.hash !== `#${routeKey}`) {
      history.pushState({ route: routeKey }, "", `#${routeKey}`);
    }

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function getRouteFromHash() {
    const hash = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(PAGE_METADATA, hash) ? hash : DEFAULT_ROUTE;
  }

  /* Web TV Stage & Transport Controls */
  function setTvPosterMode() {
    if (tvVideo) {
      tvVideo.pause();
      tvVideo.removeAttribute("src");
      tvVideo.load();
      tvVideo.classList.add("is-hidden");
    }
    if (tvPosterStage) {
      tvPosterStage.classList.remove("is-hidden");
    }
    if (tvPlayPauseBtn) {
      tvPlayPauseBtn.innerHTML = "&#9654;";
    }
  }

  function loadTvStream() {
    const url = WEB_TV_STREAM_URL.trim();
    if (!url) {
      setTvPosterMode();
      return;
    }

    if (tvPosterStage) {
      tvPosterStage.classList.add("is-hidden");
    }
    if (tvVideo) {
      tvVideo.classList.remove("is-hidden");
      tvVideo.src = url;
      tvVideo.load();
      tvVideo.play().catch(() => {});
    }
  }

  if (tvReloadBtn) {
    tvReloadBtn.addEventListener("click", loadTvStream);
  }

  if (tvPlayPauseBtn && tvVideo) {
    tvPlayPauseBtn.addEventListener("click", () => {
      if (!WEB_TV_STREAM_URL.trim()) {
        loadTvStream();
        return;
      }
      if (tvVideo.paused) {
        tvVideo.play().catch(() => {});
      } else {
        tvVideo.pause();
      }
    });

    tvVideo.addEventListener("play", () => {
      tvPlayPauseBtn.innerHTML = "&#10074;&#10074;";
    });

    tvVideo.addEventListener("pause", () => {
      tvPlayPauseBtn.innerHTML = "&#9654;";
    });

    tvVideo.addEventListener("timeupdate", () => {
      const current = Math.floor(tvVideo.currentTime || 0);
      const mins = Math.floor(current / 60);
      const secs = String(current % 60).padStart(2, "0");
      if (tvTimeLabel) {
        tvTimeLabel.textContent = `${mins}:${secs}`;
      }
      if (tvSeekBar && tvVideo.duration && Number.isFinite(tvVideo.duration)) {
        tvSeekBar.value = String(Math.floor((tvVideo.currentTime / tvVideo.duration) * 100));
      }
    });

    tvVideo.addEventListener("error", () => {
      setTvPosterMode();
    });
  }

  if (tvSeekBar && tvVideo) {
    tvSeekBar.addEventListener("input", () => {
      if (tvVideo.duration && Number.isFinite(tvVideo.duration)) {
        tvVideo.currentTime = (Number(tvSeekBar.value) / 100) * tvVideo.duration;
      }
    });
  }

  if (tvVolumeBar && tvVideo) {
    tvVolumeBar.addEventListener("input", () => {
      tvVideo.volume = Number(tvVolumeBar.value);
      tvVideo.muted = tvVideo.volume === 0;
    });
  }

  if (tvMuteBtn && tvVideo) {
    tvMuteBtn.addEventListener("click", () => {
      tvVideo.muted = !tvVideo.muted;
      tvMuteBtn.innerHTML = tvVideo.muted ? "&#128263;" : "&#128266;";
    });
  }

  if (tvPipBtn && tvVideo && document.pictureInPictureEnabled) {
    tvPipBtn.addEventListener("click", async () => {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else if (!tvVideo.classList.contains("is-hidden")) {
          await tvVideo.requestPictureInPicture();
        }
      } catch (_) {}
    });
  }

  if (tvFullscreenBtn && tvScreenArea) {
    tvFullscreenBtn.addEventListener("click", async () => {
      try {
        if (!document.fullscreenElement) {
          await tvScreenArea.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch (_) {}
    });
  }

  routeTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const targetRoute = trigger.getAttribute("data-route");
      if (!targetRoute) return;
      event.preventDefault();
      activateRoute(targetRoute, { updateHash: true, scrollTop: true });

      if (trigger.getAttribute("data-open-kick") === "true") {
        window.open(KICK_CHANNEL_URL, "_blank", "noopener,noreferrer");
      }
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMobileMenu);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav || !menuToggle) return;
    if (
      primaryNav.classList.contains("open") &&
      !primaryNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  window.addEventListener("popstate", () => {
    activateRoute(getRouteFromHash(), { updateHash: false, scrollTop: true });
  });

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  loadTvStream();
  activateRoute(getRouteFromHash(), { updateHash: false, scrollTop: false });
})();
