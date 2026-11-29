// Show and hide project details
const detailsButton = document.querySelector("#details-button");
const projectDetails = document.querySelector("#project-details");

if (detailsButton && projectDetails) {
    detailsButton.addEventListener("click", function () {
        const isHidden = projectDetails.hidden;

        projectDetails.hidden = !isHidden;

        detailsButton.textContent = isHidden
            ? "Hide Project Details"
            : "Show Project Details";

        detailsButton.setAttribute("aria-expanded", String(isHidden));
    });
}// Contact form validation
const form = document.querySelector("#contact-form");

if (form) {
    const fields = [
        {
            input: document.querySelector("#contact-name"),
            error: document.querySelector("#name-error"),
            message: "Please enter your full name."
        },
        {
            input: document.querySelector("#contact-email"),
            error: document.querySelector("#email-error"),
            message: "Please enter a valid email address."
        },
        {
            input: document.querySelector("#contact-message"),
            error: document.querySelector("#message-error"),
            message: "Please enter a message."
        }
    ];

    const status = document.querySelector("#form-status");

    // Check whether a field is valid
    function validateField(field) {
        const value = field.input.value.trim();

        let invalid = value === "";

        if (field.input.type === "email" && value !== "") {
            invalid = !field.input.validity.valid;
        }

        if (invalid) {
            field.error.textContent = field.message;
            field.error.hidden = false;
            field.input.setAttribute("aria-invalid", "true");
        } else {
            field.error.textContent = "";
            field.error.hidden = true;
            field.input.removeAttribute("aria-invalid");
        }

        return !invalid;
    }

    // Validate all fields when submitting
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let firstInvalid = null;

        fields.forEach(function(field) {
            if (!validateField(field) && !firstInvalid) {
                firstInvalid = field.input;
            }
        });

        if (firstInvalid) {
            status.textContent =
                "Please correct the errors in the form.";

            firstInvalid.focus();
        } else {
            status.textContent =
                "Your information is valid. This demo form does not send messages.";
        }
    });

    // Clear errors when the user corrects a field
    fields.forEach(function(field) {
        field.input.addEventListener("input", function() {
            if (field.input.hasAttribute("aria-invalid")) {
                validateField(field);
            }

            if (fields.every(function(item) {
                return item.error.hidden;
            })) {
                status.textContent = "";
            }
        });
    });
}