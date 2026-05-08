
// STICKY HEADER
window.addEventListener("scroll", function () {
    let header = document.querySelector(".sticky-header");

    if (header) {
        if (window.scrollY > 100) {
            header.classList.add("active");
        } else {
            header.classList.remove("active");
        }
    }
});

// MOBILE MENU
const toggler = document.querySelector(".mobile-nav-toggler");
const mobileMenu = document.querySelector(".mobile-menu");
const backdrop = document.querySelector(".menu-backdrop");
const closeBtn = document.querySelector(".close-btn");

if (toggler && mobileMenu && backdrop) {
    toggler.onclick = () => {
        mobileMenu.classList.add("active");
        backdrop.classList.add("active");
    };
}

if (closeBtn && mobileMenu && backdrop) {
    closeBtn.onclick = () => {
        mobileMenu.classList.remove("active");
        backdrop.classList.remove("active");
    };
}

if (backdrop && mobileMenu) {
    backdrop.onclick = () => {
        mobileMenu.classList.remove("active");
        backdrop.classList.remove("active");
    };
}


document.addEventListener("DOMContentLoaded", function () {

    let slides = document.querySelectorAll(".slide");
    let nextBtn = document.querySelector(".next");
    let prevBtn = document.querySelector(".prev");

    let index = 0;
    let autoSlide; // 🔥 store interval

    function showSlide(i) {
        if (slides.length > 0) {
            slides.forEach(slide => slide.classList.remove("active"));
            slides[i].classList.add("active");
        }
    }

    function nextSlide() {
        if (slides.length > 0) {
            index = (index + 1) % slides.length;
            showSlide(index);
        }
    }

    function prevSlide() {
        if (slides.length > 0) {
            index = (index - 1 + slides.length) % slides.length;
            showSlide(index);
        }
    }

    /* 🔥 AUTO SLIDE FUNCTION */
    function startAutoSlide() {
        if (slides.length > 0) {
            autoSlide = setInterval(nextSlide, 3000); // 1 sec
        }
    }

    function resetAutoSlide() {
        clearInterval(autoSlide); // stop old
        startAutoSlide();         // start new
    }

    /* BUTTON CLICK */
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            nextSlide();
            resetAutoSlide(); // 🔥 reset timer
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            resetAutoSlide(); // 🔥 reset timer
        });
    }

    /* START AUTO */
    startAutoSlide();

});

window.addEventListener("scroll", function () {
    let header = document.querySelector(".header");

    if (header) {
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    }
});