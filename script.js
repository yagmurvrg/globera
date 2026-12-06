/* =========================================================
   GLOBERA - ORTAK JAVASCRIPT
   HEADER + MOBİL MENÜ + GENEL SİTE İŞLEMLERİ
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       HEADER
       ========================================================= */

    const header =
        document.querySelector("#header") ||
        document.querySelector(".header") ||
        document.querySelector(".site-header");

    const nav = document.querySelector("#nav") ||
                document.querySelector(".nav");

    const menuButton = document.querySelector("#menuButton") ||
                       document.querySelector(".menu-button");

    if (header) {

        header.style.setProperty("position", "fixed", "important");
        header.style.setProperty("top", "0", "important");
        header.style.setProperty("left", "0", "important");
        header.style.setProperty("right", "0", "important");
        header.style.setProperty("width", "100%", "important");
        header.style.setProperty("height", "84px", "important");
        header.style.setProperty("z-index", "999999", "important");
        header.style.setProperty("margin", "0", "important");
        header.style.setProperty("box-sizing", "border-box", "important");

        const headerInner =
            header.querySelector(".header-inner");

        if (headerInner) {
            headerInner.style.setProperty(
                "height",
                "84px",
                "important"
            );

            headerInner.style.setProperty(
                "display",
                "flex",
                "important"
            );

            headerInner.style.setProperty(
                "align-items",
                "center",
                "important"
            );

            headerInner.style.setProperty(
                "justify-content",
                "space-between",
                "important"
            );

            headerInner.style.setProperty(
                "width",
                "100%",
                "important"
            );

            headerInner.style.setProperty(
                "max-width",
                "1200px",
                "important"
            );

            headerInner.style.setProperty(
                "margin",
                "0 auto",
                "important"
            );

            headerInner.style.setProperty(
                "padding",
                "0 20px",
                "important"
            );

            headerInner.style.setProperty(
                "box-sizing",
                "border-box",
                "important"
            );
        }


        /* LOGO */

        const logo =
            header.querySelector(".logo");

        if (logo) {

            logo.style.setProperty(
                "display",
                "flex",
                "important"
            );

            logo.style.setProperty(
                "align-items",
                "center",
                "important"
            );

            logo.style.setProperty(
                "flex-shrink",
                "0",
                "important"
            );

            logo.style.setProperty(
                "text-decoration",
                "none",
                "important"
            );
        }


        const logoImage =
            header.querySelector(".logo img");

        if (logoImage) {

            logoImage.style.setProperty(
                "display",
                "block",
                "important"
            );

            logoImage.style.setProperty(
                "width",
                "145px",
                "important"
            );

            logoImage.style.setProperty(
                "height",
                "auto",
                "important"
            );

            logoImage.style.setProperty(
                "max-height",
                "58px",
                "important"
            );

            logoImage.style.setProperty(
                "object-fit",
                "contain",
                "important"
            );
        }


        /* NAV */

        if (nav) {

            nav.style.setProperty(
                "display",
                "flex",
                "important"
            );

            nav.style.setProperty(
                "align-items",
                "center",
                "important"
            );

            nav.style.setProperty(
                "justify-content",
                "flex-end",
                "important"
            );

            nav.style.setProperty(
                "gap",
                "24px",
                "important"
            );

            nav.style.setProperty(
                "margin",
                "0",
                "important"
            );

            nav.style.setProperty(
                "padding",
                "0",
                "important"
            );

            nav.style.setProperty(
                "list-style",
                "none",
                "important"
            );
        }


        /* NAV LINK */

        if (nav) {

            const links =
                nav.querySelectorAll("a");

            links.forEach(function (link) {

                link.style.setProperty(
                    "white-space",
                    "nowrap",
                    "important"
                );

                link.style.setProperty(
                    "text-decoration",
                    "none",
                    "important"
                );
            });
        }


        /* TEKLİF AL BUTONU */

        if (nav) {

            const offerButton =
                nav.querySelector(".nav-button");

            if (offerButton) {

                offerButton.style.setProperty(
                    "display",
                    "inline-flex",
                    "important"
                );

                offerButton.style.setProperty(
                    "align-items",
                    "center",
                    "important"
                );

                offerButton.style.setProperty(
                    "justify-content",
                    "center",
                    "important"
                );

                offerButton.style.setProperty(
                    "white-space",
                    "nowrap",
                    "important"
                );
            }
        }
    }


    /* =========================================================
       MOBİL MENÜ
       ========================================================= */

    function setMobileHeader() {

        if (!header) return;

        const mobile =
            window.innerWidth <= 1100;

        const navElement =
            nav;

        const button =
            menuButton;

        const logoElement =
            header.querySelector(".logo");

        const logoImg =
            header.querySelector(".logo img");


        if (mobile) {

            if (header) {
                header.style.setProperty(
                    "height",
                    "74px",
                    "important"
                );
            }

            const inner =
                header.querySelector(".header-inner");

            if (inner) {
                inner.style.setProperty(
                    "height",
                    "74px",
                    "important"
                );

                inner.style.setProperty(
                    "padding",
                    "0 18px",
                    "important"
                );
            }


            if (logoElement) {
                logoElement.style.setProperty(
                    "flex-shrink",
                    "0",
                    "important"
                );
            }


            if (logoImg) {
                logoImg.style.setProperty(
                    "width",
                    "125px",
                    "important"
                );
            }


            if (button) {

                button.style.setProperty(
                    "display",
                    "flex",
                    "important"
                );

                button.style.setProperty(
                    "align-items",
                    "center",
                    "important"
                );

                button.style.setProperty(
                    "justify-content",
                    "center",
                    "important"
                );

                button.style.setProperty(
                    "width",
                    "44px",
                    "important"
                );

                button.style.setProperty(
                    "height",
                    "44px",
                    "important"
                );

                button.style.setProperty(
                    "border",
                    "0",
                    "important"
                );

                button.style.setProperty(
                    "background",
                    "transparent",
                    "important"
                );

                button.style.setProperty(
                    "font-size",
                    "28px",
                    "important"
                );

                button.style.setProperty(
                    "cursor",
                    "pointer",
                    "important"
                );
            }


            if (navElement) {

                navElement.style.setProperty(
                    "position",
                    "fixed",
                    "important"
                );

                navElement.style.setProperty(
                    "top",
                    "74px",
                    "important"
                );

                navElement.style.setProperty(
                    "left",
                    "0",
                    "important"
                );

                navElement.style.setProperty(
                    "right",
                    "0",
                    "important"
                );

                navElement.style.setProperty(
                    "width",
                    "100%",
                    "important"
                );

                navElement.style.setProperty(
                    "display",
                    "none",
                    "important"
                );

                navElement.style.setProperty(
                    "flex-direction",
                    "column",
                    "important"
                );

                navElement.style.setProperty(
                    "align-items",
                    "stretch",
                    "important"
                );

                navElement.style.setProperty(
                    "gap",
                    "0",
                    "important"
                );

                navElement.style.setProperty(
                    "padding",
                    "10px 18px 20px",
                    "important"
                );

                navElement.style.setProperty(
                    "background",
                    "#ffffff",
                    "important"
                );

                navElement.style.setProperty(
                    "box-shadow",
                    "0 15px 35px rgba(0,0,0,0.12)",
                    "important"
                );

                navElement.style.setProperty(
                    "z-index",
                    "999998",
                    "important"
                );
            }

        } else {

            if (header) {
                header.style.setProperty(
                    "height",
                    "84px",
                    "important"
                );
            }

            const inner =
                header.querySelector(".header-inner");

            if (inner) {
                inner.style.setProperty(
                    "height",
                    "84px",
                    "important"
                );

                inner.style.setProperty(
                    "padding",
                    "0 20px",
                    "important"
                );
            }


            if (logoImg) {
                logoImg.style.setProperty(
                    "width",
                    "145px",
                    "important"
                );
            }


            if (button) {
                button.style.setProperty(
                    "display",
                    "none",
                    "important"
                );
            }


            if (navElement) {

                navElement.classList.remove("active");

                navElement.style.removeProperty("position");
                navElement.style.removeProperty("top");
                navElement.style.removeProperty("left");
                navElement.style.removeProperty("right");
                navElement.style.removeProperty("width");
                navElement.style.removeProperty("display");
                navElement.style.removeProperty("flex-direction");
                navElement.style.removeProperty("align-items");
                navElement.style.removeProperty("gap");
                navElement.style.removeProperty("padding");
                navElement.style.removeProperty("background");
                navElement.style.removeProperty("box-shadow");
            }
        }
    }


    /* =========================================================
       MENÜ AÇ / KAPAT
       ========================================================= */

    if (menuButton && nav) {

        menuButton.addEventListener("click", function (event) {

            event.stopPropagation();

            if (window.innerWidth <= 1100) {

                const isOpen =
                    nav.classList.contains("active");

                if (isOpen) {

                    nav.classList.remove("active");

                    nav.style.setProperty(
                        "display",
                        "none",
                        "important"
                    );

                } else {

                    nav.classList.add("active");

                    nav.style.setProperty(
                        "display",
                        "flex",
                        "important"
                    );
                }
            }
        });


        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 1100) {

                    nav.classList.remove("active");

                    nav.style.setProperty(
                        "display",
                        "none",
                        "important"
                    );
                }

            });

        });


        document.addEventListener("click", function (event) {

            if (window.innerWidth > 1100) return;

            if (!nav.classList.contains("active")) return;

            if (
                !nav.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                nav.classList.remove("active");

                nav.style.setProperty(
                    "display",
                    "none",
                    "important"
                );
            }

        });
    }


    /* =========================================================
       BODY HEADER BOŞLUĞU
       ========================================================= */

    function setBodySpacing() {

        const hero =
            document.querySelector(".hero-section");

        if (hero) {

            document.body.style.setProperty(
                "padding-top",
                "0",
                "important"
            );

        } else {

            const headerHeight =
                window.innerWidth <= 1100
                    ? 74
                    : 84;

            document.body.style.setProperty(
                "padding-top",
                headerHeight + "px",
                "important"
            );
        }
    }


    /* =========================================================
       FAQ
       ========================================================= */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const item =
                question.parentElement;

            document
                .querySelectorAll(".faq-item")
                .forEach(function (other) {

                    if (other !== item) {

                        other.classList.remove("open");

                        const otherIcon =
                            other.querySelector(
                                ".faq-question span"
                            );

                        if (otherIcon) {
                            otherIcon.textContent = "+";
                        }
                    }
                });


            item.classList.toggle("open");

            const icon =
                question.querySelector("span");

            if (icon) {

                icon.textContent =
                    item.classList.contains("open")
                        ? "−"
                        : "+";
            }

        });

    });


    /* =========================================================
       HİZMET FİLTRELERİ
       ========================================================= */

    const filters =
        document.querySelectorAll(".filter");

    const serviceCards =
        document.querySelectorAll(".service-card");

    filters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            filters.forEach(function (item) {
                item.classList.remove("active");
            });

            filter.classList.add("active");

            const selected =
                filter.dataset.filter;

            serviceCards.forEach(function (card) {

                if (
                    selected === "all" ||
                    card.dataset.category === selected
                ) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";
                }

            });

        });

    });


    /* =========================================================
       TEKLİF FORMU
       ========================================================= */

    const quoteForm =
        document.getElementById("quoteForm");

    const formMessage =
        document.getElementById("formMessage");

    if (quoteForm) {

        quoteForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                if (formMessage) {

                    formMessage.textContent =
                        "Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.";
                }

                quoteForm.reset();
            }
        );
    }


    /* =========================================================
       HERO VİDEO
       ========================================================= */

    const heroVideo =
        document.querySelector(".hero-video");

    if (heroVideo) {

        heroVideo.play().catch(function () {
            console.log(
                "Video otomatik oynatılamadı."
            );
        });
    }


    /* =========================================================
       SAYFA ANİMASYONLARI
       ========================================================= */

    const animatedElements =
        document.querySelectorAll(
            ".service-card, " +
            ".process-card, " +
            ".visual-card, " +
            ".reference-card, " +
            ".number-card"
        );


    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.style.opacity = "1";

                            entry.target.style.transform =
                                "translateY(0)";

                            observer.unobserve(
                                entry.target
                            );
                        }

                    });

                },
                {
                    threshold: 0.1
                }
            );


        animatedElements.forEach(function (element) {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(25px)";

            element.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";

            observer.observe(element);

        });

    }


    /* =========================================================
       İLK ÇALIŞTIRMA
       ========================================================= */

    setMobileHeader();
    setBodySpacing();


    /* =========================================================
       EKRAN BOYUTU DEĞİŞİNCE
       ========================================================= */

    window.addEventListener(
        "resize",
        function () {

            setMobileHeader();
            setBodySpacing();

        }
    );

});