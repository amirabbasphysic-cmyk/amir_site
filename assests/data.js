/* ==========================================================================
   کافه نور — Kafé Noor
   Configuration, Bilingual Dictionary (FA RTL default / EN LTR) & Menu Data
   Edit telegramUsername below to point orders to your own Telegram account.
   ========================================================================== */

window.CAFE_CONFIG = {
  telegramUsername: "KafeNoorOrder",
  phone: "021-8890-4412",
  phoneDisplayFa: "۰۲۱-۸۸۹۰-۴۴۱۲",
  email: "hello@kafenoor.cafe",
  instagram: "@kafenoor.cafe",
  tableDefaultFa: "میز ۰۴",
  tableDefaultEn: "Table 04"
};

window.MENU_ITEMS = [
  {
    id: "cortado",
    featured: true,
    category: "espresso",
    image: "./assets/images/cortado.jpg",
    basePrice: 4.50,
    badge: { fa: "۱۸ گرم دبل ریسترتو", en: "18g Double Ristretto" },
    categoryLabel: { fa: "اسپرسو", en: "Espresso" },
    title: { fa: "کورتادو مخملی", en: "Velvet Cortado" },
    desc: {
      fa: "ترکیب متعادل دبل ریسترتو و شیر گرم لطیف با نت‌های فندق برشته، کاکائو تلخ و کارامل.",
      en: "Equal parts double ristretto and textured warm milk. Notes of toasted hazelnut, dark cocoa, and soft caramel."
    },
    specs: {
      roastLabel: { fa: "رست", en: "Roast" },
      roastVal: { fa: "مدیوم", en: "Medium" },
      originLabel: { fa: "خاستگاه", en: "Origin" },
      originVal: { fa: "اتیوپی", en: "Ethiopia" },
      prepLabel: { fa: "آماده‌سازی", en: "Prep" },
      prepVal: { fa: "۴ دقیقه", en: "4 min" }
    },
    sizes: [
      { label: { fa: "تک (۱۲۰ میلی‌لیتر)", en: "Single (120ml)" }, delta: 0 },
      { label: { fa: "دبل (۱۸۰ میلی‌لیتر)", en: "Double (180ml)" }, delta: 1.0 }
    ],
    milks: [
      { label: { fa: "شیر کامل", en: "Whole Milk" }, delta: 0 },
      { label: { fa: "شیر جو دوسر (+$۰.۶۰)", en: "Oat Milk (+$0.60)" }, delta: 0.6 },
      { label: { fa: "شیر بادام (+$۰.۶۰)", en: "Almond Milk (+$0.60)" }, delta: 0.6 }
    ],
    temps: [
      { fa: "ملایم (۶۰°)", en: "Warm (60°C)" },
      { fa: "داغ‌تر (۷۰°)", en: "Extra Hot (70°C)" }
    ],
    defaultMilkIdx: 1
  },
  {
    id: "saffron-latte",
    featured: true,
    category: "espresso",
    image: "./assets/images/saffron-latte.jpg",
    basePrice: 5.25,
    badge: { fa: "زعفران سرگل و گلاب", en: "Saffron & Damask Rose" },
    categoryLabel: { fa: "اسپرسو", en: "Espresso" },
    title: { fa: "لاته زعفران و گلاب", en: "Saffron Rose Latte" },
    desc: {
      fa: "اسپرسو تخصصی برشته‌کاری روشن همراه با عصاره زعفران خراسان، گلاب کاشان و میکروفوم ابریشمی.",
      en: "Single-origin espresso gently infused with Khorasan saffron, Kashan rosewater, and silky microfoam."
    },
    specs: {
      roastLabel: { fa: "رست", en: "Roast" },
      roastVal: { fa: "مدیوم-لایت", en: "Medium-Light" },
      originLabel: { fa: "خاستگاه", en: "Origin" },
      originVal: { fa: "کلمبیا", en: "Colombia" },
      prepLabel: { fa: "آماده‌سازی", en: "Prep" },
      prepVal: { fa: "۵ دقیقه", en: "5 min" }
    },
    sizes: [
      { label: { fa: "متوسط (۲۴۰ میلی‌لیتر)", en: "Regular (240ml)" }, delta: 0 },
      { label: { fa: "بزرگ (۳۳۰ میلی‌لیتر)", en: "Large (330ml)" }, delta: 1.0 }
    ],
    milks: [
      { label: { fa: "شیر کامل", en: "Whole Milk" }, delta: 0 },
      { label: { fa: "شیر جو دوسر (+$۰.۶۰)", en: "Oat Milk (+$0.60)" }, delta: 0.6 },
      { label: { fa: "شیر بادام (+$۰.۶۰)", en: "Almond Milk (+$0.60)" }, delta: 0.6 }
    ],
    temps: [
      { fa: "ملایم (۶۰°)", en: "Warm (60°C)" },
      { fa: "داغ‌تر (۷۰°)", en: "Extra Hot (70°C)" }
    ],
    defaultMilkIdx: 0
  },
  {
    id: "cardamom-coldbrew",
    featured: true,
    category: "cold",
    image: "./assets/images/cardamom-coldbrew.jpg",
    basePrice: 4.90,
    badge: { fa: "دم‌آوری سرد ۱۶ ساعته", en: "16h Slow Cold Brew" },
    categoryLabel: { fa: "قهوه سرد", en: "Cold Coffee" },
    title: { fa: "کلد برو هل سبز", en: "Cardamom Cold Brew" },
    desc: {
      fa: "قهوه سرددم شفاف با دانه‌های هل سبز کوبیده‌شده، اسیدیته لطیف و چرخشی ملایم از شیر جو دوسر.",
      en: "Crisp 16-hour cold brew steeped with crushed green cardamom pods over clear ice and a swirl of oat milk."
    },
    specs: {
      roastLabel: { fa: "رست", en: "Roast" },
      roastVal: { fa: "لایت", en: "Light" },
      originLabel: { fa: "خاستگاه", en: "Origin" },
      originVal: { fa: "کنیا", en: "Kenya" },
      prepLabel: { fa: "آماده‌سازی", en: "Prep" },
      prepVal: { fa: "۳ دقیقه", en: "3 min" }
    },
    sizes: [
      { label: { fa: "متوسط (۳۰۰ میلی‌لیتر)", en: "Regular (300ml)" }, delta: 0 },
      { label: { fa: "بزرگ (۴۲۰ میلی‌لیتر)", en: "Large (420ml)" }, delta: 0.9 }
    ],
    milks: [
      { label: { fa: "سیاه (بدون شیر)", en: "Black (No Milk)" }, delta: 0 },
      { label: { fa: "شیر جو دوسر (+$۰.۵۰)", en: "Oat Milk Swirl (+$0.50)" }, delta: 0.5 },
      { label: { fa: "شیر بادام (+$۰.۵۰)", en: "Almond Swirl (+$0.50)" }, delta: 0.5 }
    ],
    temps: [
      { fa: "یخ معمولی", en: "Regular Ice" },
      { fa: "یخ کمتر", en: "Light Ice" }
    ],
    defaultMilkIdx: 1
  },
  {
    id: "persian-tea",
    featured: false,
    category: "tea",
    image: "./assets/images/persian-tea.jpg",
    basePrice: 3.75,
    badge: { fa: "با نبات زعفرانی", en: "With Saffron Rock Candy" },
    categoryLabel: { fa: "چای و دمنوش", en: "Tea & Infusions" },
    title: { fa: "چای سیاه زعفران", en: "Persian Saffron Tea" },
    desc: {
      fa: "چای بهاره لاهیجان دم‌کشیده با زعفران اصیل و عطر ملایم هل، سرو‌شده در استکان کمرباریک با نبات.",
      en: "Spring-harvest Lahijan black tea steeped with saffron threads and cardamom, served with golden rock candy."
    },
    specs: {
      roastLabel: { fa: "نوع برگ", en: "Leaf" },
      roastVal: { fa: "بهاره", en: "First Flush" },
      originLabel: { fa: "خاستگاه", en: "Origin" },
      originVal: { fa: "لاهیجان", en: "Lahijan" },
      prepLabel: { fa: "آماده‌سازی", en: "Prep" },
      prepVal: { fa: "۶ دقیقه", en: "6 min" }
    },
    sizes: [
      { label: { fa: "یک استکان (۲۰۰ میلی‌لیتر)", en: "Single Glass (200ml)" }, delta: 0 },
      { label: { fa: "قوری دونفره (۵۰۰ میلی‌لیتر)", en: "Teapot for Two (500ml)" }, delta: 2.5 }
    ],
    milks: [
      { label: { fa: "ساده با نبات", en: "Classic + Nabāt" }, delta: 0 },
      { label: { fa: "عطر گل‌سرخ و هل (+$۰.۴۰)", en: "Rose & Cardamom (+$0.40)" }, delta: 0.4 }
    ],
    temps: [
      { fa: "تازه‌دم (۸۵°)", en: "Hot Brew (85°C)" },
      { fa: "ملایم (۷۰°)", en: "Warm (70°C)" }
    ],
    defaultMilkIdx: 0
  },
  {
    id: "pistachio-croissant",
    featured: false,
    category: "pastry",
    image: "./assets/images/pistachio-croissant.jpg",
    basePrice: 5.50,
    badge: { fa: "پخت تازه روزانه", en: "Baked Fresh Daily" },
    categoryLabel: { fa: "شیرینی و دسر", en: "Bakery & Pastry" },
    title: { fa: "کروسان پسته برشته", en: "Pistachio Croissant" },
    desc: {
      fa: "کروسان کره‌ای دولایه با کرم پسته رفسنجان و پوشش پسته خردشده بوداده؛ ترد از بیرون و لطیف در مرکز.",
      en: "Twice-baked butter croissant filled with roasted Rafsanjan pistachio frangipane and crushed green pistachios."
    },
    specs: {
      roastLabel: { fa: "بافت", en: "Texture" },
      roastVal: { fa: "ترد و لایه‌ای", en: "Flaky" },
      originLabel: { fa: "مغز", en: "Nut Origin" },
      originVal: { fa: "رفسنجان", en: "Rafsanjan" },
      prepLabel: { fa: "سرو", en: "Serve" },
      prepVal: { fa: "۲ دقیقه", en: "2 min" }
    },
    sizes: [
      { label: { fa: "یک عدد کامل", en: "Single Pastry" }, delta: 0 },
      { label: { fa: "جعبه دوتایی", en: "Box of Two" }, delta: 4.5 }
    ],
    milks: [
      { label: { fa: "کرم پسته کلاسیک", en: "Classic Pistachio" }, delta: 0 },
      { label: { fa: "با عسل کنار سرو (+$۰.۵۰)", en: "Side Wild Honey (+$0.50)" }, delta: 0.5 }
    ],
    temps: [
      { fa: "گرم و تازه", en: "Lightly Warmed" },
      { fa: "دمای محیط", en: "Room Temp" }
    ],
    defaultMilkIdx: 0
  },
  {
    id: "date-tart",
    featured: false,
    category: "pastry",
    image: "./assets/images/date-tart.jpg",
    basePrice: 5.75,
    badge: { fa: "کاکائو ۷۰٪ و خرما", en: "70% Cocoa & Date" },
    categoryLabel: { fa: "شیرینی و دسر", en: "Bakery & Pastry" },
    title: { fa: "تارت خرما و شکلات تلخ", en: "Dark Cocoa Date Tart" },
    desc: {
      fa: "پایه کره‌ای کاکائویی با کارامل طبیعی خرمای مجول، گاناش شکلات تلخ ۷۰ درصد و فندق برشته‌شده.",
      en: "Rich cocoa crust layered with Medjool date caramel, glossy 70% dark chocolate ganache, and toasted hazelnuts."
    },
    specs: {
      roastLabel: { fa: "شکلات", en: "Cocoa" },
      roastVal: { fa: "۷۰٪ تلخ", en: "70% Dark" },
      originLabel: { fa: "شیرینی", en: "Sweetness" },
      originVal: { fa: "متعادل", en: "Balanced" },
      prepLabel: { fa: "سرو", en: "Serve" },
      prepVal: { fa: "۲ دقیقه", en: "2 min" }
    },
    sizes: [
      { label: { fa: "یک برش", en: "Single Slice" }, delta: 0 },
      { label: { fa: "دو برش", en: "Duo Pack" }, delta: 4.9 }
    ],
    milks: [
      { label: { fa: "سرو ساده", en: "Classic" }, delta: 0 },
      { label: { fa: "همراه خامه وانیلی (+$۰.۷۰)", en: "Vanilla Cream (+$0.70)" }, delta: 0.7 }
    ],
    temps: [
      { fa: "سرد و لطیف", en: "Chilled" },
      { fa: "دمای محیط", en: "Room Temp" }
    ],
    defaultMilkIdx: 0
  }
];

window.UI_TEXT = {
  fa: {
    brand: "کافه نور",
    table: "میز ۰۴",
    navHome: "خانه",
    navProducts: "منو و محصولات",
    navAbout: "درباره ما",
    navContact: "تماس و سفارش",
    openCartAria: "باز کردن سبد سفارش",
    openMenuAria: "باز کردن منو",

    // Home Hero
    heroEyebrow: "برشته‌کاری تخصصی و شیرینی‌پزی روزانه",
    heroTitle: "آرامش یک فنجان قهوهٔ دست‌ساز در کافه نور",
    heroLead: "دانه‌های تک‌خاستگاه اتیوپی و کلمبیا، عصاره‌گیری دقیق با آب تصفیه‌شده و ترکیبی ظریف از عطر زعفران، هل و چوب گرم.",
    heroCtaPrimary: "مشاهده منوی کامل",
    heroCtaSecondary: "سفارش سریع کورتادو",
    heroMeta1: "برشته‌کاری هفتگی تازه",
    heroMeta2: "سرو در میز ۰۴ و ارسال پیک",
    heroMeta3: "سفارش آسان در تلگرام",

    // Product Detail Labels (exact Stitch)
    pdpEyebrow: "انتخاب ویژه باریستا",
    pdpHeading: "جزئیات و سفارشی‌سازی کورتادو مخملی",
    sizeLabel: "اندازه",
    milkLabel: "نوع شیر / افزودنی",
    tempLabel: "دما",
    noteLabel: "توضیح برای باریستا",
    notePlaceholder: "فوم کمتر، دارچین اضافه...",
    addToOrder: "افزودن به سفارش",
    addedToast: "به سفارش میز شما اضافه شد",
    orderTelegramDirect: "سفارش مستقیم در تلگرام",
    viewDetails: "جزئیات",

    // Home Highlights
    highlightsEyebrow: "منتخب امروز",
    highlightsTitle: "محبوب‌ترین‌های کافه نور",
    highlightsMore: "همه محصولات منو",
    storyTeaserEyebrow: "داستان ما",
    storyTeaserTitle: "از مزرعه تا فنجان گرم روی میز شما",
    storyTeaserLead: "هر دانه قهوه در کافه نور با دقت انتخاب و به صورت هفتگی در مقیاس کوچک برشته می‌شود تا عطر اصیل کارامل، فندق و شکلات تلخ در هر جرعه حفظ شود.",
    storyTeaserCta: "آشنایی با کافه نور",

    // Products Page
    productsEyebrow: "منوی کامل کافه نور",
    productsTitle: "نوشیدنی‌ها و شیرینی‌های دست‌ساز",
    productsLead: "روی هر محصول کلیک کنید تا اندازه، نوع شیر، دما و یادداشت باریستا را به دلخواه تنظیم کنید و مستقیماً در تلگرام سفارش دهید.",
    catAll: "همه",
    catEspresso: "اسپرسو",
    catCold: "قهوه سرد",
    catTea: "چای و دمنوش",
    catPastry: "شیرینی و دسر",
    searchPlaceholder: "جستجو در منو...",
    sortFeatured: "پیشنهادی",
    sortPriceAsc: "ارزان‌ترین",
    sortPriceDesc: "گران‌ترین",
    noResults: "محصولی با این مشخصات پیدا نشد.",
    resetFilters: "پاک کردن فیلترها",

    // About Page
    aboutEyebrow: "درباره کافه نور",
    aboutTitle: "طراحی‌شده برای مکث‌های آرام و گفت‌وگوهای گرم",
    aboutLead: "کافه نور در قلب شهر با الهام از معماری گرم چوب، سنگ‌های روشن تراورتن و مهمان‌نوازی ایرانی شکل گرفته است؛ جایی که قهوه تخصصی با عطر زعفران و گل‌سرخ پیوند می‌خورد.",
    pillar1Title: "برشته‌کاری هفتگی",
    pillar1Text: "تمام دانه‌ها در دسته‌های کوچک برشته می‌شوند و حداکثر ظرف ۱۴ روز پس از رست برای عصاره‌گیری استفاده می‌شوند.",
    pillar2Title: "آب و عصاره‌گیری دقیق",
    pillar2Text: "با کنترل دمای ۹۳ درجه و نسبت استاندارد، تعادل بین شیرینی طبیعی و اسیدیته لطیف هر فنجان حفظ می‌شود.",
    pillar3Title: "شیرینی‌پزی صبحگاهی",
    pillar3Text: "کروسان پسته رفسنجان و تارت شکلات تلخ و خرما هر روز صبح پیش از بازگشایی کافه پخته می‌شوند.",
    processEyebrow: "مسیر هر فنجان",
    processTitle: "چگونه قهوه شما آماده می‌شود؟",
    step1Title: "انتخاب دانه",
    step1Text: "همکاری مستقیم با کشت‌های مرتفع اتیوپی، کلمبیا و کنیا.",
    step2Title: "رست آرام",
    step2Text: "پروفایل برشته‌کاری اختصاصی برای حفظ نت‌های فندق و کاکائو.",
    step3Title: "عصاره‌گیری",
    step3Text: "وزن‌کشی دقیق ۱۸ گرم دبل ریسترتو با فوم مخملی ۶۰ درجه.",
    step4Title: "سرو گرم",
    step4Text: "تقدیم در لیوان شیشه‌ای فلوت روی زیرلیوانی بلوط در میز شما.",
    galleryEyebrow: "نگاهی به منو",
    galleryTitle: "فضا، بافت و رنگ‌های کافه نور",

    // Contact Page
    contactEyebrow: "تماس و سفارش مستقیم",
    contactTitle: "هر زمان که بخواهید کنار شما هستیم",
    contactLead: "سفارش داخل کافه، بیرون‌بر یا ارسال پیک را مستقیماً از طریق تلگرام ثبت کنید تا بلافاصله به باریستا برسد.",
    formHeading: "ارسال سفارش یا پیام در تلگرام",
    formName: "نام و نام خانوادگی",
    formNamePh: "مثلاً: سارا محمدی",
    formPhone: "شماره تماس",
    formPhonePh: "۰۹۱۲...",
    formType: "نوع سفارش",
    formTypeDine: "داخل کافه (میز)",
    formTypePickup: "تحویل حضوری",
    formTypeDelivery: "ارسال با پیک",
    formTableOrAddr: "شماره میز یا آدرس ارسال",
    formTableOrAddrPh: "مثلاً: میز ۰۴ یا خیابان فرشته...",
    formMessage: "پیام یا یادداشت سفارش",
    formMessagePh: "توضیحات تکمیلی، زمان تحویل یا سفارش ویژه...",
    formIncludeCart: "اقلام سبد سفارش من نیز به پیام تلگرام اضافه شود",
    formSendTg: "ارسال سفارش در تلگرام",
    formCopy: "کپی متن سفارش",
    infoAddressLabel: "نشانی",
    infoAddressVal: "تهران، خیابان فرشته، پلاک ۲۸، طبقه همکف",
    infoHoursLabel: "ساعات کاری",
    infoHoursVal: "همه‌روزه از ۸:۰۰ صبح تا ۲۳:۰۰ شب",
    infoPhoneLabel: "تلفن تماس",
    infoTgLabel: "سفارش در تلگرام",
    mapTitle: "کافه نور — فرشته",
    mapSub: "پارکینگ اختصاصی در کوچه کناری",
    faqEyebrow: "سوالات متداول",
    faqTitle: "پاسخ سریع پیش از سفارش",
    faq1Q: "سفارش از طریق تلگرام چگونه تایید می‌شود؟",
    faq1A: "پس از زدن دکمه سفارش در تلگرام، پیام کامل اقلام همراه با اندازه، نوع شیر و توضیح باریستا به صورت خودکار آماده می‌شود. تیم ما در کمتر از ۲ دقیقه سفارش شما را تایید می‌کند.",
    faq2Q: "آیا شیرهای گیاهی بدون قند موجود است؟",
    faq2A: "بله، شیر جو دوسر و شیر بادام باریستا بدون شکر افزوده روی تمام نوشیدنی‌های گرم و سرد قابل انتخاب است.",
    faq3Q: "زمان آماده‌سازی سفارش بیرون‌بر چقدر است؟",
    faq3A: "سفارش‌های اسپرسو و کلد برو معمولاً طی ۴ تا ۷ دقیقه آماده می‌شوند و شیرینی‌ها به صورت گرم بسته‌بندی می‌گردند.",

    // Cart Drawer
    cartTitle: "سبد سفارش شما",
    cartEmptyTitle: "سبد سفارش خالی است",
    cartEmptyText: "برای شروع، یک نوشیدنی یا شیرینی از منوی کافه نور اضافه کنید.",
    cartBrowseMenu: "مشاهده منو",
    cartSubtotal: "جمع اقلام",
    cartService: "آماده‌سازی میز",
    cartServiceFree: "رایگان",
    cartTotal: "مبلغ کل",
    cartCustomerName: "نام شما (اختیاری)",
    cartTableLabel: "شماره میز یا آدرس",
    cartOrderTg: "ثبت و ارسال در تلگرام",
    cartCopyBtn: "کپی متن سفارش",
    cartClearBtn: "خالی کردن سبد",
    copiedToast: "متن سفارش کپی شد",
    tgOpenedToast: "پیام سفارش برای تلگرام آماده شد",
    formValidationError: "لطفاً نام یا متن سفارش را وارد کنید.",

    // Footer
    footerDesc: "کافه تخصصی با محوریت قهوه تازه‌برشت، نوشیدنی‌های زعفرانی و شیرینی‌پزی روزانه.",
    footerPages: "دسترسی سریع",
    footerContact: "اطلاعات تماس",
    footerHours: "ساعات سرو",
    footerCopyright: "© ۲۰۲۵ کافه نور — تمامی حقوق محفوظ است."
  },
  en: {
    brand: "Kafé Noor",
    table: "Table 04",
    navHome: "Home",
    navProducts: "Menu",
    navAbout: "About",
    navContact: "Contact",
    openCartAria: "Open order bag",
    openMenuAria: "Toggle navigation",

    heroEyebrow: "Specialty Roasting & Daily Bakery",
    heroTitle: "Quiet craft in every cup at Kafé Noor",
    heroLead: "Single-origin Ethiopian and Colombian beans, balanced extraction, and delicate hints of Persian saffron, cardamom, and warm oak.",
    heroCtaPrimary: "Explore Full Menu",
    heroCtaSecondary: "Customize Cortado",
    heroMeta1: "Fresh Weekly Roast",
    heroMeta2: "Table 04 Service & Delivery",
    heroMeta3: "Direct Telegram Ordering",

    pdpEyebrow: "Barista Signature",
    pdpHeading: "Customize Velvet Cortado",
    sizeLabel: "Size",
    milkLabel: "Milk / Pairing",
    tempLabel: "Temperature",
    noteLabel: "Note for Barista",
    notePlaceholder: "Less foam, extra cinnamon...",
    addToOrder: "Add to Order",
    addedToast: "Added to your table order",
    orderTelegramDirect: "Order via Telegram",
    viewDetails: "Details",

    highlightsEyebrow: "House Favorites",
    highlightsTitle: "Signature Pours Today",
    highlightsMore: "View Full Menu",
    storyTeaserEyebrow: "Our Story",
    storyTeaserTitle: "From high-altitude farms to your warm table",
    storyTeaserLead: "Every batch is small-roasted weekly so notes of toasted hazelnut, dark cocoa, and soft caramel shine cleanly in every glass.",
    storyTeaserCta: "Read Our Story",

    productsEyebrow: "Full Menu",
    productsTitle: "Handcrafted Drinks & Bakery",
    productsLead: "Select any item to customize size, milk, temperature, and barista notes — then send your order straight via Telegram.",
    catAll: "All",
    catEspresso: "Espresso",
    catCold: "Cold Coffee",
    catTea: "Tea & Infusions",
    catPastry: "Bakery & Pastry",
    searchPlaceholder: "Search menu...",
    sortFeatured: "Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    noResults: "No items matched your search.",
    resetFilters: "Reset Filters",

    aboutEyebrow: "About Kafé Noor",
    aboutTitle: "Designed for unhurried mornings and warm conversation",
    aboutLead: "Built around natural travertine, dark oak, and calm Persian hospitality, Kafé Noor brings specialty espresso together with saffron and damask rose.",
    pillar1Title: "Weekly Small Roasts",
    pillar1Text: "Every bean is roasted in small batches and poured within 14 days for vibrant aroma and natural sweetness.",
    pillar2Title: "Precision Brewing",
    pillar2Text: "Filtered water, balanced ratios, and steady 93°C extraction bring consistency to every single cup.",
    pillar3Title: "Morning Viennoiserie",
    pillar3Text: "Twice-baked pistachio croissants and dark cocoa date tarts leave our oven fresh each morning.",
    processEyebrow: "From Bean to Glass",
    processTitle: "How your cup comes together",
    step1Title: "Sourcing",
    step1Text: "Traceable harvests from Ethiopia, Colombia, and Kenya.",
    step2Title: "Slow Roasting",
    step2Text: "Tailored profiles highlighting hazelnut and cocoa sweetness.",
    step3Title: "Extraction",
    step3Text: "Precise 18g double ristretto paired with silky 60°C microfoam.",
    step4Title: "Warm Service",
    step4Text: "Served in fluted glass on an oak coaster right at your table.",
    galleryEyebrow: "Menu Visuals",
    galleryTitle: "Textures and light at Kafé Noor",

    contactEyebrow: "Contact & Direct Order",
    contactTitle: "Always ready for your next cup",
    contactLead: "Send dine-in, pickup, or delivery orders directly through Telegram to reach our baristas immediately.",
    formHeading: "Send Order or Message via Telegram",
    formName: "Full Name",
    formNamePh: "e.g., Sara Mohammadi",
    formPhone: "Phone Number",
    formPhonePh: "+98 912...",
    formType: "Order Type",
    formTypeDine: "Dine-in (Table)",
    formTypePickup: "Pickup",
    formTypeDelivery: "Courier Delivery",
    formTableOrAddr: "Table Number or Delivery Address",
    formTableOrAddrPh: "e.g., Table 04 or Fereshteh St...",
    formMessage: "Order Note or Message",
    formMessagePh: "Special requests, preferred time...",
    formIncludeCart: "Include my current order bag items in the Telegram message",
    formSendTg: "Send via Telegram",
    formCopy: "Copy Order Text",
    infoAddressLabel: "Address",
    infoAddressVal: "No. 28, Fereshteh St., Tehran",
    infoHoursLabel: "Opening Hours",
    infoHoursVal: "Daily, 8:00 AM – 11:00 PM",
    infoPhoneLabel: "Phone",
    infoTgLabel: "Telegram Order",
    mapTitle: "Kafé Noor — Fereshteh",
    mapSub: "Private guest parking on the side lane",
    faqEyebrow: "FAQ",
    faqTitle: "Quick answers before you order",
    faq1Q: "How is a Telegram order confirmed?",
    faq1A: "Clicking Send via Telegram opens a pre-formatted summary with your selected sizes, milk, temperature, and barista notes. Our team confirms within 2 minutes.",
    faq2Q: "Are unsweetened plant milks available?",
    faq2A: "Yes, barista-grade unsweetened oat milk and almond milk can be selected for any hot or iced drink.",
    faq3Q: "How long does pickup preparation take?",
    faq3A: "Espresso and cold brew orders are usually ready in 4 to 7 minutes, with pastries served warm.",

    cartTitle: "Your Order Bag",
    cartEmptyTitle: "Your order bag is empty",
    cartEmptyText: "Add any drink or pastry from the Kafé Noor menu to get started.",
    cartBrowseMenu: "Browse Menu",
    cartSubtotal: "Subtotal",
    cartService: "Table Service",
    cartServiceFree: "Included",
    cartTotal: "Total",
    cartCustomerName: "Your Name (optional)",
    cartTableLabel: "Table or Address",
    cartOrderTg: "Send Order on Telegram",
    cartCopyBtn: "Copy Order Text",
    cartClearBtn: "Clear Bag",
    copiedToast: "Order summary copied",
    tgOpenedToast: "Order summary ready in Telegram",
    formValidationError: "Please enter your name or a message.",

    footerDesc: "Specialty café dedicated to freshly roasted espresso, saffron infusions, and daily pastry craft.",
    footerPages: "Pages",
    footerContact: "Contact",
    footerHours: "Hours",
    footerCopyright: "© 2025 Kafé Noor — All rights reserved."
  }
};
