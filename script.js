// Navbar background change on scroll
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    navbar.style.background = window.scrollY > 50 
        ? "rgba(0,0,0,0.6)" 
        : "rgba(255,255,255,0.15)";
});

// Fade animation for sections
const sections = document.querySelectorAll(".fadeSection");

function showSections() {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (top < screenHeight - 100) {
            sec.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showSections);
showSections();
