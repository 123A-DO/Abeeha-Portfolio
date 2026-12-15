
// =========================================
// PORTFOLIO JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Smooth Scrolling
    const navigationLinks = document.querySelectorAll(
        'nav a[href^="#"], .btn[href^="#"]'
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // 2. Active Navigation Highlight
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav a[href^='#']");

    function updateActiveNavigation() {
        let currentSection = "";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 130;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    // 3. Contact Form Validation
    const contactForm = document.querySelector(".contact-form form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = contactForm.querySelector(
                'input[name="name"]'
            ).value.trim();

            const email = contactForm.querySelector(
                'input[name="email"]'
            ).value.trim();

            const message = contactForm.querySelector(
                'textarea[name="message"]'
            ).value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            alert(
                "Thank you, " + name +
                "! Your message has been sent successfully."
            );

            contactForm.reset();
        });
    }


    // 4. Automatic Footer Year
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " Abeeha Panwar. All rights reserved.";
    }


    // 5. Welcome Message in Console
    console.log("Welcome to Abeeha Panwar's Portfolio!");

});
