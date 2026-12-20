const header = document.querySelector(".site-header");
const nav = document.querySelector("#site-nav");
const toggle = document.querySelector(".nav-toggle");
const amazonCta = document.querySelector("#amazon-cta");

function closeNav() {
  if (!nav || !toggle) return;
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", id);
  });
});

function amazonHref(config) {
  const amazon = config?.amazon || {};
  if (amazon.url) return amazon.url;
  if (amazon.asin) return `https://www.amazon.com/dp/${encodeURIComponent(amazon.asin)}`;
  return "";
}

function applyAmazonConfig() {
  if (!amazonCta) return;
  const config = window.SITE_CONFIG || {};
  const href = amazonHref(config);
  const amazon = config.amazon || {};
  if (href) {
    amazonCta.href = href;
    amazonCta.target = "_blank";
    amazonCta.rel = "noopener noreferrer";
    amazonCta.removeAttribute("aria-disabled");
    amazonCta.classList.remove("is-placeholder");
    amazonCta.textContent = amazon.liveLabel || "Buy on Amazon";
  } else {
    amazonCta.textContent = amazon.comingSoonLabel || "Coming Soon on Amazon";
  }
}

applyAmazonConfig();

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

if (header) {
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
