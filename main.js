'use strict';

/* -------------------------------------------
   Nav — scroll shadow
------------------------------------------- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* -------------------------------------------
   Mobile menu
------------------------------------------- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobile);
});

function closeMobile() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
}

/* -------------------------------------------
   Booking modal
------------------------------------------- */
const modalOverlay   = document.getElementById('modalOverlay');
const bookingForm    = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');

['openBooking','openBookingMobile','heroBooking'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openModal);
});

document.getElementById('closeModal').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

function openModal() {
    closeMobile();
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    bookingForm.style.display = 'none';
    bookingSuccess.style.display = 'block';
    setTimeout(() => {
        closeModal();
        setTimeout(() => {
            bookingForm.style.display = '';
            bookingSuccess.style.display = 'none';
            bookingForm.reset();
        }, 400);
    }, 2800);
});

/* -------------------------------------------
   Gallery data — photos per category
------------------------------------------- */
const BASE = 'https://images.unsplash.com/';
const PICSUM = 'https://picsum.photos/seed/';

const galleryData = {
    rukava: {
        name: 'Рукава',
        photos: [
            'Рукав.jpg',
            BASE + 'photo-1559925393-8be0ec4767c8?w=900&q=80',
            PICSUM + 'rk1/900/675',
            PICSUM + 'rk2/900/675',
            PICSUM + 'rk3/900/675',
            PICSUM + 'rk4/900/675',
        ]
    },
    noga: {
        name: 'Нога',
        photos: [
            'Нога.jpg',
            BASE + 'photo-1576872381149-7847515ce5d8?w=900&q=80',
            PICSUM + 'ng1/900/675',
            PICSUM + 'ng2/900/675',
            PICSUM + 'ng3/900/675',
            PICSUM + 'ng4/900/675',
        ]
    },
    spyna: {
        name: 'Спина',
        photos: [
            'Спина.jpg',
            BASE + 'photo-1560707303-4e980ce876ad?w=900&q=80',
            PICSUM + 'sp1/900/675',
            PICSUM + 'sp2/900/675',
            PICSUM + 'sp3/900/675',
        ]
    },
    color: {
        name: 'Кольорові',
        photos: [
            'кольор.jpg',
            PICSUM + 'cl1/900/675',
            PICSUM + 'cl2/900/675',
            PICSUM + 'cl3/900/675',
            PICSUM + 'cl4/900/675',
        ]
    },
};

/* -------------------------------------------
   Gallery modal
------------------------------------------- */
const galleryModal = document.getElementById('galleryModal');
const galleryGrid  = document.getElementById('galleryGrid');
const galleryTitle = document.getElementById('galleryTitle');
const galleryLabel = document.getElementById('galleryLabel');

let currentPhotos = [];

function openGalleryModal(cat) {
    const data = galleryData[cat] || galleryData.all;

    galleryLabel.textContent = data.photos.length + ' робіт';
    galleryTitle.textContent = data.name;
    currentPhotos = data.photos;

    galleryGrid.innerHTML = data.photos.map((src, i) =>
        `<div class="gallery-photo" data-index="${i}" role="button" tabindex="0" aria-label="Відкрити фото ${i + 1}">
            <img src="${src}" alt="${data.name} — робота ${i + 1}" loading="lazy">
        </div>`
    ).join('');

    galleryGrid.querySelectorAll('.gallery-photo').forEach(el => {
        el.addEventListener('click', () => openLightbox(parseInt(el.dataset.index)));
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter') openLightbox(parseInt(el.dataset.index));
        });
    });

    galleryModal.classList.add('open');
    galleryModal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
}

/* Кліки на картки категорій */
document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => openGalleryModal(card.dataset.category));
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter') openGalleryModal(card.dataset.category);
    });
});

document.getElementById('closeGallery').addEventListener('click', closeGallery);

galleryModal.addEventListener('click', e => {
    if (e.target === galleryModal) closeGallery();
});

function closeGallery() {
    galleryModal.classList.remove('open');
    document.body.style.overflow = '';
}

/* -------------------------------------------
   Lightbox
------------------------------------------- */
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxCounter = document.getElementById('lightboxCounter');
let lightboxIndex     = 0;

function openLightbox(index) {
    lightboxIndex = index;
    showLightboxPhoto();
    lightbox.classList.add('open');
}

function showLightboxPhoto() {
    lightboxImg.classList.add('loading');
    lightboxImg.src = '';
    const img = new Image();
    img.onload = () => {
        lightboxImg.src = currentPhotos[lightboxIndex];
        lightboxImg.classList.remove('loading');
    };
    img.src = currentPhotos[lightboxIndex];
    lightboxCounter.textContent = (lightboxIndex + 1) + ' / ' + currentPhotos.length;
}

document.getElementById('closeLightbox').addEventListener('click', () => {
    lightbox.classList.remove('open');
});

document.getElementById('lightboxPrev').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + currentPhotos.length) % currentPhotos.length;
    showLightboxPhoto();
});

document.getElementById('lightboxNext').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % currentPhotos.length;
    showLightboxPhoto();
});

lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.classList.remove('open');
});

/* -------------------------------------------
   Keyboard navigation
------------------------------------------- */
document.addEventListener('keydown', e => {
    if (lightbox.classList.contains('open')) {
        if (e.key === 'ArrowLeft')  document.getElementById('lightboxPrev').click();
        if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
        if (e.key === 'Escape')     lightbox.classList.remove('open');
        return;
    }
    if (galleryModal.classList.contains('open') && e.key === 'Escape') closeGallery();
    if (modalOverlay.classList.contains('open')  && e.key === 'Escape') closeModal();
});

/* -------------------------------------------
   Price estimator — sliders
------------------------------------------- */
const sizeRange   = document.getElementById('sizeRange');
const sizeValueEl = document.getElementById('sizeValue');
const priceEl     = document.getElementById('estimatePrice');
const sessionsEl  = document.getElementById('estimateSessions');

function updateEstimate() {
    const size     = parseInt(sizeRange.value, 10);
    sizeValueEl.textContent = size + ' см';
    const price    = Math.round((size * 300 + 500) / 100) * 100;
    const sessions = Math.max(1, Math.round(size / 15));
    priceEl.textContent    = '₴ ' + price.toLocaleString('uk-UA') + '+';
    sessionsEl.textContent = sessions;
}

if (sizeRange) sizeRange.addEventListener('input', updateEstimate);
updateEstimate();


/* -------------------------------------------
   Scroll reveal
------------------------------------------- */
const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.cat-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`;
    revealObs.observe(el);
});

document.querySelectorAll('.care__card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 100}ms`;
    revealObs.observe(el);
});

document.querySelectorAll('.review-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 100}ms`;
    revealObs.observe(el);
});

/* -------------------------------------------
   Stats counter animation
------------------------------------------- */
function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

const statsObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat__num').forEach(animateCount);
            statsObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObs.observe(statsBar);

/* -------------------------------------------
   FAQ accordion
------------------------------------------- */
document.querySelectorAll('.faq__item').forEach(item => {
    item.querySelector('.faq__q').addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq__item.open').forEach(o => o.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
    });
});

/* -------------------------------------------
   Floating Telegram button
------------------------------------------- */
const tgFloat = document.getElementById('tgFloat');
if (tgFloat) {
    const showAfter = document.getElementById('hero');
    const floatObs = new IntersectionObserver(entries => {
        tgFloat.classList.toggle('visible', !entries[0].isIntersecting);
    }, { threshold: 0 });
    if (showAfter) floatObs.observe(showAfter);
}

/* -------------------------------------------
   Try-On Tool
------------------------------------------- */
const tryonDesigns = [
    {
        id: 'rose', name: 'Троянда',
        svg: `<svg viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#111" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"><path d="M40 42 C34 34 22 32 18 40 C14 48 22 58 32 56 C38 54 42 48 40 42Z"/><path d="M40 42 C46 34 58 32 62 40 C66 48 58 58 48 56 C42 54 38 48 40 42Z"/><path d="M40 42 C36 50 34 62 40 68 C46 74 56 70 58 62 C60 54 48 48 40 42Z"/><path d="M40 42 C44 50 46 62 40 68 C34 74 24 70 22 62 C20 54 32 48 40 42Z"/><path d="M40 42 C38 36 40 28 40 24 C42 28 42 36 40 42Z"/><path d="M40 46 C38 50 38 54 40 56"/><path d="M40 46 C42 50 42 54 40 56"/><line x1="40" y1="64" x2="38" y2="108"/><path d="M39 82 C30 76 24 80 27 88 C30 96 39 91 39 85"/><path d="M38 95 C46 90 51 94 49 101"/></g></svg>`
    },
    {
        id: 'moon', name: 'Місяць',
        svg: `<svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#111" stroke-width="0.9" stroke-linecap="round"><path d="M44 15 C22 20 14 44 22 64 C30 84 54 92 70 78 C52 82 34 70 30 52 C26 34 36 18 44 15Z"/><line x1="58" y1="18" x2="58" y2="24"/><line x1="55" y1="21" x2="61" y2="21"/><line x1="68" y1="36" x2="68" y2="42"/><line x1="65" y1="39" x2="71" y2="39"/><circle cx="62" cy="28" r="1.5" fill="#111"/><circle cx="72" cy="50" r="1" fill="#111"/><circle cx="52" cy="12" r="1" fill="#111"/></g></svg>`
    },
    {
        id: 'snake', name: 'Змія',
        svg: `<svg viewBox="0 0 60 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#111" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"><path d="M30 112 C10 102 8 82 22 72 C36 62 48 52 40 38 C32 24 16 26 18 38"/><path d="M30 112 C50 102 52 82 38 72 C24 62 12 52 20 38 C28 24 44 26 42 38"/><path d="M18 38 C14 30 16 20 24 17 C32 14 42 18 42 28 C42 36 36 40 30 38 C24 36 18 38 18 38Z"/><circle cx="26" cy="26" r="2" fill="#111"/><path d="M16 34 L10 30 M10 30 L7 26 M10 30 L8 34"/></g></svg>`
    },
    {
        id: 'geo', name: 'Геометрія',
        svg: `<svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#111" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="45,8 82,72 8,72"/><polyline points="24,72 45,40 66,72"/><circle cx="45" cy="50" r="8"/><line x1="14" y1="62" x2="76" y2="62"/><circle cx="45" cy="8" r="2" fill="#111"/><circle cx="82" cy="72" r="2" fill="#111"/><circle cx="8" cy="72" r="2" fill="#111"/></g></svg>`
    },
    {
        id: 'lotus', name: 'Лотос',
        svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#111" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"><path d="M40 62 C34 52 32 36 40 22 C48 36 46 52 40 62Z"/><path d="M40 62 C30 54 22 40 26 26 C34 32 38 48 40 62Z"/><path d="M40 62 C24 56 14 42 18 26 C26 30 36 46 40 62Z"/><path d="M40 62 C50 54 58 40 54 26 C46 32 42 48 40 62Z"/><path d="M40 62 C56 56 66 42 62 26 C54 30 44 46 40 62Z"/><path d="M18 66 Q40 70 62 66"/><path d="M22 70 Q40 74 58 70"/></g></svg>`
    },
    {
        id: 'arrow', name: 'Стрілка',
        svg: `<svg viewBox="0 0 50 120" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#111" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"><line x1="25" y1="108" x2="25" y2="28"/><polyline points="15,48 25,28 35,48"/><path d="M25 78 C17 76 12 68 16 64"/><path d="M25 78 C33 76 38 68 34 64"/><path d="M25 90 C17 88 12 80 16 76"/><path d="M25 90 C33 88 38 80 34 76"/><line x1="21" y1="100" x2="29" y2="100"/><line x1="21" y1="106" x2="29" y2="106"/></g></svg>`
    },
];

const tryonModal   = document.getElementById('tryonModal');
const tryonTattoo  = document.getElementById('tryonTattoo');
const tryonPhotoWrap = document.getElementById('tryonPhotoWrap');
const tryonPhoto   = document.getElementById('tryonPhoto');
const tatSizeEl    = document.getElementById('tatSize');
const tatOpacEl    = document.getElementById('tatOpacity');
const tryonSizeVal = document.getElementById('tryonSizeVal');
const tryonOpacVal = document.getElementById('tryonOpacVal');

let tatW = 150, tatOpacity = 0.85;
let isDraggingTat = false, dragOffX = 0, dragOffY = 0;

document.getElementById('openTryon').addEventListener('click', () => {
    tryonModal.classList.add('open');
    document.body.style.overflow = 'hidden';
});
document.getElementById('closeTryon').addEventListener('click', closeTryon);
tryonModal.addEventListener('click', e => { if (e.target === tryonModal) closeTryon(); });
function closeTryon() {
    tryonModal.classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('photoUpload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { tryonPhoto.src = ev.target.result; };
    reader.readAsDataURL(file);
});

function applyDesign(design) {
    tryonTattoo.innerHTML = design.svg;
    tryonTattoo.style.display = 'block';
    tryonTattoo.style.width = tatW + 'px';
    tryonTattoo.style.opacity = tatOpacity;
    const wrap = tryonPhotoWrap.getBoundingClientRect();
    const ph   = tryonPhoto.getBoundingClientRect();
    tryonTattoo.style.left = ((ph.width - tatW) / 2) + 'px';
    tryonTattoo.style.top  = (ph.height * 0.3) + 'px';
}

const designGrid = document.getElementById('tryonDesigns');
tryonDesigns.forEach(d => {
    const btn = document.createElement('button');
    btn.className = 'tryon__thumb';
    btn.innerHTML = d.svg + `<span class="label">${d.name}</span>`;
    btn.addEventListener('click', () => {
        designGrid.querySelectorAll('.tryon__thumb').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyDesign(d);
    });
    designGrid.appendChild(btn);
});

tryonTattoo.addEventListener('pointerdown', e => {
    isDraggingTat = true;
    tryonTattoo.setPointerCapture(e.pointerId);
    const rect = tryonTattoo.getBoundingClientRect();
    dragOffX = e.clientX - rect.left;
    dragOffY = e.clientY - rect.top;
    e.preventDefault();
});
document.addEventListener('pointermove', e => {
    if (!isDraggingTat) return;
    const wrapRect = tryonPhoto.getBoundingClientRect();
    const photoRect = tryonPhotoWrap.getBoundingClientRect();
    const x = e.clientX - photoRect.left - dragOffX;
    const y = e.clientY - photoRect.top  - dragOffY;
    tryonTattoo.style.left = x + 'px';
    tryonTattoo.style.top  = y + 'px';
});
document.addEventListener('pointerup', () => { isDraggingTat = false; });

tatSizeEl.addEventListener('input', () => {
    tatW = parseInt(tatSizeEl.value);
    tryonTattoo.style.width = tatW + 'px';
    tryonSizeVal.textContent = tatW;
});
tatOpacEl.addEventListener('input', () => {
    tatOpacity = parseInt(tatOpacEl.value) / 100;
    tryonTattoo.style.opacity = tatOpacity;
    tryonOpacVal.textContent = parseInt(tatOpacEl.value) + '%';
});

document.addEventListener('keydown', e => {
    if (tryonModal.classList.contains('open') && e.key === 'Escape') closeTryon();
});
