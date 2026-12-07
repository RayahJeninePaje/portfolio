document.getElementById("year").textContent = new Date().getFullYear();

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

const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        setMenu(false);
    });
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
});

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

document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const text = btn.getAttribute("data-copy");
        navigator.clipboard.writeText(text).then(function () {
            const original = btn.textContent;
            btn.textContent = "Copied!";
            setTimeout(function () {
                btn.textContent = original;
            }, 1800);
        });
    });
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const message = document.getElementById("senderMessage").value.trim();

        const subject = encodeURIComponent("Portfolio Inquiry from " + name);
        const body = encodeURIComponent(
            "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
        );

        window.location.href = "mailto:rayahpaje7@gmail.com?subject=" + subject + "&body=" + body;
    });
}