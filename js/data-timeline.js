/* =========================================================================
   CHRONOLOGICAL EXPERIENCE TIMELINE (Exact Official Dates — Newest to Oldest)
   ========================================================================= */
const timelineData = [
  {
    country: "de",
    fa: {
      period: "دی ۱۴۰۳ تاکنون",
      location: "نوردراین-وستفالن (NRW)، آلمان",
      role: "شاغل در رشته مهندسی عمران (مدل‌سازی سه‌بعدی فولاد، BIM و سازه)",
      org: "فعالیت حرفه‌ای مهندسی عمران در آلمان (NRW)",
      bullets: [
        "همکاری مهندسی در حوزه سازه، مدل‌سازی سه‌بعدی و تهیه نقشه‌های کارگاهی سازه‌های فلزی در Autodesk Advance Steel و Revit.",
        "برداشت دقیق وضع موجود با اسکن لیزری سه‌بعدی (Trimble X9) منطبق با استانداردهای DIN و Eurocode.",
        "عضو رسمی سازمان نظام مهندسی NRW (IK-Bau NRW) با مجوز قانونی عنوان Ingenieur، معادل‌سازی مدرک ZAB و مدرک زبان telc B2."
      ]
    },
    en: {
      period: "Since 15.01.2025",
      location: "North Rhine-Westphalia (NRW), Germany",
      role: "Working in Civil Engineering (3D Steel Modeling, BIM & Structural Engineering)",
      org: "Professional Civil Engineering Activity in Germany (NRW)",
      bullets: [
        "Engineering work in structural design support, 3D steel detailing, and workshop drawings in Autodesk Advance Steel and Revit.",
        "High-precision 3D as-built laser scanning (Trimble X9) compliant with German DIN and Eurocode standards.",
        "Official Member of IK-Bau NRW with authorized 'Ingenieur' title, ZAB degree recognition, telc Deutsch B2, and German Class B driving license."
      ]
    },
    de: {
      period: "Seit 15.01.2025",
      location: "Nordrhein-Westfalen (NRW), Deutschland",
      role: "Berufstätig im Bauingenieurwesen (3D-Stahlbaumodellierung, BIM & Konstruktion)",
      org: "Berufliche Ingenieurtätigkeit in Deutschland (NRW)",
      bullets: [
        "Mitarbeit im Bauingenieurwesen, 3D-Modellierung und Werkstattplanung im Stahlbau (Autodesk Advance Steel, Revit).",
        "Präzises 3D-Laserscanning (Trimble X9) für Bestandsaufnahmen nach DIN- und Eurocode-Normen.",
        "Mitglied der Ingenieurkammer-Bau NRW inkl. Berechtigung „Ingenieur“, ZAB-Zeugnisbewertung, telc Deutsch B2 und Führerschein Klasse B."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "خرداد ۱۳۹۷ – خرداد ۱۳۹۹",
      location: "دشت سیستان (قطعه هیرمند ۱)، ایران",
      role: "جانشین مدیر پروژه و سرپرست کارگاه — زیرساخت آب",
      org: "شرکت فنی مهندسی خاور خاک — ابرپروژه ۴۶٬۰۰۰ هکتاری سیستان",
      bullets: [
        "مدیریت اجرایی کامل کارگاه EPC قطعه هیرمند ۱ شامل ایستگاه پمپاژ، مخزن ۲ میلیون لیتری، ۲۹۰ کیلومتر خطوط GRP و پلی‌اتیلن (۲۵ تا ۱۶۰۰mm) و ۳۰ کیلومتر جاده دسترسی.",
        "اجرای حوضچه‌های تقسیم و آرامش ۵ هکتاری (انتقال ۳۵ تا ۴۵ میلیون مترمکعب آب در سال) و راهبری ۳۰۰ پرسنل و ناوگان ماشین‌آلات سنگین."
      ]
    },
    en: {
      period: "06.2018 – 06.2020",
      location: "Sistan Plain (Hirmand Lot 1), Iran",
      role: "Deputy Project Manager & Site Manager — Water Infrastructure",
      org: "Khavar Khak Technical Engineering Co. — 46,000-Ha Sistan Mega-Project",
      bullets: [
        "Full EPC site execution management of Hirmand Lot 1 including pumping station, 2M-liter reservoir, 290 km GRP/PE pipelines (25–1600mm), and 30 km service roads.",
        "Delivered 5-hectare stilling & distribution basins (35–45M m³/yr water allocation) and led 300 site personnel under strict QA/QC and HSE standards."
      ]
    },
    de: {
      period: "06.2018 – 06.2020",
      location: "Sistan-Ebene (Los Hirmand 1), Iran",
      role: "Stellv. Projektleiter & Bauleiter — Wasserbau-Infrastruktur",
      org: "Khavar Khak Technical Engineering Co. — 46.000-ha Großprojekt Sistan",
      bullets: [
        "Gesamte EPC-Baustellenleitung im Los Hirmand 1 inkl. Pumpwerk, 2-Mio.-Liter-Speicher, 290 km GFK-/PE-Leitungen (DN 25–1600 mm) und 30 km Zufahrtsstraßen.",
        "Bau von 5-ha-Beruhigungs- und Verteilbecken (35–45 Mio. m³/Jahr) sowie Führung von 300 Mitarbeitenden nach strengen HSE- und Qualitätsstandards."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "بهمن ۱۳۹۴ – خرداد ۱۳۹۷",
      location: "دشت سیستان (قطعه هیرمند ۱)، ایران",
      role: "سرپرست دفتر فنی — زیرساخت آب",
      org: "شرکت فنی مهندسی خاور خاک — ابرپروژه ۴۶٬۰۰۰ هکتاری سیستان",
      bullets: [
        "بررسی و تطبیق نقشه‌های اجرایی سازه‌های فلزی و بتن مسلح، متره و برآورد مصالح و تجهیزات برای ۲۹۰ کیلومتر خط انتقال (۲۵ تا ۱۶۰۰mm) و ابنیه فنی.",
        "تهیه صورت‌وضعیت‌های کارفرما، رسیدگی به صورت‌وضعیت پیمانکاران جزء و هماهنگی فنی با دستگاه نظارت."
      ]
    },
    en: {
      period: "01.2016 – 06.2018",
      location: "Sistan Plain (Hirmand Lot 1), Iran",
      role: "Head of Technical Office — Water Infrastructure",
      org: "Khavar Khak Technical Engineering Co. — 46,000-Ha Sistan Mega-Project",
      bullets: [
        "Reviewed steel and reinforced concrete execution drawings, material/cost estimates for 290 km pipelines (25–1600mm), and hydraulic basins.",
        "Prepared client progress billing, verified subcontractor invoices, and led technical coordination with supervising consultants."
      ]
    },
    de: {
      period: "01.2016 – 06.2018",
      location: "Sistan-Ebene (Los Hirmand 1), Iran",
      role: "Leiter des Technischen Büros — Wasserbau-Infrastruktur",
      org: "Khavar Khak Technical Engineering Co. — 46.000-ha Großprojekt Sistan",
      bullets: [
        "Prüfung von Stahl- und Stahlbeton-Ausführungsplänen sowie Mengenermittlung für 290 km Rohrleitungen (DN 25–1600 mm) und Wasserbauwerke.",
        "Erstellung der Bauherrenabrechnung, Prüfung von Nachunternehmerrechnungen und technische Abstimmung mit der Bauüberwachung."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "آذر ۱۳۹۴ تاکنون",
      location: "استان گیلان، ایران",
      role: "مالک، بنیان‌گذار و مدیرعامل شرکت فنی مهندسی",
      org: "شرکت فنی مهندسی صلب سازه گستر رادیس گیل",
      bullets: [
        "تأسیس، مالکیت و مدیریت عامل مستمر شرکت جهت اجرای کلید در دست پروژه‌های ساختمانی مسکونی، اداری، بازسازی، سازه‌های فلزی و تأسیسات.",
        "مدیریت قراردادها، مناقصات، تدارکات و کنترل کیفیت تمامی مراحل ساخت تا تحویل قطعی با بهره‌گیری از پروانه پایه ۲ اجرا."
      ]
    },
    en: {
      period: "Since 12.2015",
      location: "Guilan Province, Iran",
      role: "Owner, Founder & Managing Director",
      org: "Solb Sazeh Gostar Radis Gil Technical Engineering Co.",
      bullets: [
        "Founded and continuously managed turnkey residential, office, renovation, structural metalwork, and MEP construction projects.",
        "Directed contracting, tendering, procurement, and site quality assurance from groundbreaking to final handover backed by Grade 2 Execution License."
      ]
    },
    de: {
      period: "Seit 12.2015",
      location: "Provinz Gilan, Iran",
      role: "Inhaber, Gründer & Geschäftsführer",
      org: "Solb Sazeh Gostar Radis Gil Technical Engineering Co.",
      bullets: [
        "Gründung und kontinuierliche Leitung von schlüsselfertigen Wohn-, Büro-, Sanierungs-, Stahlbau- und TGA-Projekten.",
        "Vertragsmanagement, Ausschreibungen, Beschaffung und Qualitätssicherung bis zur Objektübergabe auf Basis der Ausführungslizenz Klasse 2."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "شهریور ۱۳۹۳ – شهریور ۱۴۰۱",
      location: "استان گیلان، ایران",
      role: "پیمانکار شخص حقیقی دارای صلاحیت پایه ۱ (ساختمان و ابنیه)",
      org: "قراردادهای دولتی و خصوصی • استان گیلان",
      bullets: [
        "اخذ گواهینامه صلاحیت پیمانکار شخص حقیقی پایه ۳ از استانداری گیلان (شهریور ۱۳۹۳)، پیمانکار شخص حقیقی پایه ۳ (بهمن ۱۴۰۰) و ارتقا به پیمانکار شخص حقیقی پایه ۱ از سازمان مدیریت و برنامه‌ریزی استان گیلان (شهریور ۱۴۰۱).",
        "شرکت در مناقصات دولتی و اجرای مستقیم قراردادهای بازسازی، نوسازی، تعویض موتورخانه مرکزی و دکوراسیون اداری با تحویل قطعی بدون نقص."
      ]
    },
    en: {
      period: "09.2014 – 09.2022",
      location: "Guilan Province, Iran",
      role: "Natural-Person Building Contractor (Grade 1 Individual Qualification)",
      org: "Public & Private Construction Contracts • Guilan Province",
      bullets: [
        "Awarded Natural-Person Contractor Qualification Grade 3 by Guilan Governorate (10.09.2014), Grade 3 (19.02.2022) and upgraded to Grade 1 by Guilan Planning & Budget Organization (10.09.2022).",
        "Participated in public tenders and directly executed institutional renovations, central boiler room replacements, and fit-out contracts delivered defect-free."
      ]
    },
    de: {
      period: "09.2014 – 09.2022",
      location: "Provinz Gilan, Iran",
      role: "Staatlich zugelassener Bauunternehmer (Einzelperson / Personenbezogen) – Bauklasse 1",
      org: "Öffentliche & Private Bauaufträge • Provinz Gilan",
      bullets: [
        "Erhalt der personenbezogenen Unternehmerzulassung (Einzelperson) Bauklasse 3 vom Gouvernement Gilan (10.09.2014), Bauklasse 3 (19.02.2022) sowie Aufstieg in Bauklasse 1 der Planungs- und Budgetorganisation Gilan (10.09.2022).",
        "Teilnahme an öffentlichen Ausschreibungen und direkte Ausführung von Sanierungs-, Heizzentralen- und Ausbauprojekten mit mängelfreier Endabnahme."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "بهمن ۱۳۹۱ – خرداد ۱۳۹۳",
      location: "شهر جدید پرند (فاز ۶، تهران)، ایران",
      role: "کارشناس اجرایی — ابرپروژه شهرک‌سازی پرند (۱۶ ماه)",
      org: "شرکت کیسون — ابرپروژه مسکونی شهر جدید پرند",
      bullets: [
        "مسئول اجرای عملیات محوطه‌سازی شامل پیاده‌رو، جدول، دیوار حایل، کانال بتنی و بررسی صورت‌وضعیت پیمانکاران محوطه‌سازی.",
        "مسئول اجرای طرح آزمایشی خیابان بتن غلطکی (RCCP) و دریافت لوح سپاس رسمی تیر ۱۳۹۲؛ همچنین مسئول اجرای طرح آزمایشی واحدهای العامریه بغداد–عراق."
      ]
    },
    en: {
      period: "01.2013 – 06.2014",
      location: "Parand New City (Phase 6, Tehran), Iran",
      role: "Execution Engineer — Parand Mass-Housing Mega-Project (16 Months)",
      org: "Kayson Inc. — Parand New City Residential Development",
      bullets: [
        "Responsible for civil site works (sidewalks, curbs, retaining walls, concrete drainage channels) and reviewing site-works subcontractor progress billing.",
        "Led pilot execution of Roller-Compacted Concrete Pavement (RCCP) road (Official Letter of Appreciation, July 2013) and pilot housing units for Al-Amiriya, Baghdad (Iraq)."
      ]
    },
    de: {
      period: "01.2013 – 06.2014",
      location: "Parand New City (Phase 6, Teheran), Iran",
      role: "Bauingenieur — Großwohnungsbau Parand New City (16 Monate)",
      org: "Kayson Inc. — Großprojekt Parand New City",
      bullets: [
        "Verantwortlich für Außenanlagenbau (Gehwege, Bordsteine, Stützmauern, Betonkanäle) sowie Prüfung der Leistungsabrechnungen von Nachunternehmern.",
        "Leitung des Pilotprojekts Walzbetonstraße (RCCP — Anerkennungsurkunde Juli 2013) sowie Pilotausführung von Wohneinheiten für Al-Amiriya (Bagdad, Irak)."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "فروردین ۱۳۹۱ – دی ۱۳۹۱",
      location: "منطقه آزاد بندر انزلی (گیلان)، ایران",
      role: "کارشناس اجرایی — مسئول اجرای نمای فایبرگلاس و زیرسازی فلزی (۹ ماه)",
      org: "شرکت برج‌سازان طاووس — پروژه برج‌های ۲۲ طبقه طاووس",
      bullets: [
        "تولید، کنترل کیفیت و نصب سیستم نمای کامپوزیت فایبرگلاس مقاوم در برابر رطوبت ساحلی برای ۴ برج ۲۰ و ۲۲ طبقه (۱٬۰۷۰ واحد، ۱۷۰٬۰۰۰ مترمربع).",
        "اجرای شاسی‌کشی و زیرسازی فلزی نما با پروفیل‌های L، U و F و هماهنگی تیم‌های تولید، اسکلت، نصب در ارتفاع و ایمنی (HSE)."
      ]
    },
    en: {
      period: "04.2012 – 12.2012",
      location: "Bandar Anzali Free Zone (Guilan), Iran",
      role: "Execution Engineer — Coastal Fiberglass Facade & Steel Substructure (9 Months)",
      org: "Borj Sazan Tavoos Co. — 22-Story Tavoos Towers Complex",
      bullets: [
        "Production, quality control, and high-altitude installation of moisture-resistant fiberglass facade panels across 4 towers (1,070 units, 170,000 m²).",
        "Executed steel facade substructures using L, U, and F profiles and coordinated fabrication, structural, installation, and HSE teams."
      ]
    },
    de: {
      period: "04.2012 – 12.2012",
      location: "Freihandelszone Bandar Anzali (Gilan), Iran",
      role: "Bauingenieur — Fassadenbau & Stahl-Unterkonstruktion (9 Monate)",
      org: "Borj Sazan Tavoos Co. — 22-geschossige Tavoos-Wohntürme",
      bullets: [
        "Herstellung, Qualitätskontrolle und Höhenmontage von Glasfaser-Fassadenplatten für 4 Wohntürme (1.070 WE, 170.000 m² BGF).",
        "Errichtung der Stahl-Unterkonstruktion (L-, U-, F-Profile) sowie Koordination von Fertigung, Rohbau, Höhenmonteuren und Arbeitssicherheit."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "بهمن ۱۳۹۰ – فروردین ۱۳۹۱",
      location: "رشت (استان گیلان)، ایران",
      role: "کارشناس اجرایی — مسئول اجرای کانال‌های آبرسانی (۲ ماه)",
      org: "شرکت فنی مهندسی عمران آبادساز گیلان — پروژه مرکز تحقیقات برنج گیلان",
      bullets: [
        "اجرای کانال‌های آبرسانی به مزارع برنج در پروژه مرکز تحقیقات برنج گیلان شامل شیب‌بندی هیدرولیکی، قالب‌بندی و بتن‌ریزی.",
        "همکاری مستمر با تیم نقشه‌برداری و تهیه گزارش‌های فنی پیشرفت کارگاهی."
      ]
    },
    en: {
      period: "02.2012 – 04.2012",
      location: "Rasht (Guilan), Iran",
      role: "Execution Engineer — Irrigation Canal Construction (2 Months)",
      org: "Omran Abadsaz Guilan Technical Engineering Co. — Guilan Rice Research Center",
      bullets: [
        "Executed agricultural water supply irrigation canals at the Guilan Rice Research Center including hydraulic slope grading, formwork, and concrete lining.",
        "Collaborated with surveying teams and prepared daily technical progress reports."
      ]
    },
    de: {
      period: "02.2012 – 04.2012",
      location: "Rascht (Gilan), Iran",
      role: "Bauingenieur — Ausführung von Bewässerungskanälen (2 Monate)",
      org: "Omran Abadsaz Guilan Technical Engineering Co. — Reisforschungszentrum Gilan",
      bullets: [
        "Ausführung von Bewässerungskanälen am Reisforschungszentrum Gilan inkl. Gefälleprofilierung, Schalung und Ortbetonauskleidung.",
        "Enge Zusammenarbeit mit der Vermessung und Erstellung der täglichen Baustellenberichte."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "آذر ۱۳۸۹ – اردیبهشت ۱۳۹۰",
      location: "استان گیلان، ایران",
      role: "کارشناس اجرایی — مسئول اجرای سازه اسکلت فلزی و نازک‌کاری (۵ ماه)",
      org: "شرکت تهران الاستیک — پروژه احداث ساختمان ثبت و اسناد گیلان",
      bullets: [
        "مسئولیت مستقیم اجرای سازه اسکلت فلزی و عملیات نازک‌کاری در پروژه اداری احداث ساختمان ثبت و اسناد استان گیلان.",
        "کنترل انطباق اجرای اتصالات فولادی و مراحل نازک‌کاری با نقشه‌های اجرایی و برنامه زمان‌بندی."
      ]
    },
    en: {
      period: "12.2010 – 05.2011",
      location: "Guilan Province, Iran",
      role: "Execution Engineer — Steel Structure & Finishing Works (5 Months)",
      org: "Tehran Elastic Co. — Guilan Deeds & Properties Registration Building",
      bullets: [
        "Directly responsible for structural steel frame erection and architectural finishing works for the Guilan Deeds & Properties Registration office building.",
        "Verified structural steel connections and finishing trades against execution drawings and project schedules."
      ]
    },
    de: {
      period: "12.2010 – 05.2011",
      location: "Provinz Gilan, Iran",
      role: "Bauingenieur — Stahlskelettbau & Ausbauarbeiten (5 Monate)",
      org: "Tehran Elastic Co. — Neubau Grundbuch- und Registeramt Gilan",
      bullets: [
        "Verantwortliche Bauausführung des Stahlskeletttragwerks sowie der Ausbauarbeiten beim Neubau des Registeramts der Provinz Gilan.",
        "Qualitäts- und Plankontrolle der Stahlanschlüsse sowie Terminsteuerung der Ausbaugewerke."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "مرداد ۱۳۸۸ – شهریور ۱۳۸۹",
      location: "رشت (استان گیلان)، ایران",
      role: "کارشناس اجرایی و ناظر اجرای سازه و ابنیه (۱۳ ماه)",
      org: "شرکت ساخت و ساز شالوده گستر زرین — پروژه واحدهای مسکونی ۴ طبقه رشت",
      bullets: [
        "نظارت بر اجرای سازه، اسکلت و ابنیه در پروژه واحدهای مسکونی ۴ طبقه در رشت و همکاری فنی با دفتر طرح و نظارت شالوده گستر.",
        "کنترل کیفیت مصالح، آرماتوربندی، بتن‌ریزی و تطبیق عملیات ساختمانی با نقشه‌های سازه."
      ]
    },
    en: {
      period: "08.2009 – 09.2010",
      location: "Rasht (Guilan), Iran",
      role: "Execution & Site Supervision Engineer — Structural & Building Works (13 Months)",
      org: "Shaloudeh Gostar Zarrin Construction Co. — 4-Story Residential Project, Rasht",
      bullets: [
        "Supervised structural and building construction works on 4-story residential units in Rasht alongside technical collaboration with Shaloudeh Gostar Design & Supervision Office.",
        "Monitored material quality, reinforcement, concreting, and strict adherence to structural drawings."
      ]
    },
    de: {
      period: "08.2009 – 09.2010",
      location: "Rascht (Gilan), Iran",
      role: "Bauingenieur & Bauüberwachung — Rohbau und Hochbau (13 Monate)",
      org: "Shaloudeh Gostar Zarrin Construction Co. — 4-geschossiger Wohnungsbau Rascht",
      bullets: [
        "Bauüberwachung von Tragwerk und Hochbau bei viergeschossigen Wohngebäuden in Rascht sowie fachliche Mitarbeit im Planungs- und Überwachungsbüro Shaloudeh Gostar.",
        "Qualitätskontrolle von Baustoffen, Bewehrung, Betonage und Übereinstimmung mit den Ausführungsplänen."
      ]
    }
  },
  {
    country: "ir",
    fa: {
      period: "مرداد ۱۳۸۶ – آبان ۱۳۸۶",
      location: "رشت (استان گیلان)، ایران",
      role: "کارشناس اجرایی — کنترل و برداشت اطلاعات سد با ابزار دقیق (۴ ماه)",
      org: "اداره آب استان گیلان — پروژه نگهداری سد تاریک رشت",
      bullets: [
        "کنترل، پایش و برداشت داده‌های هیدرولوژیکی و سطح آب سد تاریک رشت با استفاده از ابزار دقیق مهندسی.",
        "ثبت و تحلیل گزارش‌های پایش و نگهداری زیرساخت سد در همکاری با تیم فنی اداره آب استان گیلان."
      ]
    },
    en: {
      period: "08.2007 – 11.2007",
      location: "Rasht (Guilan), Iran",
      role: "Junior Civil Engineer — Dam Instrumentation & Hydrological Monitoring (4 Months)",
      org: "Guilan Province Water Authority — Tarik Dam Maintenance Project, Rasht",
      bullets: [
        "Monitored and recorded dam water levels and structural telemetry data using precision geotechnical/hydrological instrumentation at Tarik Dam.",
        "Compiled technical monitoring logs supporting dam maintenance operations with the Guilan Province Water Authority."
      ]
    },
    de: {
      period: "08.2007 – 11.2007",
      location: "Rascht (Gilan), Iran",
      role: "Bauingenieur — Messtechnische Talsperrenüberwachung (4 Monate)",
      org: "Wasserbehörde der Provinz Gilan — Instandhaltungsprojekt Tarik-Staudamm",
      bullets: [
        "Kontrolle und Erfassung hydrologischer Wasser- und Bauwerksdaten am Tarik-Staudamm mittels Präzisionsmesstechnik.",
        "Dokumentation und Auswertung der Überwachungsdaten im Rahmen der Talsperren-Instandhaltung."
      ]
    }
  }
];

/* =========================================================================
   CIVIC ENGAGEMENT & ADDITIONAL BUSINESS ACTIVITIES (No sensitive contract IDs)
   ========================================================================= */
const sideActivitiesData = [
  {
    fa: {
      badge: "آلمان • فعالیت داوطلبانه و اجتماعی",
      period: "مهر ۱۴۰۳ تاکنون",
      title: "فعال داوطلب (Community Builder) — مشارکت اجتماعی در آلمان",
      org: "مؤسسه Start with a Friend e.V. • نوردراین-وستفالن (NRW)، آلمان",
      desc: "ایده‌پردازی، برنامه‌ریزی، سازمان‌دهی و اجرای رویدادهای فرهنگی و اجتماعی (حضوری و دیجیتال)، مدیریت دعوت و استقبال از شرکت‌کنندگان و پیگیری پس از رویداد جهت تقویت ادغام و همبستگی اجتماعی در NRW (دارای گواهی رسمی فعالیت داوطلبانه اسفند ۱۴۰۴)."
    },
    en: {
      badge: "Germany • Civic & Voluntary",
      period: "Since 10.2024",
      title: "Volunteer Community Builder — Civic Engagement in Germany",
      org: "Start with a Friend e.V. • North Rhine-Westphalia (NRW), Germany",
      desc: "Ideation, planning, organization, and hosting of in-person and digital cultural/community events, participant welcoming and inclusion, and post-event follow-up to foster integration and social cohesion in NRW (official Volunteer Certificate issued 02.2026)."
    },
    de: {
      badge: "Deutschland • Ehrenamt",
      period: "Seit 10.2024",
      title: "Ehrenamtlicher Community Builder",
      org: "Start with a Friend e.V. • Nordrhein-Westfalen (NRW), Deutschland",
      desc: "Ideenfindung, Konzeptionierung, Organisation und Durchführung analoger und digitaler Gemeinschaftsevents, Einladungsmanagement, Begrüßung und Nachbereitung zur Förderung von Integration und Zusammenhalt in NRW (offizielle Ehrenamtsbescheinigung vom 02.2026)."
    }
  },
  {
    fa: {
      badge: "ایران • بازاریابی دیجیتال و فروش مستقیم",
      period: "اردیبهشت ۱۳۹۹ تاکنون (مدت قرارداد تا آذر ۱۴۰۶)",
      title: "کارشناس فروش مستقل و مشاور خدمات دیجیتال و بازاریابی (iNoti)",
      org: "شرکت گسترش طراحان نقش الماس (آی نوتی — قرارداد همکاری غیرکارمندی)",
      desc: "همکاری مستقل و غیرکارمندی در طرح فروش مستقیم تک‌سطحی (شروع از ۲۲ اردیبهشت ۱۳۹۹ تا ۸ آذر ۱۴۰۶) جهت تبلیغات حرفه‌ای، مشاوره، بازاریابی و فروش خدمات دیجیتال و سامانه پیامکی به افراد حقیقی، حقوقی و کسب‌وکارها در کنار فعالیت اصلی مهندسی."
    },
    en: {
      badge: "Iran • Digital Marketing & Direct Sales",
      period: "Since 11.05.2020 (Term through 29.11.2027)",
      title: "Independent Sales Specialist & Digital Marketing Consultant (iNoti)",
      org: "Gostaresh Tarahan Naghsh Almas Co. (iNoti — Non-Employment Cooperation)",
      desc: "Independent, non-employment commission-based single-level direct sales cooperation (contract term 11.05.2020–29.11.2027) covering advertising, consulting, marketing, and sales of digital marketing and SMS platform services for businesses alongside core civil engineering work."
    },
    de: {
      badge: "Iran • Digitalmarketing & Direktvertrieb",
      period: "Seit 11.05.2020 (Laufzeit bis 29.11.2027)",
      title: "Unabhängiger Vertriebsspezialist & Berater für Digitalmarketing (iNoti)",
      org: "Gostaresh Tarahan Naghsh Almas Co. (iNoti — Freie Kooperation, kein Arbeitsverhältnis)",
      desc: "Unabhängige, provisionsbasierte Kooperation im einstufigen Direktvertrieb (Vertragslaufzeit 11.05.2020–29.11.2027) für Werbung, Beratung, Vermarktung und Vertrieb digitaler Geschäfts- und SMS-Dienste begleitend zur Haupttätigkeit im Bauingenieurwesen."
    }
  }
];

