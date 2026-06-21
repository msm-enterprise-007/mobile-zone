/* ==========================
   MOBILE MENU
========================== */

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

/* ==========================
   CLOSE MENU ON LINK CLICK
========================== */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

/* ==========================
   SCROLL ANIMATION
========================== */

const sections = document.querySelectorAll(".section");

function revealSections() {

    sections.forEach(section => {

        const top =
            section.getBoundingClientRect().top;

        const trigger =
            window.innerHeight * 0.85;

        if (top < trigger) {
            section.classList.add("show");
        }

    });

}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();

/* ==========================
   TESTIMONIAL SLIDER
========================== */

const testimonials = [

    {
        image: "images/client1.jpg",
        name: "Jean D.",
        text:
        "Excellent service et produits authentiques."
    },

    {
        image: "images/client2.jpg",
        name: "Marie K.",
        text:
        "Livraison rapide et équipe très professionnelle."
    },

    {
        image: "images/client3.jpg",
        name: "Patrick S.",
        text:
        "Les meilleurs prix que j'ai trouvés au Bénin."
    }

];

const testimonial =
    document.querySelector(".testimonial");

let current = 0;

function showTestimonial(index) {

    testimonial.innerHTML = `

        <img
            src="${testimonials[index].image}"
            alt="${testimonials[index].name}"
        >

        <h3>
            ${testimonials[index].name}
        </h3>

        <p>
            ${testimonials[index].text}
        </p>

    `;

}

showTestimonial(current);

setInterval(() => {

    current++;

    if (current >= testimonials.length) {
        current = 0;
    }

    showTestimonial(current);

}, 4000);

/* ==========================
   DARK MODE
========================== */

const themeBtn =
    document.getElementById("theme-btn");

const themeIcon =
    themeBtn.querySelector("i");

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (
        document.body.classList.contains(
            "dark"
        )
    ) {

        themeIcon.classList.remove(
            "fa-moon"
        );

        themeIcon.classList.add(
            "fa-sun"
        );

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        themeIcon.classList.remove(
            "fa-sun"
        );

        themeIcon.classList.add(
            "fa-moon"
        );

        localStorage.setItem(
            "theme",
            "light"
        );

    }

});

/* ==========================
   ACTIVE NAV LINK
========================== */

const navLinks =
    document.querySelectorAll(".navbar a");

window.addEventListener(
    "scroll",
    () => {

        let currentSection = "";

        document
            .querySelectorAll("section")
            .forEach(section => {

                const sectionTop =
                    section.offsetTop - 150;

                if (
                    pageYOffset >= sectionTop
                ) {
                    currentSection =
                        section.getAttribute("id");
                }

            });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {
                link.classList.add("active");
            }

        });

    }
);

/* ==========================
   HEADER SHADOW
========================== */

const header =
    document.querySelector("header");

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 80) {

            header.style.boxShadow =
                "0 10px 35px rgba(0,0,0,.08)";

        } else {

            header.style.boxShadow =
                "0 5px 30px rgba(0,0,0,.05)";

        }

    }
);