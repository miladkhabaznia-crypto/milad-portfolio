/* =========================================================================
   NAVIGATION, THEME, LANGUAGE & SCROLL-SPY CONTROLLERS
   ========================================================================= */
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  const icon = document.getElementById("theme-icon");
  if (icon) icon.textContent = isDark ? "☀️" : "🌙";
}

function toggleMobileMenu() {
  const menu = document.getElementById("mobile-nav-menu");
  const icon = document.getElementById("mobile-menu-icon");
  const btn = document.getElementById("mobile-menu-btn");
  if (!menu || !icon || !btn) return;
  const isOpen = !menu.classList.toggle("hidden");
  icon.textContent = isOpen ? "✕" : "☰";
  btn.setAttribute("aria-expanded", String(isOpen));
}

function closeMobileMenu() {
  const menu = document.getElementById("mobile-nav-menu");
  const icon = document.getElementById("mobile-menu-icon");
  const btn = document.getElementById("mobile-menu-btn");
  if (menu) menu.classList.add("hidden");
  if (icon) icon.textContent = "☰";
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function showMainView(updateHash = true) {
  activeProjectId = null;
  closeMobileMenu();
  document.getElementById("dedicated-project-view").classList.add("hidden");
  document.getElementById("main-portfolio-view").classList.remove("hidden");
  if (updateHash && window.location.hash.startsWith("#project=")) {
    history.pushState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateToSection(sectionId) {
  activeProjectId = null;
  closeMobileMenu();
  document.getElementById("dedicated-project-view").classList.add("hidden");
  document.getElementById("main-portfolio-view").classList.remove("hidden");
  if (window.location.hash.startsWith("#project=")) {
    history.replaceState(null, "", `#${sectionId}`);
  }
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (!yearEl) return;
  try {
    if (currentLang === "fa") {
      yearEl.textContent = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date());
    } else {
      yearEl.textContent = String(new Date().getFullYear());
    }
  } catch {
    yearEl.textContent = currentLang === "fa" ? "۱۴۰۵" : String(new Date().getFullYear());
  }
}

function updateSeoMeta(dict) {
  const setMeta = (selector, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  };
  setMeta('meta[name="description"]', dict.metaDesc);
  setMeta('meta[property="og:title"]', dict.pageTitle);
  setMeta('meta[property="og:description"]', dict.metaDesc);
  setMeta('meta[property="og:locale"]', dict.ogLocale);
  setMeta('meta[name="twitter:title"]', dict.pageTitle);
  setMeta('meta[name="twitter:description"]', dict.metaDesc);
}

function setLanguage(lang, syncUrl = true) {
  try {
    currentLang = i18n[lang] ? lang : "fa";
    const dict = i18n[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = dict.dir;
    document.title = dict.pageTitle;
    updateSeoMeta(dict);
    document.body.classList.toggle("font-fa", currentLang === "fa");
    document.body.classList.toggle("font-sans", currentLang !== "fa");

    if (syncUrl && window.location.protocol.startsWith("http")) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", currentLang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }

    loadProfilePhoto();

    ["fa", "en", "de"].forEach((code) => {
      const btn = document.getElementById(`lang-${code}`);
      if (!btn) return;
      const isSelected = code === currentLang;
      btn.setAttribute("aria-pressed", String(isSelected));
      if (isSelected) {
        btn.className = "px-2 sm:px-2.5 py-1 rounded-lg bg-steel-600 text-white border border-bronze-500/40 shadow-sm transition";
      } else {
        btn.className = "px-2 sm:px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:text-ink dark:hover:text-white transition";
      }
    });

    const textMap = {
      "skip-link": dict.skipToContent,
      "nav-subtitle": dict.navSubtitle,
      "nav-about": dict.navAbout,
      "nav-projects": dict.navProjects,
      "nav-experience": dict.navExperience,
      "nav-side": dict.navSide,
      "nav-certs": dict.navCerts,
      "nav-lang-lic": dict.navLangLic,
      "nav-contact": dict.navContact,
      "mnav-about": dict.navAbout,
      "mnav-projects": dict.navProjects,
      "mnav-experience": dict.navExperience,
      "mnav-side": dict.navSide,
      "mnav-certs": dict.navCerts,
      "mnav-lang-lic": dict.navLangLic,
      "mnav-contact": dict.navContact,
      "mnav-print": dict.navPrint,
      "hero-badge": dict.heroBadge,
      "hero-name": dict.heroName,
      "hero-role": dict.heroRole,
      "hero-location-badge": dict.heroLocation,
      "hero-summary": dict.heroSummary,
      "btn-projects": dict.btnProjects,
      "btn-certs": dict.btnCerts,
      "btn-contact": dict.btnContact,
      "kpi-projects-hint": dict.kpiProjectsHint,
      "skills-label": dict.skillsLabel,
      "sec-projects-title": dict.secProjectsTitle,
      "sec-projects-sub": dict.secProjectsSub,
      "sec-exp-title": dict.secExpTitle,
      "sec-exp-sub": dict.secExpSub,
      "sec-chambers-title": dict.secChambersTitle,
      "sec-timeline-title": dict.secTimelineTitle,
      "sec-side-title": dict.secSideTitle,
      "sec-side-sub": dict.secSideSub,
      "sec-certs-title": dict.secCertsTitle,
      "sec-certs-sub": dict.secCertsSub,
      "sec-lang-lic-title": dict.secLangLicTitle,
      "sec-lang-lic-sub": dict.secLangLicSub,
      "sec-contact-title": dict.secContactTitle,
      "sec-contact-sub": dict.secContactSub,
      "contact-loc-label": dict.contactLocLabel,
      "contact-loc-value": dict.contactLocValue,
      "contact-phone-label": dict.contactPhoneLabel,
      "contact-email-label": dict.contactEmailLabel,
      "contact-linkedin-label": dict.contactLinkedinLabel,
      "footer-brand-role": dict.footerBrandRole,
      "footer-privacy-badge": dict.footerPrivacyBadge,
      "footer-impressum-btn": dict.footerImpressumBtn,
      "footer-datenschutz-btn": dict.footerDatenschutzBtn,
      "footer-legal-disclaimer": dict.footerDisclaimer
    };

    Object.entries(textMap).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });

    updateFooterYear();
    renderTopKpis();
    renderProjectKpis();
    renderSkills();
    renderProjectsGrid();
    renderChambers();
    renderExperienceFilterButtons();
    renderTimeline();
    renderSideActivities();
    renderCertificatesTree();
    renderLanguageAndLicenses();

    if (activeProjectId) {
      openDedicatedProject(activeProjectId, false);
    }
    if (activeLegalType) {
      activeLegalLang = currentLang;
      renderLegalModalContent();
    }
  } catch (err) {
    console.error("Language render error:", err);
  }
}

/* =========================================================================
   KEYBOARD NAVIGATION, SCROLL-SPY & INITIALIZATION
   ========================================================================= */
document.addEventListener("keydown", (event) => {
  const lightboxOpen = !document.getElementById("photo-lightbox")?.classList.contains("hidden");
  if (event.key === "Escape") {
    if (lightboxOpen) {
      closeLightbox();
      return;
    }
    if (activeLegalType) {
      closeLegalModal();
      return;
    }
    closeMobileMenu();
    return;
  }

  if (lightboxOpen) {
    const isRtl = (i18n[currentLang] || i18n.fa).dir === "rtl";
    if (event.key === "ArrowRight") stepLightbox(isRtl ? -1 : 1);
    else if (event.key === "ArrowLeft") stepLightbox(isRtl ? 1 : -1);
    return;
  }

  if (!activeProjectId || activeLegalType) return;
  const idx = projectsData.findIndex((p) => p.id === activeProjectId);
  if (idx === -1) return;

  const isRtl = (i18n[currentLang] || i18n.fa).dir === "rtl";
  if (event.key === "ArrowRight") {
    const targetIdx = isRtl
      ? (idx - 1 + projectsData.length) % projectsData.length
      : (idx + 1) % projectsData.length;
    openDedicatedProject(projectsData[targetIdx].id);
  } else if (event.key === "ArrowLeft") {
    const targetIdx = isRtl
      ? (idx + 1) % projectsData.length
      : (idx - 1 + projectsData.length) % projectsData.length;
    openDedicatedProject(projectsData[targetIdx].id);
  }
});

// Ensure crisp light-theme PDF output even if the user triggers Print while in Dark Mode
let wasDarkBeforePrint = false;
window.addEventListener("beforeprint", () => {
  wasDarkBeforePrint = document.documentElement.classList.contains("dark");
  if (wasDarkBeforePrint) document.documentElement.classList.remove("dark");
});
window.addEventListener("afterprint", () => {
  if (wasDarkBeforePrint) document.documentElement.classList.add("dark");
});

function syncViewWithHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#project=")) {
    const projectId = decodeURIComponent(hash.slice("#project=".length));
    if (projectsData.some((p) => p.id === projectId)) {
      openDedicatedProject(projectId, false);
      return;
    }
  }
  if (activeProjectId) {
    showMainView(false);
  }
}

window.addEventListener("popstate", syncViewWithHash);

function updateScrollSpy() {
  if (activeProjectId) return;
  const sections = ["about", "projects", "experience", "side-activities", "certificates", "language-licenses", "contact"];
  const scrollPos = window.scrollY + 130;
  let currentSection = "about";

  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollPos) {
      currentSection = id;
    }
  }

  document.querySelectorAll("header nav a[data-section]").forEach((link) => {
    link.classList.toggle("nav-active", link.getAttribute("data-section") === currentSection);
  });
}

window.addEventListener("scroll", () => {
  const topBtn = document.getElementById("scroll-top-btn");
  if (topBtn) {
    topBtn.classList.toggle("hidden", window.scrollY <= 360);
  }
  updateScrollSpy();
});

// Mobile & Tablet Touch Swipe Support for Photo Lightbox (RTL & LTR Aware)
let touchStartX = 0;
let touchStartY = 0;
const lightboxEl = document.getElementById("photo-lightbox");
if (lightboxEl) {
  lightboxEl.addEventListener(
    "touchstart",
    (e) => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }
    },
    { passive: true }
  );
  lightboxEl.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        const isRtl = (i18n[currentLang] || i18n.fa).dir === "rtl";
        if (dx < 0) stepLightbox(isRtl ? -1 : 1);
        else stepLightbox(isRtl ? 1 : -1);
      }
    },
    { passive: true }
  );
}

// Auto-close mobile drawer when switching to desktop width or tapping outside header
window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) closeMobileMenu();
});
document.addEventListener("click", (e) => {
  const menu = document.getElementById("mobile-nav-menu");
  if (!menu || menu.classList.contains("hidden")) return;
  const header = document.querySelector("header");
  if (header && !header.contains(e.target)) closeMobileMenu();
});

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const urlLang = (params.get("lang") || "").toLowerCase();
  const initialLang = i18n[urlLang] ? urlLang : "fa";
  setLanguage(initialLang, false);
  syncViewWithHash();
  updateScrollSpy();

  const emailEl = document.getElementById("contact-email-value");
  if (emailEl) {
    const u = "kontakt";
    const d = ["miladkhabaznia", "com"].join(".");
    const addr = `${u}@${d}`;
    const link = document.createElement("a");
    link.href = `mailto:${addr}`;
    link.textContent = addr;
    link.className = "hover:text-steel-600 dark:hover:text-bronze-300 transition break-all";
    emailEl.textContent = "";
    emailEl.appendChild(link);
  }
});
