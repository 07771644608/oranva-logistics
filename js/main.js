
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
    // 3. CONTACT FORM VALIDATION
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
