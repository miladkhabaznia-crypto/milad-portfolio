/* =========================================================================
   SECTION RENDERERS
   ========================================================================= */
function renderTopKpis() {
  const container = document.getElementById("top-kpis-grid");
  if (!container) return;
  container.innerHTML = topKpisData
    .map((item) => {
      const loc = item[currentLang] || item.fa;
      return `
        <div class="p-4 rounded-2xl bg-limestone/90 dark:bg-steel-950/70 border border-steel-200/70 dark:border-steel-800 hover:border-bronze-500/60 transition">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full ${item.accent} shrink-0"></span>
            <div class="font-extrabold text-sm text-ink dark:text-white tabular-nums">${loc.title}</div>
          </div>
          <div class="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-5">${loc.sub}</div>
        </div>
      `;
    })
    .join("");
}

function renderProjectKpis() {
  const container = document.getElementById("project-kpis-grid");
  if (!container) return;
  container.innerHTML = projectKpisData
    .map((item) => {
      const loc = item[currentLang] || item.fa;
      return `
        <button
          type="button"
          onclick="openDedicatedProject('${item.projectId}')"
          class="text-start p-3.5 rounded-2xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 border-t-2 border-t-bronze-500/70 hover:border-bronze-500 dark:hover:border-bronze-400 hover:shadow-sm transition group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-600"
        >
          <div class="font-black text-xs sm:text-sm text-steel-700 dark:text-bronze-300 group-hover:text-bronze-600 dark:group-hover:text-bronze-200 tabular-nums transition">${loc.metric}</div>
          <div class="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-5">${loc.label}</div>
        </button>
      `;
    })
    .join("");
}

function renderSkills() {
  const container = document.getElementById("skills-list");
  if (!container) return;
  container.innerHTML = skillsData
    .map((skill) => {
      const label = skill[currentLang] || skill.fa;
      return `<span class="px-3 py-1 rounded-xl bg-limestone/90 dark:bg-steel-950/70 border border-steel-200/80 dark:border-steel-800 text-[11px] font-bold text-ink dark:text-slate-200">${label}</span>`;
    })
    .join("");
}

function renderProjectsGrid() {
  const container = document.getElementById("projects-grid");
  if (!container) return;
  const dict = i18n[currentLang] || i18n.fa;

  container.innerHTML = projectsData
    .map((proj, idx) => {
      const loc = proj[currentLang] || proj.fa;
      const code = `PRJ-${String(idx + 1).padStart(2, "0")}`;
      return `
        <article
          onclick="openDedicatedProject('${proj.id}')"
          onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDedicatedProject('${proj.id}'); }"
          tabindex="0"
          role="button"
          class="cursor-pointer rounded-3xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500 dark:hover:border-bronze-400 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-600"
        >
          <div>
            <div class="bg-gradient-to-br ${proj.gradient} p-5 text-white border-b-2 border-bronze-500/70">
              <div class="flex items-center justify-between gap-2 text-[10px] font-bold mb-3">
                <span class="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/15">${loc.region}</span>
                <span class="shrink-0 whitespace-nowrap font-mono tabular-nums px-2 py-0.5 rounded-md bg-black/30 border border-bronze-400/40 text-bronze-200">${code}</span>
              </div>
              <h3 class="font-extrabold text-sm sm:text-base leading-snug line-clamp-2">${loc.title}</h3>
              <div class="text-[11px] text-bronze-200/90 font-medium mt-1.5 tabular-nums">${loc.period}</div>
            </div>
            <div class="p-5">
              <div class="text-[11px] font-bold text-steel-600 dark:text-bronze-300 mb-2">${loc.org}</div>
              <p class="text-xs text-slate-600 dark:text-slate-300 leading-6">${loc.shortDesc}</p>
            </div>
          </div>
          <div class="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-extrabold text-steel-600 dark:text-bronze-300 group-hover:text-bronze-600 dark:group-hover:text-bronze-200 transition">
            <span>${dict.viewProjectBtn}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderChambers() {
  const container = document.getElementById("chambers-grid");
  if (!container) return;
  container.innerHTML = chambersData
    .map((item) => {
      const loc = item[currentLang] || item.fa;
      return `
        <div class="p-5 rounded-2xl bg-white/95 dark:bg-[#0d192b]/95 border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500/50 shadow-sm transition">
          <span class="inline-block px-2.5 py-1 rounded-full border text-[10px] font-extrabold mb-3 ${item.badgeColor}">${loc.badge}</span>
          <h4 class="font-extrabold text-xs sm:text-sm text-ink dark:text-white leading-snug">${loc.title}</h4>
          <div class="text-[11px] font-bold text-steel-600 dark:text-bronze-300 mt-1">${loc.org}</div>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-6 mt-2.5">${loc.desc}</p>
        </div>
      `;
    })
    .join("");
}

function setExperienceFilter(region) {
  activeExperienceFilter = region;
  renderExperienceFilterButtons();
  renderTimeline();
}

function renderExperienceFilterButtons() {
  const dict = i18n[currentLang] || i18n.fa;
  const buttons = [
    { id: "exp-filter-all", value: "all", label: dict.filterAll },
    { id: "exp-filter-de", value: "de", label: dict.filterDe },
    { id: "exp-filter-ir", value: "ir", label: dict.filterIr }
  ];
  buttons.forEach(({ id, value, label }) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.textContent = label;
    const isSelected = activeExperienceFilter === value;
    btn.setAttribute("aria-pressed", String(isSelected));
    if (isSelected) {
      btn.className = "px-3 py-1.5 rounded-lg bg-steel-600 text-white border border-bronze-500/40 shadow-sm transition";
    } else {
      btn.className = "px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-ink dark:hover:text-white transition";
    }
  });
}

function renderTimeline() {
  const container = document.getElementById("timeline-list");
  if (!container) return;
  const filtered = timelineData.filter((item) => activeExperienceFilter === "all" || item.country === activeExperienceFilter);

  container.innerHTML = filtered
    .map((item) => {
      const loc = item[currentLang] || item.fa;
      const isDe = item.country === "de";
      const flag = isDe ? "🇩🇪" : "🇮🇷";
      const nodeClass = isDe
        ? "bg-bronze-500 ring-4 ring-bronze-100 dark:ring-bronze-900/70"
        : "bg-steel-600 dark:bg-turquoise-400 ring-4 ring-steel-100 dark:ring-steel-900";
      const cardAccent = isDe
        ? "border-s-4 border-s-bronze-500"
        : "border-s-4 border-s-steel-600 dark:border-s-turquoise-500";
      const pillClass = isDe
        ? "bg-bronze-50 dark:bg-bronze-900/30 border-bronze-300/80 dark:border-bronze-500/40 text-bronze-700 dark:text-bronze-200"
        : "bg-steel-50 dark:bg-steel-950/80 border-steel-200 dark:border-steel-800 text-steel-700 dark:text-turquoise-300";
      const bulletsHtml = loc.bullets
        .map(
          (b) => `
            <li class="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-6">
              <span class="w-1.5 h-1.5 rounded-full ${isDe ? "bg-bronze-500" : "bg-steel-600 dark:bg-turquoise-400"} mt-2.5 shrink-0"></span>
              <span>${b}</span>
            </li>
          `
        )
        .join("");
      return `
        <article class="relative p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-[#0d192b]/95 border border-steel-200/80 dark:border-steel-800 ${cardAccent} shadow-sm hover:border-bronze-500/60 transition">
          <span aria-hidden="true" class="absolute -start-[1.95rem] sm:-start-[2.45rem] top-6 w-3.5 h-3.5 rounded-full ${nodeClass}"></span>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-extrabold tabular-nums ${pillClass}">
              ${flag} ${loc.period}
            </span>
            <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">${loc.location}</span>
          </div>
          <h4 class="font-extrabold text-sm sm:text-base text-ink dark:text-white">${loc.role}</h4>
          <div class="text-xs font-bold text-steel-600 dark:text-bronze-300 mt-1 mb-3">${loc.org}</div>
          <ul class="space-y-1.5">${bulletsHtml}</ul>
        </article>
      `;
    })
    .join("");
}

function renderSideActivities() {
  const container = document.getElementById("side-activities-grid");
  if (!container) return;
  container.innerHTML = sideActivitiesData
    .map((item) => {
      const loc = item[currentLang] || item.fa;
      return `
        <article class="p-6 rounded-3xl bg-white/95 dark:bg-[#0d192b]/95 border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500/50 shadow-sm transition">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-3 py-1 rounded-full bg-limestone dark:bg-steel-950 border border-steel-200/80 dark:border-steel-800 text-ink dark:text-slate-200 text-[11px] font-extrabold">${loc.badge}</span>
            <span class="text-[11px] font-bold text-steel-600 dark:text-bronze-300 tabular-nums">${loc.period}</span>
          </div>
          <h3 class="font-extrabold text-sm sm:text-base text-ink dark:text-white">${loc.title}</h3>
          <div class="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">${loc.org}</div>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-7 mt-3">${loc.desc}</p>
        </article>
      `;
    })
    .join("");
}

function renderCertificatesTree() {
  const container = document.getElementById("cert-tree-container");
  if (!container) return;

  // Group certificates strictly by localized year and enforce descending numeric sort
  const toNumericYear = (str) =>
    Number(String(str).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))));
  const groups = [];
  const groupMap = new Map();
  certificatesData.forEach((cert) => {
    const yearKey = currentLang === "fa" ? cert.yearFa : cert.yearEn;
    if (!groupMap.has(yearKey)) {
      const entry = { year: yearKey, num: toNumericYear(yearKey), items: [] };
      groupMap.set(yearKey, entry);
      groups.push(entry);
    }
    groupMap.get(yearKey).items.push(cert);
  });
  groups.sort((a, b) => b.num - a.num);

  container.innerHTML = groups
    .map((group) => {
      const cardsHtml = group.items
        .map((cert) => {
          const loc = cert[currentLang] || cert.fa;
          return `
            <div class="p-4 rounded-2xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500/50 shadow-sm transition">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <h4 class="font-extrabold text-xs sm:text-sm text-ink dark:text-white leading-6">${loc.title}</h4>
                <span class="shrink-0 px-2.5 py-0.5 rounded-lg bg-bronze-50 dark:bg-bronze-900/30 border border-bronze-300/70 dark:border-bronze-500/40 text-bronze-700 dark:text-bronze-200 text-[10px] font-extrabold">${loc.tag}</span>
              </div>
              <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1.5">${loc.issuer}</div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="relative ps-5 sm:ps-6 border-s-2 border-steel-200 dark:border-steel-800 space-y-3">
          <div class="inline-flex items-center gap-2 -ms-[1.85rem] sm:-ms-[2.1rem]">
            <span class="w-3.5 h-3.5 rounded-full bg-bronze-500 ring-4 ring-bronze-100 dark:ring-bronze-900/70 shrink-0"></span>
            <span class="px-3 py-1 rounded-xl bg-steel-600 border border-bronze-400/50 text-white text-xs font-black tracking-wide tabular-nums shadow-sm">${group.year}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${cardsHtml}</div>
        </div>
      `;
    })
    .join("");
}

function renderLanguageAndLicenses() {
  const container = document.getElementById("language-licenses-grid");
  if (!container) return;
  container.innerHTML = languageLicensesData
    .map((item) => {
      const loc = item[currentLang] || item.fa;
      return `
        <article class="p-5 rounded-2xl bg-white/95 dark:bg-[#0d192b]/95 border border-steel-200/80 dark:border-steel-800 hover:border-bronze-500/50 shadow-sm transition">
          <div class="flex items-center gap-2.5 mb-2.5">
            <span class="w-9 h-9 rounded-xl bg-limestone dark:bg-steel-950 border border-steel-200/70 dark:border-steel-800 flex items-center justify-center text-lg shrink-0">${item.icon}</span>
            <span class="text-[11px] font-extrabold text-steel-600 dark:text-bronze-300">${loc.category}</span>
          </div>
          <h3 class="font-extrabold text-xs sm:text-sm text-ink dark:text-white leading-6">${loc.title}</h3>
          <div class="text-[11px] font-bold text-slate-500 dark:text-slate-400 mt-1">${loc.issuer}</div>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-6 mt-2.5">${loc.detail}</p>
        </article>
      `;
    })
    .join("");
}

