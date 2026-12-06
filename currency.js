/* =========================================================
   GLOBERA - PARA BİRİMİ SİSTEMİ
   TRY → USD / RUB / EUR / AED
========================================================= */

(function () {

    "use strict";

    const STORAGE_KEY = "globeraLanguage";

    /* =====================================================
       PARA BİRİMLERİ
    ===================================================== */

    const CURRENCY_INFO = {

        TRY: {
            code: "TRY",
            locale: "tr-TR"
        },

        USD: {
            code: "USD",
            locale: "en-US"
        },

        RUB: {
            code: "RUB",
            locale: "ru-RU"
        },

        EUR: {
            code: "EUR",
            locale: "fr-FR"
        },

        AED: {
            code: "AED",
            locale: "ar-AE"
        }

    };


    /* =====================================================
       DİL → PARA BİRİMİ
    ===================================================== */

    const LANGUAGE_CURRENCIES = {

        tr: "TRY",
        en: "USD",
        ru: "RUB",
        fr: "EUR",
        ar: "AED"

    };


    /* =====================================================
       YEDEK KURLAR
       1 TRY = ...
    ===================================================== */

    let rates = {

        TRY: 1,

        USD: 0.022,

        RUB: 1.78,

        EUR: 0.019,

        AED: 0.081

    };


    /* =====================================================
       MEVCUT DİLİ AL
    ===================================================== */

    function getCurrentLanguage() {

        return (
            localStorage.getItem(STORAGE_KEY) || "tr"
        );

    }


    /* =====================================================
       MEVCUT PARA BİRİMİNİ AL
    ===================================================== */

    function getCurrentCurrency() {

        const language =
            getCurrentLanguage();

        return (
            LANGUAGE_CURRENCIES[language] || "TRY"
        );

    }


    /* =====================================================
       TRY → PARA BİRİMİ
    ===================================================== */

    function convertFromTRY(
        tryAmount,
        currency
    ) {

        const numericAmount =
            Number(
                String(tryAmount)
                    .replace(/\./g, "")
                    .replace(",", ".")
            );

        if (Number.isNaN(numericAmount)) {

            return 0;

        }

        const rate =
            rates[currency] || 1;

        return numericAmount * rate;

    }


    /* =====================================================
       PARA BİRİMİNİ FORMATLA
    ===================================================== */

    function formatCurrency(
        tryAmount,
        currency
    ) {

        const info =
            CURRENCY_INFO[currency]
            || CURRENCY_INFO.TRY;

        const converted =
            convertFromTRY(
                tryAmount,
                currency
            );

        return new Intl.NumberFormat(
            info.locale,
            {
                style: "currency",
                currency: info.code,
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }
        ).format(converted);

    }


    /* =====================================================
       TÜM FİYATLARI GÜNCELLE
    ===================================================== */

    function updatePrices() {

        const currency =
            getCurrentCurrency();

        document
            .querySelectorAll("[data-try-price]")
            .forEach(function (element) {

                const rawPrice =
                    element.getAttribute(
                        "data-try-price"
                    );

                if (!rawPrice) {

                    return;

                }

                const tryPrice =
                    Number(
                        String(rawPrice)
                            .replace(/\./g, "")
                            .replace(",", ".")
                    );

                if (Number.isNaN(tryPrice)) {

                    return;

                }

                element.textContent =
                    formatCurrency(
                        tryPrice,
                        currency
                    );

                const period =
                    element.getAttribute(
                        "data-period"
                    );

                if (period) {

                    element.textContent +=
                        " " + period;

                }

            });


        /* =================================================
           DİĞER SİSTEMLERE BİLDİR
        ================================================= */

        document.dispatchEvent(
            new CustomEvent(
                "globeraCurrencyUpdated",
                {
                    detail: {
                        currency: currency,
                        rates: rates
                    }
                }
            )
        );

    }


    /* =====================================================
       GÜNCEL KURLARI AL
    ===================================================== */

    async function loadRates() {

        try {

            const response =
                await fetch(
                    "https://open.er-api.com/v6/latest/TRY",
                    {
                        cache: "no-store"
                    }
                );

            if (!response.ok) {

                throw new Error(
                    "Kur servisine ulaşılamadı."
                );

            }

            const data =
                await response.json();

            if (
                data &&
                data.result === "success" &&
                data.rates
            ) {

                rates.TRY = 1;

                if (data.rates.USD) {

                    rates.USD =
                        data.rates.USD;

                }

                if (data.rates.RUB) {

                    rates.RUB =
                        data.rates.RUB;

                }

                if (data.rates.EUR) {

                    rates.EUR =
                        data.rates.EUR;

                }

                if (data.rates.AED) {

                    rates.AED =
                        data.rates.AED;

                }

            }

        } catch (error) {

            console.warn(
                "GLOBERA güncel kurları alamadı. Yedek kurlar kullanılıyor.",
                error
            );

        }

        updatePrices();

    }


    /* =====================================================
       EN ÖNEMLİ KISIM
       
       language.js şu şekilde:
       
       document.dispatchEvent(
           new CustomEvent("globeraLanguageChanged")
       );

       gönderdiği için BURADA document dinliyoruz.
    ===================================================== */

    document.addEventListener(
        "globeraLanguageChanged",
        function () {

            /*
             Dil değiştiği anda önce fiyatı değiştir
            */
            updatePrices();

        }
    );


    /* =====================================================
       BAŞKA SEKMEDE DİL DEĞİŞİRSE
    ===================================================== */

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key === STORAGE_KEY
            ) {

                updatePrices();

            }

        }
    );


    /* =====================================================
       GLOBAL GLOBERA CURRENCY API
    ===================================================== */

    window.GLOBERA_CURRENCY = {

        getCurrency:
            getCurrentCurrency,

        getRates:
            function () {

                return rates;

            },

        convert:
            convertFromTRY,

        format:
            formatCurrency,

        update:
            updatePrices,

        loadRates:
            loadRates

    };


    /* =====================================================
       SAYFA AÇILDIĞINDA
    ===================================================== */

    document.addEventListener(
        "DOMContentLoaded",
        function () {

            /*
             İlk fiyat gösterimi
            */
            updatePrices();

            /*
             Güncel kurları çek
            */
            loadRates();

        }
    );


})();