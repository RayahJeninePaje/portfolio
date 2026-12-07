// Copy email / phone buttons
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

// Quick message form -> opens email draft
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