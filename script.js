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
}
