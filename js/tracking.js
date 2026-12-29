
/* =========================================================
   ORANVA LOGISTICS
   Shipment Tracking
   Front-end validation and user feedback
   ========================================================= */

(() => {
    "use strict";

    const initialiseTracking = () => {

        const trackingForm = document.querySelector("#tracking-form");
        const trackingInput = document.querySelector("#tracking-number");
        const trackingMessage = document.querySelector("#tracking-message");

        // Exit safely if the tracking form is not available.
        if (!trackingForm || !trackingInput) return;

        // Display tracking feedback accessibly.
        const showMessage = (message, type = "info") => {

            if (!trackingMessage) return;

            trackingMessage.textContent = message;

            trackingMessage.classList.remove(
                "form-message--success",
                "form-message--error",
                "form-message--info"
            );

            trackingMessage.classList.add(
                `form-message--${type}`
            );

            trackingMessage.setAttribute(
                "role",
                type === "error" ? "alert" : "status"
            );
        };


        // Clear previous messages when the reference is edited.
        trackingInput.addEventListener("input", () => {

            if (trackingMessage) {

                trackingMessage.textContent = "";

                trackingMessage.classList.remove(
                    "form-message--success",
                    "form-message--error",
                    "form-message--info"
                );

            }

        });


        // Handle tracking form submission.
        trackingForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const trackingNumber = trackingInput.value.trim();

            // Check for an empty tracking reference.
            if (!trackingNumber) {

                showMessage(
                    "Please enter your tracking reference.",
                    "error"
                );

                trackingInput.focus();

                return;
            }

            // A live tracking service has not been connected yet.
            showMessage(
                "Online shipment tracking is not available yet. Please contact Oranva for an update on your shipment.",
                "info"
            );

        });

    };


    // Initialise after the document is ready.
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseTracking,
            { once: true }
        );

    } else {

        initialiseTracking();

    }

})();
