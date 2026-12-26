/* =========================================================================
   APPLICATION STATE & SELF-HOSTED FILENAME-FREE GALLERY CONFIGURATION
   (Zero Cookies / Zero localStorage / Zero External Requests — DSGVO & TDDDG § 25)
   ========================================================================= */
const PROFILE_IMAGE_URL = "./images/profile.jpg";
const PROFILE_IMAGE_WEBP = "./images/profile.webp";

let currentLang = "fa";
let activeProjectId = null;
let activeExperienceFilter = "all";
let activeLegalType = null;
let activeLegalLang = "fa";
let lightboxImages = [];
let lightboxIndex = 0;

/* =========================================================================
   TRILINGUAL UI STRINGS (FA = Strict Persian Calendar | EN & DE = Strict Gregorian)
   ========================================================================= */
const i18n = {
  fa: {
    dir: "rtl",
    ogLocale: "fa_IR",
    pageTitle: "میلاد خباز نیا — مهندس عمران | عضو نظام مهندسی NRW (آلمان) و ایران",
    metaDesc: "میلاد خباز نیا — مهندس عمران (B.Sc.)، عضو سازمان نظام مهندسی ایالت NRW آلمان (IK-Bau NRW) و نظام مهندسی ساختمان ایران. طراحی سازه (Tragwerksplanung)، مدل‌سازی سه‌بعدی فولاد (Advance Steel / BIM) و بیش از ۱۵ سال سابقه اجرا و مدیریت پروژه.",
    navSubtitle: "مهندس عمران (B.Sc.) • آلمان (NRW) و ایران",
    navAbout: "درباره من",
    navProjects: "پروژه‌ها",
    navExperience: "سوابق کاری",
    navSide: "فعالیت‌های جانبی",
    navCerts: "مدارک و گواهینامه‌ها",
    navLangLic: "زبان و گواهینامه",
    navContact: "تماس",
    navPrint: "🖨️ چاپ / PDF",
    heroBadge: "مهندس عمران (B.Sc.) • عضو نظام مهندسی NRW (آلمان) و ایران",
    heroName: "میلاد خباز نیا",
    heroRole: "مهندس عمران (B.Sc.) | عضو نظام مهندسی NRW (آلمان) | عضو نظام مهندسی ایران (پایه ۲ اجرا)",
    heroLocation: "📍 NRW، آلمان",
    heroSummary:
      "بیش از ۱۵ سال سابقه اجرایی، مدیریتی و پیمانکاری در ایران به عنوان مهندس عمران، سازنده، مدیر پروژه و پیمانکار رسمی پروژه‌های دولتی و خصوصی. به عنوان مالک و مدیرعامل شرکت فنی مهندسی صلب سازه گستر رادیس گیل (از ۱۳۹۴ تاکنون)، دارنده بالاترین رتبه صلاحیت پیمانکاری شخص حقیقی (پایه ۱ از سازمان مدیریت و برنامه‌ریزی استان گیلان و گواهینامه صلاحیت از استانداری گیلان) و عضو رسمی سازمان نظام مهندسی ساختمان ایران (پروانه پایه ۲ اجرا)، هدایت و اجرای طیف گسترده‌ای از پروژه‌های ساختمانی، عمرانی و ابرپروژه‌ها را در ایران بر عهده داشته‌ام. با تکیه بر این سوابق گسترده اجرایی، امروز در آلمان در حوزه طراحی سازه (Tragwerksplanung) و مدل‌سازی سه‌بعدی فولاد (Advance Steel / BIM) فعالیت می‌کنم و دارای مجوز رسمی عنوان «Ingenieur» و عضویت در سازمان نظام مهندسی NRW (IK-Bau NRW) هستم.",
    btnProjects: "مشاهده پروژه‌ها",
    btnCerts: "تمامی گواهینامه‌ها و مدارک",
    btnContact: "تماس با من",
    kpiProjectsHint: "شاخص‌های کلیدی پروژه‌ها (برای مشاهده جزئیات هر پروژه کلیک کنید):",
    skillsLabel: "تخصص‌های کلیدی و نرم‌افزارها:",
    secProjectsTitle: "پروژه‌های شاخص و سوابق اجرایی (آلمان و ایران)",
    secProjectsSub: "برای ورود به صفحه اختصاصی هر پروژه، مشاهده شرح خدمات فنی و گالری تصاویر کلیک کنید",
    viewProjectBtn: "← باز کردن شیت پروژه",
    secExpTitle: "سوابق حرفه‌ای، مدیریتی و پیمانکاری",
    secExpSub: "عضویت‌های نظام مهندسی، مجوزهای پیمانکاری و مسیر شغلی از جدیدترین به قدیمی‌ترین",
    secChambersTitle: "عضویت در سازمان‌های نظام مهندسی، مجوزهای رسمی پیمانکاری و شرکت شخصی (آلمان و ایران)",
    secTimelineTitle: "مسیر شغلی و اجرایی (به ترتیب زمانی)",
    filterAll: "همه سوابق",
    filterDe: "آلمان",
    filterIr: "ایران",
    secSideTitle: "فعالیت‌های اجتماعی، شبکه‌سازی و کسب‌وکارهای جانبی",
    secSideSub: "مشارکت‌های داوطلبانه در آلمان و همکاری‌های تجاری و بازاریابی دیجیتال در ایران",
    secCertsTitle: "درخت زمانی مدارک دانشگاهی، پروانه‌های نظام مهندسی و گواهینامه‌ها",
    secCertsSub: "مرتب‌شده بر اساس سال اخذ مدرک (از ۱۴۰۳ تا ۱۳۸۶) — نظام مهندسی NRW آلمان، نظام مهندسی ایران، سازمان مدیریت و دانشگاه‌ها",
    secLangLicTitle: "مدارک زبان، آزمون زندگی در آلمان و گواهینامه‌های رانندگی",
    secLangLicSub: "مدارک رسمی زبان آلمانی (telc B2 / DTZ B1)، آزمون آشنایی با قوانین و جامعه آلمان و گواهینامه‌های رانندگی آلمان و ایران",
    secContactTitle: "ارتباط و اطلاعات تماس",
    secContactSub: "این وب‌سایت صرفاً به عنوان رزومه آنلاین شخصی جهت معرفی سوابق تحصیلی و شغلی برای موقعیت‌های استخدامی مهندسی در آلمان و بین‌الملل ایجاد شده است.",
    contactLocLabel: "محل سکونت",
    contactLocValue: "نوردراین-وستفالن (NRW)، آلمان",
    contactPhoneLabel: "تلفن تماس",
    contactEmailLabel: "ایمیل",
    contactLinkedinLabel: "لینکدین",
    scopeHeading: "شرح خدمات فنی، مسئولیت‌ها و دستاوردهای کلیدی",
    galleryTitle: "گالری تصاویر پروژه",
    galleryUnavailable: "در حال حاضر گالری تصویری برای این پروژه ثبت نشده است.",
    skipToContent: "پرش به محتوای اصلی",
    footerBrandRole: "میلاد خباز نیا — مهندس عمران (B.Sc.) | عضو IK-Bau NRW (آلمان)",
    footerPrivacyBadge: "رزومه آنلاین شخصی (غیرتجاری) • بدون کوکی • بدون ردیابی • بدون Google Fonts",
    footerImpressumBtn: "شناسنامه و سلب مسئولیت (Impressum)",
    footerDatenschutzBtn: "حریم خصوصی (Datenschutz / DSGVO)",
    footerDisclaimer:
      "تذکر حقوقی و سلب مسئولیت: این وب‌سایت منحصراً یک رزومه آنلاین شخصی و غیرتجاری (Privater Online-Lebenslauf) جهت معرفی سوابق تحصیلی و شغلی برای استخدام است و هیچ‌گونه خدمات تجاری، تبلیغات، مشاوره مهندسی/محاسبات سازه یا پیشنهاد قراردادی در آن ارائه نمی‌شود. تمامی اطلاعات غیرالزام‌آور و بدون ضمانت حقوقی (Ohne Gewähr) بوده و در سقف مجاز قوانین آلمان، هرگونه مسئولیت ناشی از استناد یا استفاده از محتوای آن سلب می‌گردد.",
    backToPortfolio: "→ بازگشت به صفحه اصلی",
    prevProject: "پروژه قبلی",
    nextProject: "پروژه بعدی",
    sheetLabel: "شیت پروژه",
    keyboardHint: "راهنما: با کلیدهای ← و → بین شیت‌های پروژه جابه‌جا شوید"
  },
  en: {
    dir: "ltr",
    ogLocale: "en_US",
    pageTitle: "Milad Khabaz Nia — Civil Engineer | Member IK-Bau NRW (Germany) & Iran",
    metaDesc: "Milad Khabaz Nia — Civil Engineer (B.Sc.), Voluntary Member of IK-Bau NRW (North Rhine-Westphalia, Germany) & Iranian Construction Engineering Organization. Structural Engineering (Tragwerksplanung), 3D Steel Modeling (Advance Steel / BIM), and 15+ years of execution and project management.",
    navSubtitle: "Civil Engineer (B.Sc.) • NRW (Germany) & Iran",
    navAbout: "About",
    navProjects: "Projects",
    navExperience: "Experience",
    navSide: "Activities",
    navCerts: "Certificates",
    navLangLic: "Languages & Licenses",
    navContact: "Contact",
    navPrint: "🖨️ Print / PDF",
    heroBadge: "Civil Engineer (B.Sc.) • Member IK-Bau NRW (Germany) & Iran",
    heroName: "Milad Khabaz Nia",
    heroRole: "Civil Engineer (B.Sc.) | Member IK-Bau NRW (Germany) | Engineering Organization Iran (Grade 2 Execution)",
    heroLocation: "📍 NRW, Germany",
    heroSummary:
      "Over 15 years of executive, managerial, and contracting experience in Iran as a civil engineer, builder, project manager, and licensed contractor for public and private sector projects. As Owner & Managing Director of Solb Sazeh Gostar Radis Gil Technical Engineering Co. (since 2015), holder of the highest Grade 1 Natural-Person Contractor Qualification (Guilan Management & Planning Organization and Governorate General of Guilan), and member of the Iranian Construction Engineering Organization (Grade 2 Execution License), I led major building, civil, and infrastructure projects across Iran. Building upon this extensive field background, I am currently active in Germany in structural engineering (Tragwerksplanung) and 3D steel modeling (Advance Steel / BIM), officially authorized to bear the title 'Ingenieur' and a member of Ingenieurkammer-Bau NRW.",
    btnProjects: "View Projects",
    btnCerts: "All Certificates & Credentials",
    btnContact: "Contact Me",
    kpiProjectsHint: "Key Project Highlights (click any card to jump directly to the project sheet):",
    skillsLabel: "Core Competencies & Software:",
    secProjectsTitle: "Featured Projects & Track Record (Germany & Iran)",
    secProjectsSub: "Click any project card to open its dedicated engineering sheet and photo gallery",
    viewProjectBtn: "Open Project Sheet →",
    secExpTitle: "Professional, Managerial & Contracting Experience",
    secExpSub: "Engineering chamber memberships, contractor classifications, and chronological career path",
    secChambersTitle: "Engineering Chambers, State Contractor Licenses & Own Company (Germany & Iran)",
    secTimelineTitle: "Chronological Career & Execution Track Record",
    filterAll: "All Regions",
    filterDe: "Germany",
    filterIr: "Iran",
    secSideTitle: "Civic Engagement, Networking & Additional Business Activities",
    secSideSub: "Voluntary community work in Germany and digital marketing / commercial partnerships in Iran",
    secCertsTitle: "Chronological Tree of Academic Degrees, Licenses & Certificates",
    secCertsSub: "Sorted chronologically (2024 to 2007) — IK-Bau NRW Germany, Iranian Engineering Organization, Planning Authorities, and Universities",
    secLangLicTitle: "Language Certificates, 'Leben in Deutschland' Exam & Driving Licenses",
    secLangLicSub: "Official German language certificates (telc B2 / DTZ B1), civic integration test, and German & Iranian driving licenses",
    secContactTitle: "Contact & Direct Inquiry",
    secContactSub: "This website serves strictly as a private, non-commercial online CV presenting academic and professional credentials for civil and structural engineering roles.",
    contactLocLabel: "Location",
    contactLocValue: "North Rhine-Westphalia (NRW), Germany",
    contactPhoneLabel: "Phone",
    contactEmailLabel: "Email",
    contactLinkedinLabel: "LinkedIn",
    scopeHeading: "Technical Scope, Responsibilities & Key Achievements",
    galleryTitle: "Project Photo Gallery",
    galleryUnavailable: "No photo gallery is attached to this project sheet yet.",
    skipToContent: "Skip to main content",
    footerBrandRole: "Milad Khabaz Nia — Civil Engineer (B.Sc.) | Member IK-Bau NRW (Germany)",
    footerPrivacyBadge: "Private Non-Commercial Online CV • No Cookies • No Tracking • No Google Fonts",
    footerImpressumBtn: "Legal Notice & Disclaimer (Impressum)",
    footerDatenschutzBtn: "Privacy Policy (Datenschutz / GDPR)",
    footerDisclaimer:
      "Legal Notice & Disclaimer: This website is strictly a private, non-commercial online CV (Privater Online-Lebenslauf) created solely to present academic and professional qualifications for employment. It offers no commercial services, advertising, structural calculations, engineering advice, or contractual proposals. All information is provided on a non-binding basis without warranty (ohne Gewähr); within statutory limits under German law, any liability arising from reliance on or use of these contents is excluded.",
    backToPortfolio: "← Back to Portfolio",
    prevProject: "Previous Project",
    nextProject: "Next Project",
    sheetLabel: "Project Sheet",
    keyboardHint: "Tip: Use ← and → keys to switch between project sheets"
  },
  de: {
    dir: "ltr",
    ogLocale: "de_DE",
    pageTitle: "Milad Khabaz Nia — Ingenieur (Bauingenieurwesen) | Freiwilliges Mitglied IK-Bau NRW",
    metaDesc: "Milad Khabaz Nia — Bauingenieur (B.Sc.), berechtigt zur Führung der Berufsbezeichnung „Ingenieur“ in NRW und freiwilliges Mitglied der IK-Bau NRW. Schwerpunkte: Tragwerksplanung, 3D-Stahlbaumodellierung (Autodesk Advance Steel / BIM) sowie über 15 Jahre Bauleitungs- und Projektleitungserfahrung.",
    navSubtitle: "Ingenieur (Bauingenieurwesen) • NRW (Deutschland) & Iran",
    navAbout: "Über mich",
    navProjects: "Projekte",
    navExperience: "Werdegang",
    navSide: "Engagement",
    navCerts: "Zertifikate",
    navLangLic: "Sprachen & Führerschein",
    navContact: "Kontakt",
    navPrint: "🖨️ Drucken / PDF",
    heroBadge: "Ingenieur (Bauingenieurwesen) • Freiwilliges Mitglied IK-Bau NRW & Iran",
    heroName: "Milad Khabaz Nia",
    heroRole: "Ingenieur (Bauingenieurwesen, ZAB Bachelor-Ebene) | Freiwilliges Mitglied IK-Bau NRW | Ingenieurkammer Iran (Ausführung Kl. 2)",
    heroLocation: "📍 NRW, Deutschland",
    heroSummary:
      "Über 15 Jahre Ausführungs-, Leitungs- und Unternehmererfahrung im Iran als Bauingenieur, Bauunternehmer, Projektleiter sowie staatlich zugelassener Auftragnehmer für öffentliche und private Bauvorhaben. Als Geschäftsführer und Vorstandsmitglied der Solb Sazeh Gostar Radis Gil Technical Engineering Co. (gegr. 12.2015), Inhaber der staatlichen Unternehmerzulassung für Einzelpersonen (Bauklasse 1 der Planungs- und Budgetorganisation der Provinz Gilan sowie Zulassung des Gouvernements Gilan) und Mitglied der Iranischen Ingenieurkammer (Bauausführung Klasse 2) habe ich umfangreiche Hochbau-, Tiefbau- und Großprojekte im Iran geleitet. Aufbauend auf dieser langjährigen Praxiserfahrung bin ich heute in Deutschland im Bereich Tragwerksplanung und 3D-Stahlbau-Konstruktion (Advance Steel / BIM) tätig, berechtigt zur Führung der geschützten Berufsbezeichnung „Ingenieur“ (§ 13 Abs. 6 BQFG NRW) und freiwilliges Mitglied der Ingenieurkammer-Bau NRW.",
    btnProjects: "Projekte ansehen",
    btnCerts: "Alle Urkunden & Zertifikate",
    btnContact: "Kontakt aufnehmen",
    kpiProjectsHint: "Projekt-Kennzahlen (klicken Sie auf eine Karte, um direkt zum Projektsheet zu wechseln):",
    skillsLabel: "Kernkompetenzen & Software:",
    secProjectsTitle: "Referenzprojekte & Leistungsbilanz (Deutschland & Iran)",
    secProjectsSub: "Wählen Sie ein Projekt aus, um das jeweilige Projektsheet und die Fotogalerie zu öffnen",
    viewProjectBtn: "Projektsheet öffnen →",
    secExpTitle: "Beruflicher Werdegang, Projektleitung & Unternehmertum",
    secExpSub: "Ingenieurkammer-Mitgliedschaften, staatliche Zulassungen und chronologische Laufbahn",
    secChambersTitle: "Ingenieurkammern, Staatliche Unternehmerzulassungen & Eigenes Unternehmen (DE & Iran)",
    secTimelineTitle: "Chronologischer Werdegang & Projekterfahrung",
    filterAll: "Alle Stationen",
    filterDe: "Deutschland",
    filterIr: "Iran",
    secSideTitle: "Gesellschaftliches Engagement, Networking & Weitere Aktivitäten",
    secSideSub: "Ehrenamtliches Engagement in Deutschland sowie Vertriebs- und Digitalprojekte im Iran",
    secCertsTitle: "Chronologischer Nachweisbaum: Studium, Zulassungen & Zertifikate",
    secCertsSub: "Chronologisch sortiert (2024 bis 2007) — IK-Bau NRW, Ingenieurkammer Iran, Planungsbehörden sowie Hochschulen",
    secLangLicTitle: "Sprachzertifikate, Test „Leben in Deutschland“ & Führerscheine",
    secLangLicSub: "Offizielle Deutsch-Zertifikate (telc B2 / DTZ B1), Einbürgerungstest sowie deutscher und iranischer Führerschein",
    secContactTitle: "Kontakt & Erreichbarkeit",
    secContactSub: "Diese Website dient ausschließlich als privater, nicht-kommerzieller Online-Lebenslauf zur Darstellung meines beruflichen Werdegangs für Festanstellungen im Bauingenieurwesen.",
    contactLocLabel: "Wohnort",
    contactLocValue: "Nordrhein-Westfalen (NRW), Deutschland",
    contactPhoneLabel: "Telefon",
    contactEmailLabel: "E-Mail",
    contactLinkedinLabel: "LinkedIn",
    scopeHeading: "Leistungsumfang, Verantwortlichkeiten & Projekterfolge",
    galleryTitle: "Projekt-Fotogalerie",
    galleryUnavailable: "Für dieses Projekt ist derzeit keine Fotogalerie hinterlegt.",
    skipToContent: "Zum Hauptinhalt springen",
    footerBrandRole: "Milad Khabaz Nia — Ingenieur (Bauingenieurwesen) | Freiwilliges Mitglied IK-Bau NRW",
    footerPrivacyBadge: "Privater Online-Lebenslauf (nicht-kommerziell) • Keine Cookies • Kein Tracking • Keine Google Fonts",
    footerImpressumBtn: "Impressum & Haftungsausschluss",
    footerDatenschutzBtn: "Datenschutzerklärung (DSGVO)",
    footerDisclaimer:
      "Rechtlicher Hinweis & Haftungsausschluss: Diese Website dient ausschließlich als privater, nicht-kommerzieller Online-Lebenslauf zur Vorstellung beruflicher Qualifikationen für Festanstellungen. Es werden keinerlei gewerbliche oder freiberufliche Ingenieur-, Planungs- oder Statikleistungen, keine Beratung, keine Werbung und keine Vertragsangebote bereitgestellt. Sämtliche Angaben erfolgen unverbindlich und ohne Gewähr; jede Haftung für Schäden aus der Nutzung oder dem Vertrauen auf die dargestellten Informationen ist im gesetzlich zulässigen Rahmen nach deutschem Recht ausgeschlossen.",
    backToPortfolio: "← Zurück zur Übersicht",
    prevProject: "Vorheriges Projekt",
    nextProject: "Nächstes Projekt",
    sheetLabel: "Projektsheet",
    keyboardHint: "Tipp: Mit den Pfeiltasten ← und → zwischen Projektsheets wechseln"
  }
};

/* =========================================================================
   CORE CREDENTIAL KPIs & PROJECT HIGHLIGHT KPIs
   ========================================================================= */
const topKpisData = [
  {
    accent: "bg-steel-600 dark:bg-steel-400",
    fa: { title: "بیش از ۱۵ سال", sub: "سابقه اجرایی، مدیریت پروژه و پیمانکاری (ایران و آلمان)" },
    en: { title: "15+ Years", sub: "Execution, Project Management & Contracting (Iran & Germany)" },
    de: { title: "15+ Jahre", sub: "Bauleitung, Projektmanagement & Unternehmertum (Iran & DE)" }
  },
  {
    accent: "bg-bronze-500",
    fa: { title: "IK-Bau NRW (آلمان)", sub: "عضو نظام مهندسی NRW + مجوز رسمی عنوان Ingenieur" },
    en: { title: "IK-Bau NRW (Germany)", sub: "Chamber Member + Authorized 'Ingenieur' Title (ZAB)" },
    de: { title: "IK-Bau NRW", sub: "Kammermitglied + Berechtigung „Ingenieur“ (ZAB anerkannt)" }
  },
  {
    accent: "bg-turquoise-500",
    fa: { title: "نظام مهندسی و پیمانکاری", sub: "پایه ۲ اجرا (نظام مهندسی) • پیمانکار شخص حقیقی پایه ۱ (گیلان)" },
    en: { title: "Grade 2 & Grade 1", sub: "Grade 2 Execution License • Grade 1 Natural-Person Contractor" },
    de: { title: "Zulassung Kl. 2 & 1", sub: "Bauausführung Kl. 2 • Personenbezogene Bauklasse 1 (Einzelperson)" }
  },
  {
    accent: "bg-steel-500",
    fa: { title: "DE / EN / FA", sub: "مدرک رسمی آلمانی telc B2 + گواهینامه رانندگی آلمان (کلاس B)" },
    en: { title: "DE / EN / FA", sub: "Certified German telc B2 + German Driving License (Class B)" },
    de: { title: "DE / EN / FA", sub: "telc Deutsch B2 Zertifikat + Deutscher Führerschein (Kl. B)" }
  }
];

const projectKpisData = [
  {
    projectId: "tragwerksplanung-de",
    fa: { metric: "Tragwerksplanung / BIM", label: "طراحی سازه و مدل‌سازی سه‌بعدی فولاد (Advance Steel) در آلمان" },
    en: { metric: "Structural / BIM (DE)", label: "Structural Design & 3D Steel Modeling (Advance Steel) in Germany" },
    de: { metric: "Tragwerksplanung / BIM", label: "Stahlbau-Konstruktion & 3D-Modellierung (Advance Steel)" }
  },
  {
    projectId: "sistan-water-supply",
    fa: { metric: "۴۶٬۰۰۰ هکتار ابرپروژه ملی", label: "طرح آب‌رسانی سیستان — قطعه هیرمند ۱ (شرکت خاور خاک)" },
    en: { metric: "46,000-Ha Mega-Project", label: "Sistan Water Supply — Hirmand Lot 1 (Khavar Khak Co.)" },
    de: { metric: "46.000 ha Großprojekt", label: "Wasserversorgung Sistan — Los Hirmand 1 (Khavar Khak)" }
  },
  {
    projectId: "solb-sazeh-gostar",
    fa: { metric: "مدیرعامل از ۱۳۹۴ تاکنون", label: "شرکت فنی مهندسی صلب سازه گستر رادیس گیل (اجرای ساختمان و عمرانی)" },
    en: { metric: "CEO Since 2015", label: "Solb Sazeh Gostar Radis Gil Engineering Co. (Building & Civil)" },
    de: { metric: "Geschäftsführer seit 2015", label: "Solb Sazeh Gostar Radis Gil Co. (Hoch- & Tiefbau)" }
  },
  {
    projectId: "parand-new-city",
    fa: { metric: "۱۶٬۰۸۰ واحد مسکونی", label: "ابرپروژه شهر جدید پرند (شرکت کیسون) — لوح سپاس تیر ۱۳۹۲" },
    en: { metric: "16,080 Housing Units", label: "Parand New City Mega-Project (Kayson) — Appreciation Jul 2013" },
    de: { metric: "16.080 Wohneinheiten", label: "Großprojekt Parand New City (Kayson) — Auszeichnung Jul 2013" }
  }
];

/* =========================================================================
   CORE COMPETENCIES & ENGINEERING SOFTWARE (No Kalkulation / HOAI / VOB)
   ========================================================================= */
const skillsData = [
  { fa: "طراحی سازه (Tragwerksplanung)", en: "Structural Engineering (Tragwerksplanung)", de: "Tragwerksplanung" },
  { fa: "Autodesk Advance Steel (مدل‌سازی ۳D فولاد)", en: "Autodesk Advance Steel (3D Steel)", de: "Autodesk Advance Steel (3D-Stahlbau)" },
  { fa: "AutoCAD / CAD دوبعدی و سه‌بعدی", en: "AutoCAD 2D / 3D", de: "AutoCAD 2D / 3D" },
  { fa: "مدل‌سازی اطلاعات ساختمان (BIM)", en: "BIM Coordination & Modeling", de: "BIM-Modellierung & Koordination" },
  { fa: "مدیریت پروژه و کارگاه (Bauleitung)", en: "Site & Project Management", de: "Bau- & Projektleitung" },
  { fa: "اجرای سازه‌های بتنی و فولادی", en: "Reinforced Concrete & Steel Execution", de: "Stahlbeton- & Stahlbauausführung" },
  { fa: "پروژه‌های زیرساختی و انتقال آب", en: "Hydraulic & Water Infrastructure", de: "Tief- & Wasserbau-Infrastruktur" },
  { fa: "کنترل کیفیت، متره و صورت‌وضعیت", en: "QA/QC, Quantity Surveying & Billing", de: "Qualitätssicherung & Abrechnung" },
  { fa: "ETABS / SAFE", en: "ETABS / SAFE", de: "ETABS / SAFE" },
  { fa: "MS Office / مدیریت مستندات", en: "MS Office / Documentation", de: "MS Office / Projektdokumentation" }
];

