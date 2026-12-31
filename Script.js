
// =====================================
// SHAURY CREATIVE STUDIO
// PREMIUM JAVASCRIPT
// =====================================

console.log("Welcome to Shaury Creative Studio!");

// Website Loading
window.addEventListener("load", function() {
    console.log("Shaury Creative Studio loaded successfully!");

    document.body.classList.add("loaded");
});

// Smooth Navigation
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(event) {

        const href = this.getAttribute("href");

        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

// Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        const name = this.querySelector('[name="name"]');
        const email = this.querySelector('[name="email"]');
        const message = this.querySelector('[name="message"]');

        if (!name.value.trim() ||
            !email.value.trim() ||
            !message.value.trim()) {

            event.preventDefault();

            alert("Please fill in all the fields.");

            return;
        }

        alert("Thank you for contacting Shaury Creative Studio!");

        // Form will continue to submit normally.
    });

}

// Console Branding
console.log("SCS | Creativity • Quality • Innovation");
