/* =========================================================================
   NATIVE FILENAME-FREE GALLERY & LIGHTBOX ENGINE (100% SELF-HOSTED)
   ========================================================================= */
function loadProfilePhoto() {
  const frame = document.getElementById("profile-photo-frame");
  if (!frame || !PROFILE_IMAGE_URL) return;
  const dict = i18n[currentLang] || i18n.fa;
  const altText = `${dict.heroName} — ${dict.heroBadge}`;
  frame.className =
    "relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden bg-limestone dark:bg-steel-950 border-2 border-steel-600/25 dark:border-bronze-400/35 select-none";
  frame.innerHTML = `<picture><source srcset="${PROFILE_IMAGE_WEBP}" type="image/webp" /><img src="${PROFILE_IMAGE_URL}" alt="${altText}" width="208" height="208" loading="eager" decoding="async" fetchpriority="high" referrerpolicy="no-referrer" class="w-full h-full object-cover object-top" /></picture>`;
}

let cfActiveIndex = 0;

function updateCoverflowPositions(gridEl) {
  if (!gridEl || !lightboxImages.length) return;
  const total = lightboxImages.length;
  const isRtl = (i18n[currentLang] || i18n.fa).dir === "rtl";
  const slides = gridEl.querySelectorAll(".cf-slide");
  slides.forEach((slide, idx) => {
    let diff = idx - cfActiveIndex;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    const visualDiff = isRtl ? -diff : diff;
    let pos = "hidden";
    if (visualDiff === 0) pos = "center";
    else if (visualDiff === -1) pos = "left";
    else if (visualDiff === 1) pos = "right";
    else if (visualDiff === -2) pos = "far-left";
    else if (visualDiff === 2) pos = "far-right";
    slide.setAttribute("data-pos", pos);
    slide.setAttribute("aria-hidden", pos === "hidden" ? "true" : "false");
    slide.tabIndex = pos === "center" ? 0 : -1;
  });

  const counterEl = gridEl.querySelector(".cf-counter");
  if (counterEl) counterEl.textContent = `${cfActiveIndex + 1} / ${total}`;

  const barEl = gridEl.querySelector(".cf-progress-fill");
  if (barEl) barEl.style.width = `${((cfActiveIndex + 1) / total) * 100}%`;

  gridEl.querySelectorAll(".cf-dot").forEach((dot, idx) => {
    const active = idx === cfActiveIndex;
    dot.setAttribute("data-active", String(active));
    dot.setAttribute("aria-current", active ? "true" : "false");
    if (active && dot.parentElement) {
      const track = dot.parentElement;
      const targetLeft = dot.offsetLeft - track.clientWidth / 2 + dot.offsetWidth / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  });
}

function stepCoverflow(delta) {
  const gridEl = document.querySelector("[data-cf-gallery]");
  if (!gridEl || !lightboxImages.length) return;
  cfActiveIndex = (cfActiveIndex + delta + lightboxImages.length) % lightboxImages.length;
  updateCoverflowPositions(gridEl);
}

function goToCoverflow(index) {
  const gridEl = document.querySelector("[data-cf-gallery]");
  if (!gridEl || !lightboxImages.length) return;
  cfActiveIndex = (index + lightboxImages.length) % lightboxImages.length;
  updateCoverflowPositions(gridEl);
}

function handleCoverflowSlideClick(idx) {
  if (idx === cfActiveIndex) {
    openLightbox(idx);
  } else {
    goToCoverflow(idx);
  }
}

function renderCleanPhotoGrid(gridEl, urls, projectTitle = "") {
  if (!gridEl) return;
  const dict = i18n[currentLang] || i18n.fa;
  if (!urls || urls.length === 0) {
    gridEl.innerHTML = `<div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-xs text-slate-500 dark:text-slate-400">${dict.galleryUnavailable}</div>`;
    return;
  }
  lightboxImages = urls;
  cfActiveIndex = 0;
  const isRtl = dict.dir === "rtl";
  const safeAltBase = (projectTitle || dict.galleryTitle).replace(/"/g, "&quot;");
  const zoomLabel = currentLang === "fa" ? "بزرگ‌نمایی ⤢" : currentLang === "de" ? "Vollbild ⤢" : "Fullscreen ⤢";
  const leftStep = isRtl ? 1 : -1;
  const rightStep = isRtl ? -1 : 1;

  const slidesHtml = urls
    .map(
      (src, idx) => `
      <div
        role="button"
        tabindex="${idx === 0 ? "0" : "-1"}"
        data-pos="${idx === 0 ? "center" : "hidden"}"
        onclick="handleCoverflowSlideClick(${idx})"
        onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleCoverflowSlideClick(${idx}); }"
        aria-label="${safeAltBase} — ${idx + 1}"
        class="cf-slide"
      >
        <img
          src="${src}"
          alt="${safeAltBase}"
          width="800"
          height="600"
          loading="${idx <= 2 || idx === urls.length - 1 ? "eager" : "lazy"}"
          decoding="async"
          referrerpolicy="no-referrer"
        />
        <span class="cf-zoom-pill">${zoomLabel}</span>
      </div>
    `
    )
    .join("");

  const dotsHtml = urls
    .map(
      (_, idx) => `
      <button
        type="button"
        onclick="goToCoverflow(${idx})"
        aria-label="${dict.galleryTitle} ${idx + 1}"
        data-active="${idx === 0 ? "true" : "false"}"
        class="cf-dot"
      ></button>
    `
    )
    .join("");

  gridEl.setAttribute("data-cf-gallery", "true");
  gridEl.innerHTML = `
    <div class="rounded-3xl bg-limestone/80 dark:bg-steel-950/75 border border-steel-200/80 dark:border-steel-800 p-3 sm:p-5 overflow-hidden">
      <div class="cf-stage">
        ${slidesHtml}
        ${
          urls.length > 1
            ? `
          <button
            type="button"
            onclick="stepCoverflow(${leftStep})"
            aria-label="${isRtl ? dict.nextProject : dict.prevProject}"
            class="cf-nav-btn cf-nav-prev"
          >‹</button>
          <button
            type="button"
            onclick="stepCoverflow(${rightStep})"
            aria-label="${isRtl ? dict.prevProject : dict.nextProject}"
            class="cf-nav-btn cf-nav-next"
          >›</button>
        `
            : ""
        }
      </div>

      <!-- Bronze Progress Track & Interactive Controls -->
      <div class="mt-3 sm:mt-4 flex flex-col gap-3">
        <div class="w-full h-1 rounded-full bg-steel-200/70 dark:bg-steel-800 overflow-hidden" dir="ltr">
          <div class="cf-progress-fill h-full rounded-full bg-bronze-500 transition-all duration-300" style="width: ${(1 / urls.length) * 100}%"></div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <span dir="ltr" class="cf-counter px-3 py-1 rounded-xl bg-white dark:bg-[#0d192b] border border-steel-200/80 dark:border-steel-800 text-[11px] font-mono font-extrabold text-steel-700 dark:text-bronze-200 tabular-nums">
            1 / ${urls.length}
          </span>

          <div class="cf-dots-track" dir="ltr">
            ${dotsHtml}
          </div>

          <button
            type="button"
            onclick="openLightbox(cfActiveIndex)"
            class="px-3 py-1.5 rounded-xl bg-steel-600 hover:bg-steel-700 text-white border border-bronze-500/40 text-[11px] font-bold transition"
          >
            ${zoomLabel}
          </button>
        </div>
      </div>
    </div>
  `;

  // Attach Touch Swipe directly to the Coverflow Stage
  const stage = gridEl.querySelector(".cf-stage");
  if (stage && urls.length > 1) {
    let cfStartX = 0;
    let cfStartY = 0;
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (e.changedTouches && e.changedTouches.length === 1) {
          cfStartX = e.changedTouches[0].clientX;
          cfStartY = e.changedTouches[0].clientY;
        }
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - cfStartX;
        const dy = e.changedTouches[0].clientY - cfStartY;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          if (dx < 0) stepCoverflow(isRtl ? -1 : 1);
          else stepCoverflow(isRtl ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  updateCoverflowPositions(gridEl);
}

function openLightbox(index) {
  if (!lightboxImages.length) return;
  lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
  updateLightboxView();
  document.getElementById("photo-lightbox").classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function stepLightbox(delta) {
  if (!lightboxImages.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxImages.length) % lightboxImages.length;
  updateLightboxView();
  goToCoverflow(lightboxIndex);
}

function updateLightboxView() {
  const img = document.getElementById("lightbox-img");
  const counter = document.getElementById("lightbox-counter");
  if (img) img.src = lightboxImages[lightboxIndex];
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
}

function closeLightbox() {
  const modal = document.getElementById("photo-lightbox");
  if (modal) modal.classList.add("hidden");
  const img = document.getElementById("lightbox-img");
  if (img) img.removeAttribute("src");
  if (!activeLegalType) document.body.classList.remove("overflow-hidden");
}

