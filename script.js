/* =====================================
   ROHIT1TECH — PORTFOLIO SCRIPT
   ===================================== */

const PORTFOLIO_LINKS = {
    portfolio: "https://rohit1tech.github.io/",
    triProject: "https://rohit1tech.github.io/TRI/",
    androidApk: "https://drive.google.com/file/d/1QXp_BTiJzupYAp6ZPqpbbbF57m0JZLG5/view?usp=drive_link",
    email: "YOUR-EMAIL@example.com"
};

// Update portfolio branding
document.title = "Rohit1Tech | Developer Portfolio";

// Update project links
const webLink = document.getElementById("webLink");

if (webLink) {
    webLink.href = PORTFOLIO_LINKS.triProject;
}

const apkLink = document.getElementById("apkLink");

if (apkLink) {
    apkLink.href = PORTFOLIO_LINKS.androidApk;
}

// Update portfolio links
document.querySelectorAll('a[href="#top"]').forEach(link => {
    link.href = PORTFOLIO_LINKS.portfolio;
});

// Update contact email
const emailLink = document.querySelector('a[href^="mailto:"]');

if (emailLink) {
    emailLink.href = "mailto:" + PORTFOLIO_LINKS.email;
}

// Automatically update copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Log portfolio information
console.log("Rohit1Tech Portfolio Loaded Successfully!");
console.log("Featured Project: TRI - Captain Rohit");
console.log("Portfolio:", PORTFOLIO_LINKS.portfolio);
console.log("Project:", PORTFOLIO_LINKS.triProject);
