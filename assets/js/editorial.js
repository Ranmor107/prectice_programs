document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-site-nav]");

  const setMenuState = (open) => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  };

  menuButton?.addEventListener("click", () => {
    setMenuState(menuButton.getAttribute("aria-expanded") !== "true");
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuState(false);
  });

  const progress = document.querySelector("[data-reading-progress]");
  let progressQueued = false;

  const updateProgress = () => {
    if (progress) {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const value = available > 0 ? Math.min(window.scrollY / available, 1) : 0;
      progress.style.width = `${value * 100}%`;
    }
    progressQueued = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!progressQueued) {
        progressQueued = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true },
  );
  updateProgress();

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px" },
    );
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  const tocLinks = [...document.querySelectorAll("[data-toc] a[href^='#']")];
  const tocSections = tocLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if (tocSections.length && "IntersectionObserver" in window) {
    const tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        tocSections.forEach(({ link, target }) => {
          link.classList.toggle("is-active", target === visible.target);
        });
      },
      { rootMargin: "-18% 0px -64%", threshold: [0, 0.2] },
    );
    tocSections.forEach(({ target }) => tocObserver.observe(target));
  }

  const lightbox = document.querySelector("[data-lightbox-dialog]");
  const lightboxImage = lightbox?.querySelector("[data-lightbox-image]");
  const lightboxCaption = lightbox?.querySelector("[data-lightbox-caption]");
  let lightboxTrigger = null;

  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      const thumbnail = button.querySelector("img");
      lightboxTrigger = button;
      lightboxImage.src = button.dataset.full || thumbnail?.currentSrc || thumbnail?.src || "";
      lightboxImage.alt = thumbnail?.alt || "纪实照片放大图";
      if (lightboxCaption) {
        lightboxCaption.textContent = button.dataset.caption || thumbnail?.alt || "";
      }
      lightbox.showModal();
    });
  });

  lightbox?.querySelector("[data-lightbox-close]")?.addEventListener("click", () => {
    lightbox.close();
  });

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox?.addEventListener("close", () => {
    if (lightboxImage) lightboxImage.src = "";
    lightboxTrigger?.focus();
  });

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
});
