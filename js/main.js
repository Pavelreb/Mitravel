// Swiper

const swiperIntro = new Swiper('.intro-swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    allowTouchMove: false,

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
