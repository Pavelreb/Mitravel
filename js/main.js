// Swiper

const swiperIntro = new Swiper('.intro-swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    allowTouchMove: true,

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

const swiperVideo = new Swiper('.video-swiper', {
    // Optional parameters
    direction: 'horizontal',
    slidesPerView: 'auto',
    loop: true,
    centeredSlides: true,
    spaceBetween: 105,
    allowTouchMove: true,
    grabCursor: true,
    effect: "coverflow",

    breakpoints: {
        // when window width is >= 320px
        768: {
          spaceBetween: 25
        },
        // when window width is >= 992px
        992: {
          spaceBetween: 75
        },
        // when window width is >= 1200px
        1201: {
          spaceBetween: 105
        },
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

// Menu

const body = document.body;
const site = document.querySelector(".site-container");
const menu = document.querySelector(".menu");
const menuBtn = document.querySelector(".btn-menu");
const menuCloseBtn = document.querySelector(".menu-close-btn");

function openMenu() {
    body.classList.add("no-scroll");
    site.classList.add("overlap");
    menu.classList.add("activ-menu");
}

function closeMenu() {
    body.classList.remove("no-scroll");
    site.classList.remove("overlap");
    menu.classList.remove("activ-menu");
}

menuBtn.addEventListener("click", openMenu);
menuCloseBtn.addEventListener("click", closeMenu);

// Close menu by click on the dimmed area
site.addEventListener("click", (e) => {
    if (site.classList.contains("overlap") && e.target === site) {
        closeMenu();
    }
});

// Video players — initialize Video.js on EVERY .video-js element

const players = [];
document.querySelectorAll(".video-js").forEach((el) => {
    players.push(videojs(el));
});

// Modals

const btnPlay = document.querySelectorAll(".btn-play");
const modalOverlay = document.querySelector(".modal-overlay");
const modals = document.querySelectorAll(".modal");
const modalCloseBtn = document.querySelector(".modal-close");

function closeModals() {
    modalOverlay.classList.remove("modal-overlay--visible");
    modals.forEach((el) => {
        el.classList.remove("modal--visible");
    });
    // Stop playback so the sound does not continue in background
    players.forEach((player) => {
        if (player && !player.paused()) {
            player.pause();
        }
    });
}

btnPlay.forEach((el) => {
    el.addEventListener("click", (e) => {
        let path = e.currentTarget.getAttribute("data-path");
        modals.forEach((el) => {
            el.classList.remove("modal--visible");
        });
        modalOverlay.classList.add("modal-overlay--visible");
        document.querySelector(`[data-target="${path}"]`).classList.add("modal--visible");
    });
});

modalCloseBtn.addEventListener("click", closeModals);

modalOverlay.addEventListener("click", (e) => {
    if (e.target == modalOverlay) {
        closeModals();
    }
});

// Esc closes menu and modals

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (modalOverlay.classList.contains("modal-overlay--visible")) {
            closeModals();
        }
        if (menu.classList.contains("activ-menu")) {
            closeMenu();
        }
    }
});

// ============================================================
// Wow effects
// ============================================================

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
    // --- Появление секций при скролле (класс .reveal добавляется только здесь,
    //     поэтому без JS контент никогда не остаётся скрытым) ---
    const revealTargets = [
        [".become-title", 0],
        [".become-item", 0.12],
        [".featured-stories-main-stories", 0],
        [".featured-stories-item", 0.1],
        [".featured-videos-title", 0],
        [".featured-videos-title-desc", 0.1],
        [".video-swiper", 0],
        [".sing-up-content", 0],
        [".sign-up-form", 0.15],
        [".inspirations-title", 0],
        [".inspirations-desc", 0.1],
        [".inspirations-item", 0.08],
        [".footer-colomns", 0.1],
    ];

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach(([selector, step]) => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.classList.add("reveal");
            el.style.setProperty("--reveal-delay", (i * step).toFixed(2) + "s");
            revealObserver.observe(el);
        });
    });

    // --- Лёгкий параллакс фоновых изображений ---
    const parallaxEls = [
        { el: document.querySelector(".intro"), speed: 0.12 },
        { el: document.querySelector(".featured-stories"), speed: 0.18 },
    ].filter((item) => item.el);

    let parallaxTicking = false;

    function updateParallax() {
        const vh = window.innerHeight;
        parallaxEls.forEach(({ el, speed }) => {
            const rect = el.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < vh) {
                const raw = (rect.top + rect.height / 2 - vh / 2) * speed;
                const offset = Math.max(-140, Math.min(140, raw));
                el.style.backgroundPosition = `center calc(50% + ${offset.toFixed(1)}px)`;
            }
        });
        parallaxTicking = false;
    }

    window.addEventListener("scroll", () => {
        if (!parallaxTicking) {
            requestAnimationFrame(updateParallax);
            parallaxTicking = true;
        }
    }, { passive: true });

    updateParallax();
}

// --- Плавный скролл к секциям из меню (меню закрывается перед прокруткой) ---
document.querySelectorAll('.menu a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (id && id.length > 1 && id !== "#!") {
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                closeMenu();
                target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            }
        }
    });
});

// --- Плавающие кнопки: бургер и «наверх» ---
const floatBurger = document.querySelector(".float-burger");
const scrollTopBtn = document.querySelector(".scroll-top");

function updateFloatButtons() {
    const y = window.scrollY;
    floatBurger.classList.toggle("visible", y > 400);
    scrollTopBtn.classList.toggle("visible", y > 700);
}

window.addEventListener("scroll", updateFloatButtons, { passive: true });
updateFloatButtons();

floatBurger.addEventListener("click", openMenu);

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
});

// --- Заглушки ссылок (href="#!") не дёргают страницу и не портят URL ---
document.querySelectorAll('a[href="#!"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
    });
});
