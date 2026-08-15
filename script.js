// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const thankYou = document.getElementById("thankYou");
const newMessage = document.getElementById("newMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Basic validation

    if (name === "" ||
        email === "" ||
        service === "" ||
        message === "") {

        alert("Please fill in all the fields.");
        return;
    }

    // Email validation

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
        return;
    }

    // Hide form

    contactForm.style.display = "none";

    // Show thank you message

    thankYou.style.display = "block";

    // Reset form

    contactForm.reset();

});


// =========================
// SEND ANOTHER MESSAGE
// =========================

newMessage.addEventListener("click", function () {

    thankYou.style.display = "none";

    contactForm.style.display = "block";

});


// =========================
// NAVBAR CLOSE ON MOBILE
// =========================

const navLinks =
    document.querySelectorAll(".nav-link");

const navbarCollapse =
    document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarCollapse.classList.contains("show")) {

            const bsCollapse =
                bootstrap.Collapse.getInstance(navbarCollapse);

            if (bsCollapse) {
                bsCollapse.hide();
            }

        }

    });

});


// =========================
// IMAGE CLICK EFFECT
// =========================

const portfolioImages =
    document.querySelectorAll(".portfolio-img");

portfolioImages.forEach(function (image) {

    image.addEventListener("click", function () {

        window.open(this.src, "_blank");

    });

});