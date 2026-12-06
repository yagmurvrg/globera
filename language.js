/* =========================================================
   GLOBERA DİL SİSTEMİ
   TR / EN / RU / FR / AR

   - Dil tüm sayfalarda kalıcı
   - localStorage kullanır
   - data-lang destekler
   - Eski Türkçe sayfaları otomatik çevirir
   - Arapça RTL
   - Currency.js ile uyumlu
   - HEADER / LOGO SABİT
   - DİL SEÇİCİ TEKLİF AL BUTONUNA BİNMEZ
========================================================= */

(function () {

    "use strict";

    const STORAGE_KEY = "globeraLanguage";

    const LANGUAGES = {

        tr: {
            name: "Türkçe",
            short: "TR",
            flag: "🇹🇷",
            dir: "ltr",
            currency: "TRY"
        },

        en: {
            name: "English",
            short: "EN",
            flag: "🇬🇧",
            dir: "ltr",
            currency: "USD"
        },

        ru: {
            name: "Русский",
            short: "RU",
            flag: "🇷🇺",
            dir: "ltr",
            currency: "RUB"
        },

        fr: {
            name: "Français",
            short: "FR",
            flag: "🇫🇷",
            dir: "ltr",
            currency: "EUR"
        },

        ar: {
            name: "العربية",
            short: "AR",
            flag: "🇸🇦",
            dir: "rtl",
            currency: "AED"
        }

    };


    /* =====================================================
       ÇEVİRİLER
    ===================================================== */

    const TRANSLATIONS = {

        "Anasayfa": {
            en: "Home",
            ru: "Главная",
            fr: "Accueil",
            ar: "الرئيسية"
        },

        "Hakkımızda": {
            en: "About Us",
            ru: "О нас",
            fr: "À propos",
            ar: "من نحن"
        },

        "Hizmetler": {
            en: "Services",
            ru: "Услуги",
            fr: "Services",
            ar: "الخدمات"
        },

        "Referanslar": {
            en: "References",
            ru: "Референсы",
            fr: "Références",
            ar: "مراجعنا"
        },

        "Kurucu": {
            en: "Founder",
            ru: "Основатель",
            fr: "Fondateur",
            ar: "المؤسس"
        },

        "Portföy": {
            en: "Portfolio",
            ru: "Портфолио",
            fr: "Portfolio",
            ar: "محفظتنا"
        },

        "Yorumlar": {
            en: "Reviews",
            ru: "Отзывы",
            fr: "Avis",
            ar: "التقييمات"
        },

        "SSS": {
            en: "FAQ",
            ru: "Частые вопросы",
            fr: "FAQ",
            ar: "الأسئلة الشائعة"
        },

        "İletişim": {
            en: "Contact",
            ru: "Контакты",
            fr: "Contact",
            ar: "اتصل بنا"
        },

        "Teklif Al": {
            en: "Get a Quote",
            ru: "Получить предложение",
            fr: "Demander un devis",
            ar: "احصل على عرض"
        },

        "Sepet": {
            en: "Cart",
            ru: "Корзина",
            fr: "Panier",
            ar: "السلة"
        },

        "Sepete Ekle": {
            en: "Add to Cart",
            ru: "Добавить в корзину",
            fr: "Ajouter au panier",
            ar: "أضف إلى السلة"
        },

        "Sepete Ekle +": {
            en: "Add to Cart +",
            ru: "Добавить +",
            fr: "Ajouter +",
            ar: "أضف +"
        },

        "Sepette ✓": {
            en: "In Cart ✓",
            ru: "В корзине ✓",
            fr: "Dans le panier ✓",
            ar: "في السلة ✓"
        },

        "Randevu Oluştur": {
            en: "Book an Appointment",
            ru: "Записаться на встречу",
            fr: "Prendre rendez-vous",
            ar: "حجز موعد"
        },

        "İletişime Geç": {
            en: "Contact Us",
            ru: "Связаться с нами",
            fr: "Nous contacter",
            ar: "تواصل معنا"
        },


        /* HAKKIMIZDA */

        "GLOBERA / HAKKIMIZDA": {
            en: "GLOBERA / ABOUT US",
            ru: "GLOBERA / О НАС",
            fr: "GLOBERA / À PROPOS",
            ar: "GLOBERA / من نحن"
        },

        "Yerelden küresele. Daha güçlü bir gelecek için.": {
            en: "From local to global. For a stronger future.",
            ru: "От локального к глобальному. Ради более сильного будущего.",
            fr: "Du local au mondial. Pour un avenir plus fort.",
            ar: "من المحلي إلى العالمي. من أجل مستقبل أقوى."
        },

        "Biz Kimiz?": {
            en: "Who We Are",
            ru: "Кто мы",
            fr: "Qui sommes-nous ?",
            ar: "من نحن؟"
        },

        "Global büyüme rastlantı değildir.": {
            en: "Global growth is not a coincidence.",
            ru: "Глобальный рост не случаен.",
            fr: "La croissance mondiale n'est pas le fruit du hasard.",
            ar: "النمو العالمي ليس صدفة."
        },

        "Yaklaşımımız": {
            en: "Our Approach",
            ru: "Наш подход",
            fr: "Notre approche",
            ar: "نهجنا"
        },

        "Sadece danışmanlık değil, yol arkadaşlığı.": {
            en: "More than consulting, a journey together.",
            ru: "Не просто консалтинг, а путь вместе.",
            fr: "Plus qu'un conseil, un véritable accompagnement.",
            ar: "ليست مجرد استشارات، بل شراكة في الطريق."
        },

        "Veriye Dayalı Kararlar": {
            en: "Data-Driven Decisions",
            ru: "Решения на основе данных",
            fr: "Décisions fondées sur les données",
            ar: "قرارات مبنية على البيانات"
        },

        "İşletmeye Özel Plan": {
            en: "Tailored Business Plan",
            ru: "Индивидуальный план",
            fr: "Plan personnalisé",
            ar: "خطة مخصصة للأعمال"
        },

        "Ölçülebilir Büyüme": {
            en: "Measurable Growth",
            ru: "Измеримый рост",
            fr: "Croissance mesurable",
            ar: "نمو قابل للقياس"
        },

        "Misyonumuz": {
            en: "Our Mission",
            ru: "Наша миссия",
            fr: "Notre mission",
            ar: "مهمتنا"
        },

        "Vizyonumuz": {
            en: "Our Vision",
            ru: "Наше видение",
            fr: "Notre vision",
            ar: "رؤيتنا"
        },

        "Değerlerimiz": {
            en: "Our Values",
            ru: "Наши ценности",
            fr: "Nos valeurs",
            ar: "قيمنا"
        },

        "Güven": {
            en: "Trust",
            ru: "Доверие",
            fr: "Confiance",
            ar: "الثقة"
        },

        "Şeffaflık": {
            en: "Transparency",
            ru: "Прозрачность",
            fr: "Transparence",
            ar: "الشفافية"
        },

        "Analiz": {
            en: "Analysis",
            ru: "Анализ",
            fr: "Analyse",
            ar: "التحليل"
        },

        "Sonuç": {
            en: "Results",
            ru: "Результат",
            fr: "Résultats",
            ar: "النتائج"
        },

        "Global yolculuğunuzu birlikte planlayalım.": {
            en: "Let's plan your global journey together.",
            ru: "Давайте вместе спланируем ваш глобальный путь.",
            fr: "Planifions ensemble votre parcours international.",
            ar: "لنخطط معًا لرحلتك العالمية."
        },

        "Bizimle İletişime Geç →": {
            en: "Contact Us →",
            ru: "Свяжитесь с нами →",
            fr: "Contactez-nous →",
            ar: "تواصل معنا ←"
        },


        /* PORTFÖY */

        "GLOBERA / PORTFÖY": {
            en: "GLOBERA / PORTFOLIO",
            ru: "GLOBERA / ПОРТФОЛИО",
            fr: "GLOBERA / PORTFOLIO",
            ar: "GLOBERA / محفظتنا"
        },

        "Fikirden global pazara.": {
            en: "From idea to global market.",
            ru: "От идеи до мирового рынка.",
            fr: "De l'idée au marché mondial.",
            ar: "من الفكرة إلى السوق العالمي."
        },

        "Portföyümüz": {
            en: "Our Portfolio",
            ru: "Наше портфолио",
            fr: "Notre portfolio",
            ar: "محفظتنا"
        },

        "Global büyüme için doğru yapı.": {
            en: "The right structure for global growth.",
            ru: "Правильная структура для глобального роста.",
            fr: "La bonne structure pour une croissance mondiale.",
            ar: "الهيكل الصحيح للنمو العالمي."
        },

        "Uzmanlık Alanlarımız": {
            en: "Our Areas of Expertise",
            ru: "Наши направления экспертизы",
            fr: "Nos domaines d'expertise",
            ar: "مجالات خبرتنا"
        },

        "Çalışma Modelimiz": {
            en: "Our Working Model",
            ru: "Наша модель работы",
            fr: "Notre modèle de travail",
            ar: "نموذج عملنا"
        },

        "Stratejiden sonuca.": {
            en: "From strategy to results.",
            ru: "От стратегии к результату.",
            fr: "De la stratégie aux résultats.",
            ar: "من الاستراتيجية إلى النتائج."
        },

        "GLOBERA FARKI": {
            en: "THE GLOBERA DIFFERENCE",
            ru: "ОТЛИЧИЕ GLOBERA",
            fr: "LA DIFFÉRENCE GLOBERA",
            ar: "ما يميز GLOBERA"
        },

        "Yerel gücü global değere dönüştürüyoruz.": {
            en: "We turn local strength into global value.",
            ru: "Мы превращаем местную силу в глобальную ценность.",
            fr: "Nous transformons la force locale en valeur mondiale.",
            ar: "نحوّل القوة المحلية إلى قيمة عالمية."
        },

        "İşletmenizin global potansiyelini birlikte keşfedelim.": {
            en: "Let's discover your business's global potential together.",
            ru: "Давайте вместе раскроем глобальный потенциал вашего бизнеса.",
            fr: "Découvrons ensemble le potentiel international de votre entreprise.",
            ar: "لنكتشف معًا الإمكانات العالمية لأعمالك."
        },


        /* REFERANSLAR */

        "GLOBERA / REFERANSLAR": {
            en: "GLOBERA / REFERENCES",
            ru: "GLOBERA / РЕФЕРЕНСЫ",
            fr: "GLOBERA / RÉFÉRENCES",
            ar: "GLOBERA / مراجعنا"
        },

        "Referanslarımız": {
            en: "Our References",
            ru: "Наши референсы",
            fr: "Nos références",
            ar: "مراجعنا"
        },

        "Güven, güçlü iş birlikleriyle büyür.": {
            en: "Trust grows through strong partnerships.",
            ru: "Доверие растёт благодаря сильным партнёрствам.",
            fr: "La confiance grandit grâce à des partenariats solides.",
            ar: "تنمو الثقة من خلال الشراكات القوية."
        },


        /* GENEL */

        "GLOBERA İLE BÜYÜYÜN": {
            en: "GROW WITH GLOBERA",
            ru: "РАСТИТЕ С GLOBERA",
            fr: "GRANDISSEZ AVEC GLOBERA",
            ar: "انمُ مع GLOBERA"
        },

        "İşletmenizi birlikte global pazarlara taşıyalım.": {
            en: "Let's take your business to global markets together.",
            ru: "Давайте вместе выведем ваш бизнес на мировые рынки.",
            fr: "Ensemble, développons votre entreprise sur les marchés mondiaux.",
            ar: "لننقل أعمالك إلى الأسواق العالمية معًا."
        },

        "Yerelden Küresele": {
            en: "From Local to Global",
            ru: "От локального к глобальному",
            fr: "Du local au mondial",
            ar: "من المحلي إلى العالمي"
        },

        "Dış Ticaret": {
            en: "Foreign Trade",
            ru: "Внешняя торговля",
            fr: "Commerce extérieur",
            ar: "التجارة الخارجية"
        },

        "İhracat": {
            en: "Export",
            ru: "Экспорт",
            fr: "Exportation",
            ar: "التصدير"
        },

        "Pazar": {
            en: "Market",
            ru: "Рынок",
            fr: "Marché",
            ar: "السوق"
        },

        "Lojistik": {
            en: "Logistics",
            ru: "Логистика",
            fr: "Logistique",
            ar: "الخدمات اللوجستية"
        },

        "Teşvik": {
            en: "Incentives",
            ru: "Поддержка",
            fr: "Incitations",
            ar: "الحوافز"
        },

        "Dijital": {
            en: "Digital",
            ru: "Цифровой",
            fr: "Digital",
            ar: "رقمي"
        },

        "Tümü": {
            en: "All",
            ru: "Все",
            fr: "Tous",
            ar: "الكل"
        },


        /* HİZMETLER */

        "GLOBERA HİZMETLERİ": {
            en: "GLOBERA SERVICES",
            ru: "УСЛУГИ GLOBERA",
            fr: "SERVICES GLOBERA",
            ar: "خدمات GLOBERA"
        },

        "İhracat Danışmanlığı": {
            en: "Export Consulting",
            ru: "Консультации по экспорту",
            fr: "Conseil en exportation",
            ar: "استشارات التصدير"
        },

        "İhracat Pazarına Giriş": {
            en: "Export Market Entry",
            ru: "Выход на экспортный рынок",
            fr: "Entrée sur le marché export",
            ar: "دخول أسواق التصدير"
        },

        "Uluslararası Pazar Araştırması": {
            en: "International Market Research",
            ru: "Исследование международных рынков",
            fr: "Étude de marché internationale",
            ar: "أبحاث الأسواق الدولية"
        },

        "Fiyatlandırma Stratejisi": {
            en: "Pricing Strategy",
            ru: "Ценовая стратегия",
            fr: "Stratégie de tarification",
            ar: "استراتيجية التسعير"
        },

        "Dış Ticaret Stratejisi": {
            en: "Foreign Trade Strategy",
            ru: "Стратегия внешней торговли",
            fr: "Stratégie de commerce extérieur",
            ar: "استراتيجية التجارة الخارجية"
        },

        "İhracat Süreç Yönetimi": {
            en: "Export Process Management",
            ru: "Управление экспортными процессами",
            fr: "Gestion des processus d'exportation",
            ar: "إدارة عمليات التصدير"
        },

        "Gümrük ve Lojistik Planlama": {
            en: "Customs & Logistics Planning",
            ru: "Таможенное и логистическое планирование",
            fr: "Planification douanière et logistique",
            ar: "التخطيط الجمركي واللوجستي"
        },

        "Lojistik Rota Planlaması": {
            en: "Logistics Route Planning",
            ru: "Планирование логистических маршрутов",
            fr: "Planification des itinéraires logistiques",
            ar: "تخطيط المسارات اللوجستية"
        },

        "Sözleşme ve Ödeme Danışmanlığı": {
            en: "Contract & Payment Consulting",
            ru: "Консультации по контрактам и платежам",
            fr: "Conseil en contrats et paiements",
            ar: "استشارات العقود والمدفوعات"
        },

        "Devlet Destekleri": {
            en: "Government Incentives",
            ru: "Государственная поддержка",
            fr: "Aides gouvernementales",
            ar: "الدعم الحكومي"
        },

        "İhracat Teşviklerine Uygunluk": {
            en: "Export Incentive Eligibility",
            ru: "Соответствие экспортным программам",
            fr: "Éligibilité aux aides à l'export",
            ar: "الأهلية لحوافز التصدير"
        },

        "Teşvik Başvuru Dosyası": {
            en: "Incentive Application File",
            ru: "Пакет документов для заявки",
            fr: "Dossier de demande d'aide",
            ar: "ملف طلب الحوافز"
        },

        "B2B Dijital Pazarlama": {
            en: "B2B Digital Marketing",
            ru: "B2B цифровой маркетинг",
            fr: "Marketing digital B2B",
            ar: "التسويق الرقمي B2B"
        },

        "E-İhracat Danışmanlığı": {
            en: "E-Export Consulting",
            ru: "Консультации по электронной торговле",
            fr: "Conseil en e-export",
            ar: "استشارات التصدير الإلكتروني"
        },

        "İthalat Maliyeti ve Fizibilite": {
            en: "Import Cost & Feasibility",
            ru: "Стоимость импорта и анализ осуществимости",
            fr: "Coût d'importation et faisabilité",
            ar: "تكلفة الاستيراد ودراسة الجدوى"
        },

        "Operasyonel Evrak Yönetimi": {
            en: "Operational Document Management",
            ru: "Управление операционными документами",
            fr: "Gestion des documents opérationnels",
            ar: "إدارة المستندات التشغيلية"
        }

    };


    /* =====================================================
       DİLİ GETİR
    ===================================================== */

    function getLanguage() {

        const saved =
            localStorage.getItem(STORAGE_KEY);

        if (
            saved &&
            LANGUAGES[saved]
        ) {
            return saved;
        }

        return "tr";
    }


    /* =====================================================
       NORMALİZE
    ===================================================== */

    function normalizeText(text) {

        return String(text || "")
            .replace(/\s+/g, " ")
            .trim();

    }


    /* =====================================================
       DATA-LANG
    ===================================================== */

    function translateDataLang(language) {

        document
            .querySelectorAll("[data-lang]")
            .forEach(function (element) {

                const raw =
                    element.getAttribute("data-lang");

                if (!raw) {
                    return;
                }

                let translations = null;

                try {

                    translations =
                        JSON.parse(raw);

                } catch (error) {

                    if (
                        TRANSLATIONS[raw]
                    ) {

                        translations =
                            TRANSLATIONS[raw];

                    }

                }

                if (
                    translations &&
                    translations[language] !== undefined
                ) {

                    element.textContent =
                        translations[language];

                }

            });

    }


    /* =====================================================
       NORMAL METİNLER
    ===================================================== */

    function translateNormalText(language) {

        const elements =
            document.querySelectorAll(
                "h1, h2, h3, h4, p, span, div, a, button, strong, label, li"
            );


        elements.forEach(function (element) {

            if (
                element.hasAttribute("data-lang")
            ) {
                return;
            }


            if (
                element.children.length > 0 &&
                !(
                    element.tagName === "A" ||
                    element.tagName === "BUTTON"
                )
            ) {
                return;
            }


            const currentText =
                normalizeText(
                    element.textContent
                );


            if (!currentText) {
                return;
            }


            let original =
                element.getAttribute(
                    "data-globera-original"
                );


            if (!original) {

                original =
                    currentText;

                element.setAttribute(
                    "data-globera-original",
                    original
                );

            }


            if (language === "tr") {

                if (
                    element.textContent.trim() !==
                    original
                ) {

                    element.textContent =
                        original;

                }

                return;

            }


            const translation =
                TRANSLATIONS[original];


            if (
                translation &&
                translation[language]
            ) {

                element.textContent =
                    translation[language];

            }

        });

    }


    /* =====================================================
       ÖZEL METİNLER
    ===================================================== */

    function translateCompoundTexts(language) {

        const special = {

            "Yerelden küresele. Daha güçlü bir gelecek için.": {
                en: "From local to global. For a stronger future.",
                ru: "От локального к глобальному. Ради более сильного будущего.",
                fr: "Du local au mondial. Pour un avenir plus fort.",
                ar: "من المحلي إلى العالمي. من أجل مستقبل أقوى."
            },

            "Global büyüme rastlantı değildir.": {
                en: "Global growth is not a coincidence.",
                ru: "Глобальный рост не случаен.",
                fr: "La croissance mondiale n'est pas le fruit du hasard.",
                ar: "النمو العالمي ليس صدفة."
            },

            "İşletmenizin global potansiyelini birlikte keşfedelim.": {
                en: "Let's discover your business's global potential together.",
                ru: "Давайте вместе раскроем глобальный потенциал вашего бизнеса.",
                fr: "Découvrons ensemble le potentiel international de votre entreprise.",
                ar: "لنكتشف معًا الإمكانات العالمية لأعمالك."
            }

        };


        Object.keys(special).forEach(function (original) {

            const translation =
                special[original];


            document
                .querySelectorAll("h1, h2, h3, p")
                .forEach(function (element) {

                    const text =
                        normalizeText(
                            element.textContent
                        );


                    if (
                        text === original &&
                        translation[language]
                    ) {

                        element.textContent =
                            translation[language];

                    }

                });

        });

    }


    /* =====================================================
       YÖN
    ===================================================== */

    function applyDirection(language) {

        const settings =
            LANGUAGES[language];

        if (!settings) {
            return;
        }


        document.documentElement.lang =
            language;

        document.documentElement.dir =
            settings.dir;


        const header =
            document.querySelector(".header");

        const headerInner =
            document.querySelector(".header-inner");

        const nav =
            document.querySelector(".nav");


        if (header) {
            header.style.direction = "ltr";
        }

        if (headerInner) {
            headerInner.style.direction = "ltr";
        }

        if (nav) {
            nav.style.direction = "ltr";
        }

    }


    /* =====================================================
       DİL BUTONU
    ===================================================== */

    function updateLanguageButton(language) {

        const settings =
            LANGUAGES[language];

        const button =
            document.getElementById(
                "globeraLanguageCurrent"
            );


        if (
            !button ||
            !settings
        ) {
            return;
        }


        button.innerHTML =
            "🌐 " +
            settings.short +
            " ▾";

    }


    /* =====================================================
       DİL SEÇİCİ CSS
    ===================================================== */

    function addLanguageStyles() {

        if (
            document.getElementById(
                "globeraLanguageStyles"
            )
        ) {
            return;
        }


        const style =
            document.createElement("style");


        style.id =
            "globeraLanguageStyles";


        style.textContent = `

            /* =================================================
               DİL SEÇİCİ
               
               NORMAL FLEX ELEMANI
               NAV İÇİNDE ÇALIŞIR.
            ================================================= */

            .globera-language-selector {

                position: relative !important;

                display: inline-flex !important;

                align-items: center !important;

                justify-content: center !important;

                flex: 0 0 auto !important;

                flex-shrink: 0 !important;

                width: 76px !important;

                min-width: 76px !important;

                max-width: 76px !important;

                height: 38px !important;

                margin: 0 10px !important;

                padding: 0 !important;

                box-sizing: border-box !important;

                z-index: 10001 !important;

            }


            .globera-language-current {

                display: inline-flex !important;

                align-items: center !important;

                justify-content: center !important;

                width: 76px !important;

                min-width: 76px !important;

                max-width: 76px !important;

                height: 38px !important;

                padding: 0 8px !important;

                margin: 0 !important;

                gap: 4px !important;

                border: 1px solid #dfe3e8 !important;

                border-radius: 6px !important;

                background: #ffffff !important;

                color: #111827 !important;

                font-family: inherit !important;

                font-size: 12px !important;

                font-weight: 700 !important;

                cursor: pointer !important;

                white-space: nowrap !important;

                box-sizing: border-box !important;

            }


            .globera-language-current:hover {

                border-color: #7d1f32 !important;

                color: #7d1f32 !important;

            }


            /* =================================================
               DİL MENÜSÜ
            ================================================= */

            .globera-language-menu {

                position: absolute !important;

                top: calc(100% + 8px) !important;

                right: 0 !important;

                left: auto !important;

                display: none !important;

                width: 165px !important;

                padding: 6px !important;

                background: #ffffff !important;

                border: 1px solid #e5e7eb !important;

                border-radius: 10px !important;

                box-shadow:
                    0 15px 40px rgba(15,23,42,.16) !important;

                z-index: 100000 !important;

                box-sizing: border-box !important;

            }


            .globera-language-menu.open {

                display: block !important;

            }


            .globera-language-menu button {

                width: 100% !important;

                min-height: 40px !important;

                display: flex !important;

                align-items: center !important;

                gap: 8px !important;

                padding: 8px 10px !important;

                margin: 0 !important;

                border: none !important;

                border-radius: 6px !important;

                background: transparent !important;

                color: #334155 !important;

                font-family: inherit !important;

                font-size: 12px !important;

                font-weight: 600 !important;

                text-align: left !important;

                cursor: pointer !important;

                box-sizing: border-box !important;

            }


            .globera-language-menu button:hover {

                background: #f8fafc !important;

                color: #7d1f32 !important;

            }


            /* =================================================
               NAV
            ================================================= */

            .header .nav {

                display: flex !important;

                align-items: center !important;

                justify-content: flex-end !important;

                flex-wrap: nowrap !important;

                white-space: nowrap !important;

                direction: ltr !important;

            }


            .header .nav > a {

                flex: 0 0 auto !important;

                flex-shrink: 0 !important;

                white-space: nowrap !important;

            }


            .header .nav .globera-language-selector {

                flex: 0 0 76px !important;

                flex-shrink: 0 !important;

            }


            .header .nav .nav-button {

                flex: 0 0 auto !important;

                flex-shrink: 0 !important;

                white-space: nowrap !important;

                position: relative !important;

                z-index: 5 !important;

            }


            /* =================================================
               RTL'DE HEADER DEĞİŞMEZ
            ================================================= */

            html[dir="rtl"] .header,
            html[dir="rtl"] .header-inner,
            html[dir="rtl"] .header .nav {

                direction: ltr !important;

            }


            html[dir="rtl"] .globera-language-menu {

                right: auto !important;

                left: 0 !important;

            }


            html[dir="rtl"] .globera-language-menu button {

                text-align: right !important;

            }


            /* =================================================
               DAR EKRAN
            ================================================= */

            @media (max-width: 1100px) {

                .globera-language-selector {

                    width: 70px !important;

                    min-width: 70px !important;

                    max-width: 70px !important;

                    margin: 0 5px !important;

                }


                .globera-language-current {

                    width: 70px !important;

                    min-width: 70px !important;

                    max-width: 70px !important;

                }

            }


            @media (max-width: 900px) {

                .globera-language-selector {

                    width: 68px !important;

                    min-width: 68px !important;

                    max-width: 68px !important;

                    margin: 0 4px !important;

                }


                .globera-language-current {

                    width: 68px !important;

                    min-width: 68px !important;

                    max-width: 68px !important;

                }

            }

        `;


        document.head.appendChild(style);

    }


    /* =====================================================
       DİL SEÇİCİ OLUŞTUR
       
       DİL SEÇİCİ TEKLİF AL'DAN HEMEN ÖNCE.
       AMA NAV İÇİNDE NORMAL FLEX ELEMANI.
    ===================================================== */

    function createLanguageSelector() {

        if (
            document.getElementById(
                "globeraLanguageSelector"
            )
        ) {
            return;
        }


        const headerInner =
            document.querySelector(
                ".header-inner"
            );


        if (!headerInner) {
            return;
        }


        const nav =
            headerInner.querySelector(
                ".nav"
            );


        if (!nav) {
            return;
        }


        const selector =
            document.createElement("div");


        selector.id =
            "globeraLanguageSelector";


        selector.className =
            "globera-language-selector";


        selector.innerHTML = `

            <button
                type="button"
                class="globera-language-current"
                id="globeraLanguageCurrent"
                aria-expanded="false"
            >
                🌐 TR ▾
            </button>


            <div
                class="globera-language-menu"
                id="globeraLanguageMenu"
            >

                <button
                    type="button"
                    data-language="tr"
                >
                    🇹🇷 Türkçe
                </button>


                <button
                    type="button"
                    data-language="en"
                >
                    🇬🇧 English
                </button>


                <button
                    type="button"
                    data-language="ru"
                >
                    🇷🇺 Русский
                </button>


                <button
                    type="button"
                    data-language="fr"
                >
                    🇫🇷 Français
                </button>


                <button
                    type="button"
                    data-language="ar"
                >
                    🇸🇦 العربية
                </button>

            </div>

        `;


        /*
         * TEKLİF AL BUTONUNU BUL.
         */

        const quoteButton =
            nav.querySelector(
                ".nav-button"
            );


        /*
         * TEKLİF AL varsa hemen önüne koy.
         */

        if (quoteButton) {

            nav.insertBefore(
                selector,
                quoteButton
            );

        } else {

            nav.appendChild(
                selector
            );

        }


        const currentButton =
            document.getElementById(
                "globeraLanguageCurrent"
            );


        const menu =
            document.getElementById(
                "globeraLanguageMenu"
            );


        if (
            !currentButton ||
            !menu
        ) {
            return;
        }


        /* AÇ / KAPA */

        currentButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();


                const isOpen =
                    menu.classList.toggle(
                        "open"
                    );


                currentButton.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

            }
        );


        /* DİL SEÇ */

        menu
            .querySelectorAll(
                "[data-language]"
            )
            .forEach(function (button) {

                button.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();
                        event.stopPropagation();


                        const language =
                            this.getAttribute(
                                "data-language"
                            );


                        setLanguage(
                            language
                        );


                        menu.classList.remove(
                            "open"
                        );


                        currentButton.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }
                );

            });


        /* DIŞARI TIKLAYINCA KAPAT */

        document.addEventListener(
            "click",
            function () {

                menu.classList.remove(
                    "open"
                );


                currentButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    }


    /* =====================================================
       CURRENCY
    ===================================================== */

    function notifyCurrency(language) {

        const settings =
            LANGUAGES[language];

        if (!settings) {
            return;
        }


        document.dispatchEvent(
            new CustomEvent(
                "globeraLanguageChanged",
                {
                    detail: {
                        language: language,
                        currency: settings.currency
                    }
                }
            )
        );


        document.dispatchEvent(
            new CustomEvent(
                "globeraCurrencyUpdated",
                {
                    detail: {
                        language: language,
                        currency: settings.currency
                    }
                }
            )
        );

    }


    /* =====================================================
       DİL UYGULA
    ===================================================== */

    function applyLanguage(language) {

        if (
            !LANGUAGES[language]
        ) {

            language =
                getLanguage();

        }


        localStorage.setItem(
            STORAGE_KEY,
            language
        );


        applyDirection(
            language
        );


        translateDataLang(
            language
        );


        translateNormalText(
            language
        );


        translateCompoundTexts(
            language
        );


        updateLanguageButton(
            language
        );


        notifyCurrency(
            language
        );

    }


    /* =====================================================
       DİL DEĞİŞTİR
    ===================================================== */

    function setLanguage(language) {

        if (
            !LANGUAGES[language]
        ) {
            return;
        }


        localStorage.setItem(
            STORAGE_KEY,
            language
        );


        applyLanguage(
            language
        );

    }


    /* =====================================================
       BAŞLAT
    ===================================================== */

    function initializeLanguage() {

        addLanguageStyles();

        createLanguageSelector();


        let language =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (
            !LANGUAGES[language]
        ) {

            language = "tr";

            localStorage.setItem(
                STORAGE_KEY,
                language
            );

        }


        applyLanguage(
            language
        );

    }


    /* =====================================================
       GLOBAL API
    ===================================================== */

    window.GLOBERA_LANGUAGE = {

        getLanguage:
            getLanguage,

        setLanguage:
            setLanguage,

        applyLanguage:
            applyLanguage,

        languages:
            LANGUAGES,

        translations:
            TRANSLATIONS

    };


    /* =====================================================
       BAŞLAT
    ===================================================== */

    if (
        document.readyState === "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initializeLanguage
        );

    } else {

        initializeLanguage();

    }

})();