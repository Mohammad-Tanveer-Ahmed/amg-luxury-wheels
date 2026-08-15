// =============================
// PREMIUM MOBILE MENU
// =============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

menuToggle.addEventListener("click",()=>{

navLinks.classList.toggle("active");

menuToggle.textContent=

navLinks.classList.contains("active")

? "✕"

: "☰";

});

}

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

if(navLinks){

navLinks.classList.remove("active");

}

if(menuToggle){

menuToggle.textContent="☰";

}

});

});
// ==========================================
// SCROLL TO TOP
// ==========================================

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            scrollTopBtn.classList.add("show");

        } else {

            scrollTopBtn.classList.remove("show");

        }

    });

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
// ==========================================
// HEADER SHADOW ON SCROLL
// ==========================================

const header = document.querySelector(".header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 30) {

            header.style.boxShadow = "0 12px 35px rgba(0,0,0,.08)";
            header.style.background = "rgba(255,255,255,.96)";

        } else {

            header.style.boxShadow = "none";
            header.style.background = "rgba(255,255,255,.92)";

        }

    });

}
// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(
    ".hero, .section-title, .car-card, .why-card, .action-card, .contact-cta, footer"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            element.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();