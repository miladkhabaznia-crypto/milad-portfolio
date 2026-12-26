/* =========================================================================
   DEDICATED PROJECT SHEET VIEW (CAD Sheet Index PRJ-01 to PRJ-06)
   ========================================================================= */
function openDedicatedProject(projectId, shouldScroll = true) {
  const idx = projectsData.findIndex((p) => p.id === projectId);
  if (idx === -1) return;

  activeProjectId = projectId;
  const proj = projectsData[idx];
  const loc = proj[currentLang] || proj.fa;
  const dict = i18n[currentLang] || i18n.fa;

  const prevIndex = (idx - 1 + projectsData.length) % projectsData.length;
  const nextIndex = (idx + 1) % projectsData.length;
  const prevProject = projectsData[prevIndex];
  const nextProject = projectsData[nextIndex];
  const prevLoc = prevProject[currentLang] || prevProject.fa;
  const nextLoc = nextProject[currentLang] || nextProject.fa;

  const isRtl = dict.dir === "rtl";
  const prevArrow = isRtl ? "→" : "←";
  const nextArrow = isRtl ? "←" : "→";

  // Engineering Blueprint Sheet Tabs Strip
  const sheetTabsHtml = projectsData
    .map((item, i) => {
      const code = `PRJ-${String(i + 1).padStart(2, "0")}`;
      const itemLoc = item[currentLang] || item.fa;
      const isActive = i === idx;
      return `
        <button
          type="button"
          onclick="openDedicatedProject('${item.id}')"
          aria-current="${isActive ? "page" : "false"}"
          class="shrink-0 px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
            isActive
              ? "bg-steel-600 text-white border-bronze-500/60 shadow-sm"
              : "bg-limestone dark:bg-steel-950 text-ink dark:text-slate-200 border-steel-200 dark:border-steel-800 hover:border-bronze-500"
          }"
        >
          <span class="font-mono tabular-nums text-[10px] px-1.5 py-0.5 rounded-md ${
            isActive ? "bg-bronze-500/30 text-bronze-100" : "bg-steel-100 dark:bg-steel-900 text-steel-700 dark:text-bronze-300"
          }">${code}</span>
          <span class="max-w-[150px] truncate">${itemLoc.title}</span>
        </button>
      `;
    })
    .join("");

  const specsHtml = loc.specs
    .map(
      (s) => `
        <div class="p-3.5 rounded-2xl bg-limestone dark:bg-steel-950/70 border border-steel-200/80 dark:border-steel-800">
          <div class="text-[11px] font-bold text-slate-500 dark:text-slate-400">${s.label}</div>
          <div class="text-xs sm:text-sm font-extrabold text-ink dark:text-white mt-1 tabular-nums">${s.value}</div>
        </div>
      `
    )
    .join("");

  const scopeHtml = loc.scope
    .map(
      (item) => `
        <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-7">
          <span class="w-2 h-2 rounded-full bg-bronze-500 mt-2.5 shrink-0"></span>
          <span>${item}</span>
        </li>
      `
    )
    .join("");

  // Self-Hosted Filename-Free Photo Gallery (100% DSGVO-Compliant — Zero External Media)
  let galleryHtml = "";
  const hasLocalImages = Array.isArray(proj.images) && proj.images.length > 0;
  const cleanGridId = `clean-gallery-${proj.id}`;

  if (hasLocalImages) {
    galleryHtml = `
      <div class="mt-8 pt-6 border-t border-steel-200/80 dark:border-steel-800 no-print">
        <div class="flex items-center justify-between gap-2 mb-3.5">
          <h3 class="font-extrabold text-sm text-ink dark:text-white">${dict.galleryTitle}</h3>
        </div>
        <div id="${cleanGridId}"></div>
      </div>
    `;
  } else {
    galleryHtml = `
      <div class="mt-8 pt-6 border-t border-steel-200/80 dark:border-steel-800 no-print">
        <div class="p-4 rounded-2xl bg-limestone dark:bg-steel-950/60 border border-steel-200/80 dark:border-steel-800 text-xs text-slate-500 dark:text-slate-400">
          ${dict.galleryUnavailable}
        </div>
      </div>
    `;
  }

  document.getElementById("dedicated-project-content").innerHTML = `
    <!-- Top Engineering Sheet Control Bar -->
    <div class="mb-4 p-3.5 rounded-2xl bg-white/95 dark:bg-[#0d192b]/95 border border-steel-200/80 dark:border-steel-800 shadow-sm no-print">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
        <button
          type="button"
          onclick="showMainView()"
          class="px-3.5 py-2 rounded-xl bg-limestone dark:bg-steel-950 border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500 text-xs font-extrabold text-ink dark:text-white transition"
        >
          ${dict.backToPortfolio}
        </button>

        <div class="flex flex-wrap items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <button
            type="button"
            onclick="openDedicatedProject('${prevProject.id}')"
            class="px-3 py-2 rounded-xl bg-limestone dark:bg-steel-950 border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500 text-xs font-bold text-ink dark:text-white transition"
          >
            ${prevArrow} ${dict.prevProject}
          </button>
          <span class="px-3 py-2 rounded-xl bg-bronze-50 dark:bg-bronze-900/30 border border-bronze-300/70 dark:border-bronze-500/40 text-[11px] font-mono tabular-nums font-extrabold text-bronze-700 dark:text-bronze-200">
            ${dict.sheetLabel} PRJ-${String(idx + 1).padStart(2, "0")} / ${String(projectsData.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onclick="openDedicatedProject('${nextProject.id}')"
            class="px-3 py-2 rounded-xl bg-limestone dark:bg-steel-950 border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500 text-xs font-bold text-ink dark:text-white transition"
          >
            ${dict.nextProject} ${nextArrow}
          </button>
        </div>
      </div>

      <div class="sheet-strip flex items-center gap-2 overflow-x-auto pb-1">
        ${sheetTabsHtml}
      </div>
      <div class="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5 hidden sm:block">${dict.keyboardHint}</div>
    </div>

    <!-- Project Technical Sheet Card (CAD Title-Block Style) -->
    <article class="rounded-3xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 overflow-hidden shadow-sm">
      <div class="bg-gradient-to-br ${proj.gradient} p-6 sm:p-10 text-white border-b-2 border-bronze-500/80">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span class="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/15 text-xs font-bold">${loc.region}</span>
          <span class="px-3 py-1 rounded-full bg-black/30 border border-bronze-400/40 text-bronze-200 backdrop-blur-sm text-xs font-bold tabular-nums">${loc.period}</span>
        </div>
        <h1 class="text-xl sm:text-3xl font-black leading-snug">${loc.title}</h1>
        <div class="text-xs sm:text-sm text-bronze-200/90 font-semibold mt-2">${loc.org}</div>
      </div>

      <div class="p-6 sm:p-8">
        <p class="text-xs sm:text-sm leading-8 text-slate-700 dark:text-slate-300 mb-6">${loc.summary}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7">${specsHtml}</div>
        <h3 class="font-extrabold text-xs sm:text-sm text-steel-700 dark:text-bronze-300 mb-3">${dict.scopeHeading}</h3>
        <ul class="space-y-2.5">${scopeHtml}</ul>
        ${galleryHtml}
      </div>
    </article>

    <!-- Bottom Architectural Project Switcher Cards -->
    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 no-print">
      <button
        type="button"
        onclick="openDedicatedProject('${prevProject.id}')"
        class="text-start p-4 rounded-2xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500 transition shadow-sm"
      >
        <div class="text-[11px] font-bold text-steel-600 dark:text-bronze-300 mb-1 tabular-nums">${prevArrow} ${dict.prevProject} (PRJ-${String(prevIndex + 1).padStart(2, "0")})</div>
        <div class="font-extrabold text-xs sm:text-sm text-ink dark:text-white line-clamp-1">${prevLoc.title}</div>
      </button>

      <button
        type="button"
        onclick="openDedicatedProject('${nextProject.id}')"
        class="text-end p-4 rounded-2xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500 transition shadow-sm"
      >
        <div class="text-[11px] font-bold text-steel-600 dark:text-bronze-300 mb-1 tabular-nums">${dict.nextProject} (PRJ-${String(nextIndex + 1).padStart(2, "0")}) ${nextArrow}</div>
        <div class="font-extrabold text-xs sm:text-sm text-ink dark:text-white line-clamp-1">${nextLoc.title}</div>
      </button>
    </div>
  `;

  closeMobileMenu();
  document.getElementById("main-portfolio-view").classList.add("hidden");
  document.getElementById("dedicated-project-view").classList.remove("hidden");

  // Hydrate native filename-free photo grid from self-hosted local WebP images
  if (hasLocalImages) {
    renderCleanPhotoGrid(document.getElementById(cleanGridId), proj.images, loc.title);
  } else {
    lightboxImages = [];
  }

  if (shouldScroll) {
    const targetHash = `#project=${projectId}`;
    if (window.location.hash !== targetHash) {
      history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* =========================================================================
   LEGAL MODAL CONTROLLER
   ========================================================================= */
function openLegalModal(type, langOverride = null) {
  activeLegalType = type;
  activeLegalLang = langOverride || currentLang;
  renderLegalModalContent();
  document.getElementById("legal-modal").classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function switchLegalModalLang(lang) {
  if (!activeLegalType) return;
  activeLegalLang = lang;
  renderLegalModalContent();
}

function renderLegalModalContent() {
  const entry = legalContent[activeLegalType]?.[activeLegalLang] || legalContent.impressum.de;
  const modalBody = document.getElementById("legal-modal-body");
  document.getElementById("legal-modal-title").textContent = entry.title;
  modalBody.innerHTML = entry.body;
  modalBody.dir = activeLegalLang === "fa" ? "rtl" : "ltr";

  const forceDeBtn = document.getElementById("legal-force-de-btn");
  if (forceDeBtn) {
    forceDeBtn.classList.toggle("hidden", activeLegalLang === "de");
  }
}

function closeLegalModal() {
  activeLegalType = null;
  document.getElementById("legal-modal").classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

