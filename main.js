const tabButtons = document.querySelectorAll("[data-tab-button]");
const tabPanels = document.querySelectorAll("[data-tab-panel]");
const equipmentButtons = document.querySelectorAll("[data-equipment-button]");
const equipmentPanels = document.querySelectorAll("[data-equipment-panel]");
const heroSwiper = null;
const tourSwiper = document.querySelector("[data-tour-swiper]");
const signatureSection = document.querySelector(".signature-section");
const departmentsSection = document.querySelector(".section-departments");
const sectionHeadings = document.querySelectorAll(".section-heading");
const philosophyCopy = document.querySelector(".philosophy-copy");
const doctorTextBlocks = document.querySelectorAll(".doctor-intro, .section-doctor .profile-copy");

if (heroSwiper && window.Swiper) {
  new Swiper(heroSwiper, {
    loop: true,
    speed: 800,
    grabCursor: true,
    autoplay: {
      delay: 3800,
      disableOnInteraction: false,
      pauseOnMouseEnter: false,
      waitForTransition: true,
    },
    pagination: {
      el: ".hero-swiper .swiper-pagination",
      clickable: true,
      bulletElement: "button",
      renderBullet: (index, className) =>
        `<button class="${className}" type="button" aria-label="${index + 1}번 메인 비주얼 보기"></button>`,
    },
    navigation: {
      nextEl: ".hero-swiper .swiper-button-next",
      prevEl: ".hero-swiper .swiper-button-prev",
    },
  });
}

const initTourFallback = () => {
  const wrapper = tourSwiper?.querySelector(".swiper-wrapper");
  const slides = [...(tourSwiper?.querySelectorAll(".swiper-slide") ?? [])];
  const pagination = tourSwiper?.querySelector(".swiper-pagination");

  if (!tourSwiper || !wrapper || slides.length === 0) {
    return;
  }

  let activeIndex = 0;
  const bullets = slides.map((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swiper-pagination-bullet";
    button.setAttribute("aria-label", `${index + 1}번 병원 둘러보기 보기`);
    button.addEventListener("click", () => {
      activeIndex = index;
      updateTourFallback();
    });
    pagination?.append(button);
    return button;
  });

  const updateTourFallback = () => {
    const activeSlide = slides[activeIndex];
    const activeCenter = activeSlide.offsetLeft + activeSlide.offsetWidth / 2;

    wrapper.style.transform = `translateX(calc(50% - ${activeCenter}px))`;
    slides.forEach((slide, index) => {
      slide.classList.toggle("swiper-slide-active", index === activeIndex);
    });
    bullets.forEach((bullet, index) => {
      bullet.classList.toggle("swiper-pagination-bullet-active", index === activeIndex);
    });
  };

  window.addEventListener("resize", updateTourFallback);
  updateTourFallback();

  window.setInterval(() => {
    activeIndex = (activeIndex + 1) % slides.length;
    updateTourFallback();
  }, 2600);
};

const initTourMarquee = () => {
  const wrapper = tourSwiper?.querySelector(".swiper-wrapper");
  const slides = [...(tourSwiper?.querySelectorAll(".swiper-slide") ?? [])];

  if (!tourSwiper || !wrapper || slides.length === 0) {
    return;
  }

  slides.forEach((slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.tabIndex = -1;
    wrapper.append(clone);
  });

  tourSwiper.classList.add("is-marquee");
};

initTourMarquee();

const activateTabs = (activeKey) => {
  tabButtons.forEach((button) => {
    button.setAttribute("aria-selected", String(button.dataset.tabButton === activeKey));
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.tabPanel === activeKey);
  });
};

const activateEquipment = (activeKey) => {
  equipmentButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.equipmentButton === activeKey));
  });

  equipmentPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.equipmentPanel === activeKey);
  });
};

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateTabs(button.dataset.tabButton);
  });
});

equipmentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateEquipment(button.dataset.equipmentButton);
  });
});

if (sectionHeadings.length > 0) {
  if ("IntersectionObserver" in window) {
    const headingObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-heading-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -12% 0px",
      },
    );

    sectionHeadings.forEach((heading) => {
      headingObserver.observe(heading);
    });
  } else {
    sectionHeadings.forEach((heading) => {
      heading.classList.add("is-heading-visible");
    });
  }
}

if (philosophyCopy) {
  if ("IntersectionObserver" in window) {
    const philosophyObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-philosophy-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -16% 0px",
      },
    );

    philosophyObserver.observe(philosophyCopy);
  } else {
    philosophyCopy.classList.add("is-philosophy-visible");
  }
}

if (doctorTextBlocks.length > 0) {
  if ("IntersectionObserver" in window) {
    const doctorTextObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-doctor-text-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -16% 0px",
      },
    );

    doctorTextBlocks.forEach((block) => {
      doctorTextObserver.observe(block);
    });
  } else {
    doctorTextBlocks.forEach((block) => {
      block.classList.add("is-doctor-text-visible");
    });
  }
}

if (signatureSection) {
  if ("IntersectionObserver" in window) {
    const signatureObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-signature-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.28,
        rootMargin: "0px 0px -18% 0px",
      },
    );

    signatureObserver.observe(signatureSection);
  } else {
    signatureSection.classList.add("is-signature-visible");
  }
}

if (departmentsSection) {
  if ("IntersectionObserver" in window) {
    const departmentsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-departments-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.22,
        rootMargin: "0px 0px -16% 0px",
      },
    );

    departmentsObserver.observe(departmentsSection);
  } else {
    departmentsSection.classList.add("is-departments-visible");
  }
}
