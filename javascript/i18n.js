;(function () {
  const STORAGE_KEY = "portfolio-lang"
  const DEFAULT_LANG = "en"

  const translations = {
    en: {
      "meta.title":
        "Mohammed Saif Aldin | Senior Flutter Developer",
      "meta.description":
        "Mohammed Saif Aldin — Senior Flutter Developer with 4 years of experience building polished mobile products.",
      "meta.ogTitle":
        "Mohammed Saif Aldin | Senior Flutter Developer",
      "meta.ogDescription":
        "Senior Flutter Developer with 4 years of experience building polished mobile products.",
      "nav.openMenu": "Open menu",
      "nav.closeMenu": "Close menu",
      "nav.about": "About",
      "nav.work": "Work",
      "nav.resume": "Resume",
      "nav.hire": "Hire me",
      "nav.langLabel": "عربي",
      "nav.langSwitch": "Switch to Arabic",
      "hero.eyebrow": "Senior Flutter Developer",
      "hero.title":
        'Hi, I\'m <span class="text-color-main name">Saif</span>',
      "hero.lead":
        "I design and ship polished Flutter apps — from commute tools and marketplaces to payments and learning platforms.",
      "hero.ctaWork": "View work",
      "hero.ctaContact": "Contact",
      "hero.scrollAbout": "Scroll to about",
      "about.eyebrow": "About",
      "about.title": "A focused mobile engineer",
      "about.body":
        "I'm a Senior Flutter Developer with 4 years of experience in the industry. I've shipped 30+ Flutter apps for clients, from small mobile products to large-scale multi-app systems.",
      "about.photoAlt": "Portrait of Mohammed Saif Aldin",
      "about.statYears": "Years",
      "about.statProjects": "Projects",
      "about.statStack": "Core stack",
      "about.skillApis": "REST APIs",
      "about.skillState": "State Management",
      "about.skillRealtime": "Real-time",
      "about.skillPayments": "Payments",
      "about.skillMaps": "Maps",
      "about.skillEcommerce": "E-commerce",
      "about.resume": "View Resume",
      "projects.eyebrow": "Selected work",
      "projects.title": "Projects",
      "projects.lead":
        "Selected case studies from 30+ Flutter apps shipped for clients.",
      "projects.zahma.alt":
        "Zahma — smart commute planning app screenshot",
      "projects.zahma.info":
        "Smart commute planning app that optimizes routes based on arrival time, with real-time tracking and traffic disruption alerts.",
      "projects.zahma.tag1": "Shortest road",
      "projects.zahma.tag2": "Real-time",
      "projects.zahma.tag3": "Schedule a trip",
      "projects.zeenar.alt":
        "Zeenar — event planning platform screenshot",
      "projects.zeenar.info":
        "Event planning platform for booking venues, catering, and entertainment, with integrated chat and secure escrow-based payments.",
      "projects.zeenar.tag1": "Chat",
      "projects.zeenar.tag2": "E-payments",
      "projects.zeenar.tag3": "Book services",
      "projects.malmoom.alt":
        "Malmoom — pet supplies e-commerce app screenshot",
      "projects.malmoom.info":
        "Pet supplies e-commerce app with a smooth shopping experience, offering food, medications, and secure online payments.",
      "projects.malmoom.tag1": "E-commerce",
      "projects.malmoom.tag2": "E-payments",
      "projects.malmoom.tag3": "Stores on map",
      "projects.raseed.alt":
        "Raseed Fawri — mobile recharge management app screenshot",
      "projects.raseed.info":
        "Mobile recharge management app for shop owners, featuring transaction tracking, debt management, and transfer history.",
      "projects.raseed.tag1": "USSD",
      "projects.raseed.tag2": "Transactions",
      "projects.raseed.tag3": "Offline",
      "projects.mufakkir.alt":
        "Al-Mufakkir — e-learning platform screenshot",
      "projects.mufakkir.info":
        "E-learning platform for Syrian students with structured courses and automated tests to enhance learning and retention.",
      "projects.mufakkir.tag1": "Video lessons",
      "projects.mufakkir.tag2": "E-learning",
      "projects.mufakkir.tag3": "Assessments",
      "more.eyebrow": "Also shipped",
      "more.title": "More client work",
      "more.commerce": "Commerce",
      "more.health": "Health",
      "more.logistics": "Logistics & mobility",
      "more.learning": "Learning & community",
      "more.other": "Other client apps",
      "more.meta.buyerSeller": "buyer · seller",
      "more.meta.staffCustomer": "staff · customer",
      "more.meta.patientDoctor": "patient · doctor",
      "more.meta.doctorsPatient": "doctors · patient",
      "more.meta.userVendor": "user · vendor",
      "more.meta.customerOwner": "customer · owner",
      "more.meta.userDriver": "user · driver",
      "more.appStore": "App Store",
      "more.play": "Play",
      "more.ecommerce": "E-commerce",
      "contact.eyebrow": "Contact",
      "contact.title": "Let’s work together",
      "contact.lead": "Let’s talk",
      "contact.text":
        "Reach out for Flutter work, collaborations, or a quick chat. Use any channel below—I'll get back to you as soon as I can.",
      "contact.email": "Email",
      "contact.backTop": "Back to top",
    },
    ar: {
      "meta.title": "محمد سيف الدين | مطور فلاتر أول",
      "meta.description":
        "محمد سيف الدين — مطور فلاتر أول بخبرة أربع سنوات في بناء منتجات موبايل متقنة.",
      "meta.ogTitle": "محمد سيف الدين | مطور فلاتر أول",
      "meta.ogDescription":
        "مطور فلاتر أول بخبرة أربع سنوات في بناء منتجات موبايل متقنة.",
      "nav.openMenu": "فتح القائمة",
      "nav.closeMenu": "إغلاق القائمة",
      "nav.about": "نبذة",
      "nav.work": "الأعمال",
      "nav.resume": "السيرة",
      "nav.hire": "وظّفني",
      "nav.langLabel": "English",
      "nav.langSwitch": "التبديل إلى الإنجليزية",
      "hero.eyebrow": "مطور فلاتر أول",
      "hero.title":
        'مرحباً، أنا <span class="text-color-main name">سيف</span>',
      "hero.lead":
        "أصمم وأطلق تطبيقات فلاتر متقنة — من أدوات التنقل والأسواق إلى المدفوعات ومنصات التعلم.",
      "hero.ctaWork": "عرض الأعمال",
      "hero.ctaContact": "تواصل",
      "hero.scrollAbout": "الانتقال إلى النبذة",
      "about.eyebrow": "نبذة",
      "about.title": "مهندس تطبيقات موبايل متخصص",
      "about.body":
        "أنا مطور فلاتر أول بخبرة أربع سنوات في المجال. أطلقت أكثر من 30 تطبيق فلاتر للعملاء، من منتجات موبايل صغيرة إلى أنظمة متعددة التطبيقات واسعة النطاق.",
      "about.photoAlt": "صورة محمد سيف الدين",
      "about.statYears": "سنوات",
      "about.statProjects": "مشاريع",
      "about.statStack": "التقنية الأساسية",
      "about.skillApis": "واجهات REST",
      "about.skillState": "إدارة الحالة",
      "about.skillRealtime": "الوقت الفعلي",
      "about.skillPayments": "المدفوعات",
      "about.skillMaps": "الخرائط",
      "about.skillEcommerce": "التجارة الإلكترونية",
      "about.resume": "عرض السيرة",
      "projects.eyebrow": "أعمال مختارة",
      "projects.title": "المشاريع",
      "projects.lead":
        "دراسات حالة مختارة من أكثر من 30 تطبيق فلاتر أُطلقت للعملاء.",
      "projects.zahma.alt": "زحمة — لقطة من تطبيق تخطيط التنقل الذكي",
      "projects.zahma.info":
        "تطبيق ذكي لتخطيط التنقل يحسّن المسارات حسب وقت الوصول، مع تتبع لحظي وتنبيهات عن اضطرابات المرور.",
      "projects.zahma.tag1": "أقصر طريق",
      "projects.zahma.tag2": "الوقت الفعلي",
      "projects.zahma.tag3": "جدولة رحلة",
      "projects.zeenar.alt": "زينار — لقطة من منصة تنظيم الفعاليات",
      "projects.zeenar.info":
        "منصة لتنظيم الفعاليات لحجز القاعات والضيافة والترفيه، مع محادثة مدمجة ومدفوعات آمنة بنظام الضمان.",
      "projects.zeenar.tag1": "محادثة",
      "projects.zeenar.tag2": "مدفوعات إلكترونية",
      "projects.zeenar.tag3": "حجز الخدمات",
      "projects.malmoom.alt":
        "معلوم — لقطة من تطبيق التجارة الإلكترونية لمستلزمات الحيوانات",
      "projects.malmoom.info":
        "تطبيق تجارة إلكترونية لمستلزمات الحيوانات الأليفة بتجربة تسوق سلسة، يوفّر الطعام والأدوية والمدفوعات الآمنة عبر الإنترنت.",
      "projects.malmoom.tag1": "تجارة إلكترونية",
      "projects.malmoom.tag2": "مدفوعات إلكترونية",
      "projects.malmoom.tag3": "متاجر على الخريطة",
      "projects.raseed.alt":
        "رصيد فوري — لقطة من تطبيق إدارة شحن الرصيد",
      "projects.raseed.info":
        "تطبيق لإدارة شحن الرصيد لأصحاب المحلات، يتتبع المعاملات ويدير الديون ويعرض سجل التحويلات.",
      "projects.raseed.tag1": "USSD",
      "projects.raseed.tag2": "معاملات",
      "projects.raseed.tag3": "دون اتصال",
      "projects.mufakkir.alt": "المفكر — لقطة من منصة التعليم الإلكتروني",
      "projects.mufakkir.info":
        "منصة تعليم إلكتروني للطلاب السوريين بدورات منظمة واختبارات آلية لتعزيز التعلم والاستيعاب.",
      "projects.mufakkir.tag1": "دروس فيديو",
      "projects.mufakkir.tag2": "تعليم إلكتروني",
      "projects.mufakkir.tag3": "اختبارات",
      "more.eyebrow": "أعمال أخرى",
      "more.title": "مزيد من أعمال العملاء",
      "more.commerce": "التجارة",
      "more.health": "الصحة",
      "more.logistics": "الخدمات اللوجستية والتنقل",
      "more.learning": "التعلم والمجتمع",
      "more.other": "تطبيقات أخرى",
      "more.meta.buyerSeller": "مشتري · بائع",
      "more.meta.staffCustomer": "موظف · عميل",
      "more.meta.patientDoctor": "مريض · طبيب",
      "more.meta.doctorsPatient": "أطباء · مريض",
      "more.meta.userVendor": "مستخدم · تاجر",
      "more.meta.customerOwner": "عميل · مالك",
      "more.meta.userDriver": "مستخدم · سائق",
      "more.appStore": "آب ستور",
      "more.play": "بلاي",
      "more.ecommerce": "تجارة إلكترونية",
      "contact.eyebrow": "تواصل",
      "contact.title": "لنعمل معاً",
      "contact.lead": "لنتحدث",
      "contact.text":
        "تواصل معي لأعمال فلاتر أو تعاون أو حديث سريع. استخدم أي قناة أدناه وسأرد في أقرب وقت.",
      "contact.email": "البريد",
      "contact.backTop": "العودة للأعلى",
    },
  }

  const getLang = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === "ar" || saved === "en") return saved
    } catch (err) {
      // Ignore storage errors and fall back to English.
    }
    return DEFAULT_LANG
  }

  const t = (key, lang = getLang()) => {
    const dict = translations[lang] || translations[DEFAULT_LANG]
    return dict[key] ?? translations[DEFAULT_LANG][key] ?? key
  }

  const applyDocumentLang = (lang) => {
    const isArabic = lang === "ar"
    document.documentElement.lang = isArabic ? "ar" : "en"
    document.documentElement.dir = isArabic ? "rtl" : "ltr"
  }

  const applyTranslations = (lang) => {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n")
      const value = t(key, lang)
      const attr = el.getAttribute("data-i18n-attr")

      if (attr) {
        attr.split(",").forEach((name) => {
          el.setAttribute(name.trim(), value)
        })
        return
      }

      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value
        return
      }

      el.textContent = value
    })
  }

  const syncNavToggleLabel = (lang) => {
    const nav = document.getElementById("site-nav")
    const toggle = document.getElementById("nav-toggle")
    if (!toggle) return
    const open = Boolean(nav && nav.classList.contains("is-open"))
    toggle.setAttribute(
      "aria-label",
      t(open ? "nav.closeMenu" : "nav.openMenu", lang)
    )
  }

  const syncLangButton = (lang) => {
    const button = document.getElementById("lang-toggle")
    if (!button) return
    button.textContent = t("nav.langLabel", lang)
    button.setAttribute("aria-label", t("nav.langSwitch", lang))
  }

  const apply = (lang) => {
    applyDocumentLang(lang)
    applyTranslations(lang)
    syncNavToggleLabel(lang)
    syncLangButton(lang)
  }

  const closeNav = () => {
    const nav = document.getElementById("site-nav")
    const toggle = document.getElementById("nav-toggle")
    if (!nav || !toggle) return
    nav.classList.remove("is-open")
    toggle.setAttribute("aria-expanded", "false")
    toggle.setAttribute("aria-label", t("nav.openMenu"))
    const icon = toggle.querySelector("i")
    if (icon) icon.className = "fa-solid fa-bars"
  }

  const setLang = (lang) => {
    const next = lang === "ar" ? "ar" : "en"
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch (err) {
      // Ignore storage errors; language still applies for this visit.
    }
    apply(next)
    closeNav()
  }

  apply(getLang())

  const langToggle = document.getElementById("lang-toggle")
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLang(getLang() === "ar" ? "en" : "ar")
    })
  }

  window.PortfolioI18n = {
    getLang,
    setLang,
    apply,
    t,
  }
})()
