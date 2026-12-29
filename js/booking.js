
/* =========================================================
   ORANVA LOGISTICS
   Booking Request Form
   Front-end validation and user feedback
   ========================================================= */

(() => {
  "use strict";

  const initialiseBookingForm = () => {
    const bookingForm = document.querySelector("#booking-form");
    const bookingMessage = document.querySelector("#booking-message");
    const collectionDate = document.querySelector("#collection-date");

    // Safely exit if this page does not contain a booking form.
    if (!bookingForm) return;

    const submitButton = bookingForm.querySelector('button[type="submit"]');

    const getLocalDateString = () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");

      return `${year}-${month}-${day}`;
    };

    // Prevent customers from selecting a past collection date.
    if (collectionDate) {
      collectionDate.min = getLocalDateString();
    }

    const showMessage = (message, type = "info") => {
      if (!bookingMessage) return;

      bookingMessage.textContent = message;

      bookingMessage.classList.remove(
        "form-message--success",
        "form-message--error",
        "form-message--info"
      );

      bookingMessage.classList.add(`form-message--${type}`);

      bookingMessage.setAttribute(
        "role",
        type === "error" ? "alert" : "status"
      );
    };

    // Clear previous messages when the customer edits the form.
    bookingForm.addEventListener("input", () => {
      if (bookingMessage && bookingMessage.textContent) {
        bookingMessage.textContent = "";

        bookingMessage.classList.remove(
          "form-message--success",
          "form-message--error",
          "form-message--info"
        );
      }
    });

    // Keep the minimum collection date up to date.
    bookingForm.addEventListener("change", () => {
      if (collectionDate) {
        collectionDate.min = getLocalDateString();
      }
    });

    // Handle booking form submission.
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Validate the preferred collection date.
      if (collectionDate) {
        collectionDate.min = getLocalDateString();

        if (
          collectionDate.value &&
          collectionDate.value < collectionDate.min
        ) {
          showMessage(
            "Please choose today or a future date for collection.",
            "error"
          );

          collectionDate.focus();
          return;
        }
      }

      // Check all HTML required fields and input formats.
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();

        showMessage(
          "Please check the required fields and correct any missing information.",
          "error"
        );

        return;
      }

      // Validate parcel weight.
      const weightField = bookingForm.querySelector(
        '[name="parcel_weight"]'
      );

      if (weightField) {
        const weight = Number(weightField.value);
        const minimum = Number(weightField.min || 0);
        const maximum = Number(
          weightField.max || Number.MAX_SAFE_INTEGER
        );

        if (
          !Number.isFinite(weight) ||
          weight < minimum ||
          weight > maximum
        ) {
          showMessage(
            "Please enter a valid parcel weight.",
            "error"
          );

          weightField.focus();
          return;
        }
      }

      /*
       * IMPORTANT:
       * The secure booking backend has not been connected yet.
       * Therefore, do not tell customers that their booking
       * request has been sent or received.
       */

      showMessage(
        "Your details look complete, but the booking request has not been sent. Online submission will be available once the secure booking service is connected. Please contact Oranva to arrange your shipment.",
        "info"
      );
    });
  };

  // Initialise safely whether the script loads before or after
  // the DOM has finished loading.
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialiseBookingForm,
      { once: true }
    );
  } else {
    initialiseBookingForm();
  }
})();
