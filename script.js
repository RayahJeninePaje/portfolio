// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
    navLinks.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕" : "☰";
}

menuToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("active"));
});

// Close menu after choosing a link, or when pressing Escape
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        setMenu(false);
    });
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
});

// Highlight the nav link of the section currently in view
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            navItems.forEach(function (link) {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) {
        observer.observe(section);
    });
}