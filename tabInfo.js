
const tabButtons = document.querySelectorAll("[data-tab-target]");
const tabPanels = document.querySelectorAll(".tab-content");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedTab = button.dataset.tabTarget;

        tabPanels.forEach((panel) => {
            panel.hidden = panel.id !== selectedTab;
        });

        tabButtons.forEach((tabButton) => {
            if (tabButton === button) {
                tabButton.setAttribute("aria-current", "page");
            } else {
                tabButton.removeAttribute("aria-current");
            }
        });
    });
});

const licenseButton = document.getElementById("licenseButton");
const licenseText = document.getElementById("licenseText");

licenseButton.addEventListener("click", () => {
    const isExpanded = licenseButton.getAttribute("aria-expanded") === "true";
    licenseButton.setAttribute("aria-expanded", String(!isExpanded));
    licenseButton.textContent = isExpanded ? "Show MIT License" : "Hide MIT License";
    licenseText.hidden = isExpanded;
});