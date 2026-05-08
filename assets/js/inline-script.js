// Flip Card Click Support for Academics Cards
document.querySelectorAll('.academics-card').forEach(card => {
    card.addEventListener('click', function (e) {
        // Prevent flip if clicking a link or a button
        if (e.target.closest('a') || e.target.closest('button')) {
            return;
        }
        this.classList.toggle('flipped');
    });
});

// Initialize Testimonial Carousel (2-Item Display)
$(document).ready(function () {
    if ($('.testimonial-carousel').length) {
        $('.testimonial-carousel').owlCarousel({
            loop: true,
            margin: 50,
            nav: false,
            dots: true,
            smartSpeed: 1000,
            autoplay: true,
            autoplayTimeout: 5000,
            slideBy: 2,
            responsive: {
                0: { items: 1, slideBy: 1 },
                768: { items: 2, slideBy: 2 },
                1024: { items: 2, slideBy: 2 }
            }
        });
    }
});

// Scroll Progress Logic
$(window).on('scroll', function () {
    var scrollPos = $(window).scrollTop();
    var docHeight = $(document).height();
    var winHeight = $(window).height();
    var scrollPercent = (scrollPos / (docHeight - winHeight)) * 100;
    var roundedPercent = Math.round(scrollPercent);

    // Update percentage text
    $('.scroll-top-percentage').text(roundedPercent + '%');

    // Update SVG progress
    var progressPath = document.querySelector('.scroll-top-inner path');
    if (progressPath) {
        var pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 150ms linear';
        progressPath.style.strokeDashoffset = pathLength - (scrollPercent * pathLength / 100);
    }

    // Show/Hide Button
    if (scrollPos > 150) {
        $('.scroll-to-top').addClass('scroll-top-active');
    } else {
        $('.scroll-to-top').removeClass('scroll-top-active');
    }
});

// Click to scroll top
$('.scroll-to-top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 1000);
    return false;
});

// Mobile navigation toggler
document.querySelector('.mobile-nav-toggler').onclick = function () {
    document.querySelector('.menu-area').classList.toggle('active');
};
