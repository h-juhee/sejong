const currentYear = document.querySelector("#currentYear");
const siteHeader = document.querySelector("[data-site-header]");
const navLinks = document.querySelectorAll(".site-nav a");
const gnbLinks = document.querySelectorAll(".gnb-link");
const menuToggle = document.querySelector("[data-menu-toggle]");
const topButton = document.querySelector("[data-top-button]");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (siteHeader) {
  const syncHeaderState = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });
}

if (siteHeader && menuToggle) {
  const mobileMenuQuery = window.matchMedia("(max-width: 900px)");

  const closeMenu = () => {
    siteHeader.classList.remove("is-menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-menu-locked");
    document
      .querySelectorAll(".gnb-item.is-submenu-open")
      .forEach((item) => item.classList.remove("is-submenu-open"));
  };

  const toggleMenu = () => {
    const isOpen = siteHeader.classList.toggle("is-menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("is-menu-locked", isOpen);

    if (!isOpen) {
      document
        .querySelectorAll(".gnb-item.is-submenu-open")
        .forEach((item) => item.classList.remove("is-submenu-open"));
    }
  };

  menuToggle.addEventListener("click", toggleMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (!mobileMenuQuery.matches) {
      closeMenu();
    }
  });

  gnbLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!mobileMenuQuery.matches) {
        return;
      }

      const item = link.closest(".gnb-item");
      const submenu = item?.querySelector(".lnb");

      if (!item || !submenu) {
        closeMenu();
        return;
      }

      event.preventDefault();
      const isOpen = item.classList.contains("is-submenu-open");

      document
        .querySelectorAll(".gnb-item.is-submenu-open")
        .forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove("is-submenu-open");
          }
        });

      item.classList.toggle("is-submenu-open", !isOpen);
    });
  });

  document.querySelectorAll(".lnb a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (link.classList.contains("gnb-link") && window.matchMedia("(max-width: 900px)").matches) {
      return;
    }

    navLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

if (topButton) {
  const syncTopButtonState = () => {
    topButton.classList.toggle("is-visible", window.scrollY > 320);
  };

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  syncTopButtonState();
  window.addEventListener("scroll", syncTopButtonState, { passive: true });
}
