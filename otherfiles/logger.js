console.log("Logging script loaded on:", window.location.pathname);

// Local storage key for current page logs
const pageKey = `activityLogs_${window.location.pathname}`;
let pageLogs = JSON.parse(localStorage.getItem(pageKey)) || [];

// Log activity for the current page
function logActivity(activityType, description) {
    const logEntry = {
        activityType,
        description,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
    };
    pageLogs.push(logEntry);
    localStorage.setItem(pageKey, JSON.stringify(pageLogs)); // Save logs locally
    console.log("Activity logged:", logEntry);
}

// Log page visits
logActivity("Page Visit", `Visited ${window.location.pathname}`);

// Log button and link clicks
document.addEventListener('DOMContentLoaded', () => {
    // Navbar links
    const navbarLinks = document.querySelectorAll('.nav-links a');
    navbarLinks.forEach(link => {
        link.addEventListener('click', () => {
            logActivity("Navbar Click", `Clicked on ${link.textContent.trim()}`);
        });
    });

    // Buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            logActivity("Button Click", `Clicked on ${button.textContent.trim()}`);
        });
    });
});
