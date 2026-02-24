const scrollBox = document.querySelector('.offers__scroll');
const btnLeft = document.querySelector('.offers__nav--left');
const btnRight = document.querySelector('.offers__nav--right');

function smoothScroll(container, distance, duration) {
    let start = container.scrollLeft;
    let currentTime = 0;
    const increment = 16;

    const animateScroll = function() {
        currentTime += increment;
        const ease = easeOutCubic(currentTime, start, distance, duration);
        container.scrollLeft = ease;

        if (currentTime < duration) {
            requestAnimationFrame(animateScroll);
        }
    };

    function easeOutCubic(t, b, c, d) {
        t /= d;
        t--;
        return c * (t * t * t + 1) + b;
    }

    animateScroll();
}

btnRight.addEventListener("click", () => {
    smoothScroll(scrollBox, 900, 600);
});

btnLeft.addEventListener("click", () => {
    smoothScroll(scrollBox, -900, 600);
});

// -----------------------------------
document.querySelectorAll('.faq-card').forEach(card => {
    card.addEventListener('click', () => {

        document.querySelectorAll('.faq-card').forEach(c => {
            if (c !== card) c.classList.remove('active');
        });

        card.classList.toggle('active');
    });
});


// -------------------------
const burger = document.getElementById("luxBurger");
const menu = document.getElementById("luxMenu");
const closeBtn = document.getElementById("luxMenuClose");
const overlay = document.getElementById("luxOverlay");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    menu.classList.toggle("active");
    overlay.classList.toggle("active");
});

closeBtn.addEventListener("click", () => {
    burger.classList.remove("active");
    menu.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
    burger.classList.remove("active");
    menu.classList.remove("active");
    overlay.classList.remove("active");
});



// ------------------------
if (!localStorage.getItem("cookieConsent")) {
    setTimeout(() => {
        document.getElementById("cookieBanner").classList.add("show");
    }, 600);
}

document.getElementById("cookieAccept").addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "accepted");
    document.getElementById("cookieBanner").classList.remove("show");
});

document.getElementById("cookieDecline").addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "declined");
    document.getElementById("cookieBanner").classList.remove("show");
});

// ------------------------

