const themeConfig = {
  "tech-dark": {
    "--theme-primary": "#2563eb",
    "--theme-primary-dark": "#1d4ed8",
    "--theme-secondary": "#0f172a",
    "--theme-accent": "#06b6d4",
    "--theme-bg": "#020617",
    "--theme-bg-2": "#0f172a",
    "--theme-bg-3": "#e0f2fe",
    "--theme-surface": "#ffffff",
    "--theme-surface-tint": "#f8fafc",
    "--theme-badge": "#dbeafe",
    "--theme-radius": "20px",
    "--theme-shadow": "0 24px 70px rgba(15, 23, 42, 0.28)",
    "--hero-gradient": "linear-gradient(135deg, #020617 0%, #0f172a 46%, #172554 100%)"
  }
};

const activeTheme = document.body?.dataset.theme;
if (activeTheme && themeConfig[activeTheme]) {
  Object.entries(themeConfig[activeTheme]).forEach(([property, value]) => {
    document.documentElement.style.setProperty(property, value);
  });
}

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;

  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Lên đầu trang");
backToTop.textContent = "↑";
document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 520);
});

const sectionLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
const sections = sectionLinks
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      sectionLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === visible.target.id);
      });
    },
    { rootMargin: "-28% 0px -56% 0px", threshold: [0.1, 0.25, 0.5] }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
