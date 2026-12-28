<<<<<<< HEAD

/* =========================================================
   ORANVA LOGISTICS
   Main Website Interactions
   Custom navigation and form handling
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    // -----------------------------------------------------
    // 1. AUTOMATIC FOOTER YEAR
    // -----------------------------------------------------

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // -----------------------------------------------------
    // 2. MOBILE NAVIGATION
    // -----------------------------------------------------

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");

    if (menuButton && navigation) {

        const closeMenu = () => {
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            navigation.classList.remove("is-open");
        };

        menuButton.addEventListener("click", () => {

            const isOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMenu();
            } else {
                menuButton.setAttribute("aria-expanded", "true");
                menuButton.setAttribute("aria-label", "Close navigation menu");
                navigation.classList.add("is-open");
            }

        });


        navigation.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", closeMenu);

        });


        document.addEventListener("keydown", (event) => {

            const isOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            if (event.key === "Escape" && isOpen) {
                closeMenu();
                menuButton.focus();
            }

        });


        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                closeMenu();
            }

        });

    }


    // -----------------------------------------------------
    // 3. SHIPMENT TRACKING FORM
    // -----------------------------------------------------

    const trackingForm = document.querySelector("#tracking-form");

    if (trackingForm) {

        trackingForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const trackingInput =
                document.querySelector("#tracking-number");

            const trackingMessage =
                document.querySelector("#tracking-message");

            if (!trackingInput || !trackingInput.value.trim()) {

                if (trackingMessage) {
                    trackingMessage.textContent =
                        "Please enter your tracking reference.";
                }

                if (trackingInput) {
                    trackingInput.focus();
                }

                return;
            }

            if (trackingMessage) {
                trackingMessage.textContent =
                    "Online tracking is not connected yet. Please contact Oranva for shipment information.";
            }

        });

    }


    // -----------------------------------------------------
    // 4. CONTACT FORM VALIDATION
    // -----------------------------------------------------

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const contactMessage =
                document.querySelector("#contact-message");

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;
            }

            if (contactMessage) {
                contactMessage.textContent =
                    "Your enquiry has not been sent yet. The contact form is awaiting email service integration.";
            }

        });

    }

});
=======

/* =========================================================
   ORANVA LOGISTICS
   Main Website Interactions
   Custom navigation and form handling
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    // -----------------------------------------------------
    // 1. AUTOMATIC FOOTER YEAR
    // -----------------------------------------------------

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // -----------------------------------------------------
    // 2. MOBILE NAVIGATION
    // -----------------------------------------------------

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");

    if (menuButton && navigation) {

        const closeMenu = () => {
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            navigation.classList.remove("is-open");
        };

        menuButton.addEventListener("click", () => {

            const isOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMenu();
            } else {
                menuButton.setAttribute("aria-expanded", "true");
                menuButton.setAttribute("aria-label", "Close navigation menu");
                navigation.classList.add("is-open");
            }

        });


        navigation.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", closeMenu);

        });


        document.addEventListener("keydown", (event) => {

            const isOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            if (event.key === "Escape" && isOpen) {
                closeMenu();
                menuButton.focus();
            }

        });


        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                closeMenu();
            }

        });

    }


    // -----------------------------------------------------
    // 3. SHIPMENT TRACKING FORM
    // -----------------------------------------------------

    const trackingForm = document.querySelector("#tracking-form");

    if (trackingForm) {

        trackingForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const trackingInput =
                document.querySelector("#tracking-number");

            const trackingMessage =
                document.querySelector("#tracking-message");

            if (!trackingInput || !trackingInput.value.trim()) {

                if (trackingMessage) {
                    trackingMessage.textContent =
                        "Please enter your tracking reference.";
                }

                if (trackingInput) {
                    trackingInput.focus();
                }

                return;
            }

            if (trackingMessage) {
                trackingMessage.textContent =
                    "Online tracking is not connected yet. Please contact Oranva for shipment information.";
            }

        });

    }


    // -----------------------------------------------------
    // 4. CONTACT FORM VALIDATION
    // -----------------------------------------------------

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const contactMessage =
                document.querySelector("#contact-message");

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;
            }

            if (contactMessage) {
                contactMessage.textContent =
                    "Your enquiry has not been sent yet. The contact form is awaiting email service integration.";
            }

        });

    }

});
>>>>>>> 4f5ebe2744723e9e7932a15362794dbbec1e0acd
