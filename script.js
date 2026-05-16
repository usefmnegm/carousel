const slidesData = [
    { 
        id: 1, 
        src: "images/intricate-explorer-yPXr1TdNL-U-unsplash.jpg", 
        title: "Mountains", 
        desc: "The golden hour light over the peaks of the Swiss Alps", 
        badge: "Natural Landscapes" 
    },
    { 
        id: 2, 
        src: "images/alex-knight-DpPutJwgyW8-unsplash.jpg", 
        title: "Tokyo under the rain", 
        desc: "Neon streets reflecting the rain at night", 
        badge: "City" 
    },
    { 
        id: 3, 
        src: "images/wolfgang-hasselmann-L4VxDFJmaOM-unsplash.jpg", 
        title: "Desert Dunes", 
        desc: "Golden sand dunes in the Namib Desert", 
        badge: "Desert" 
    },
    { 
        id: 4, 
        src: "images/nate-johnston-iJRtazcooJI-unsplash.jpg", 
        title: "Santorini Waters", 
        desc: "Crystal clear waters meeting volcanic rocks", 
        badge: "Sea" 
    },
    { 
        id: 5, 
        src: "images/adrian-rudzki-RTESDadqR9I-unsplash.jpg", 
        title: "Ancient Forest", 
        desc: "Ancient giant trees reaching towards the sky", 
        badge: "Forests" 
    }
];

let currentIndex = 0;
let autoplayInterval = null;
let progressInterval = null;
let isPlaying = true;
const autoplayDuration = 5000;

const slidesContainer = document.getElementById('slides-container');
const dotsContainer = document.getElementById('dots');
const progressBar = document.getElementById('progress');
const slideTitle = document.getElementById('slide-title');
const slideDesc = document.getElementById('slide-desc');
const slideBadge = document.getElementById('slide-badge');
const counterEl = document.getElementById('counter');
const slideContent = document.getElementById('slide-content');
const carousel = document.getElementById('carousel');

let touchStartX = 0;
let touchEndX = 0;
const minSwipeDistance = 50;

function initCarousel() {
    slidesContainer.innerHTML = '';
    dotsContainer.innerHTML = '';

    slidesData.forEach((slide, index) => {
        const slideEl = document.createElement('div');
        slideEl.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slideEl.style.backgroundImage = `url('${slide.src}')`;
        slidesContainer.appendChild(slideEl);

        const dot = document.createElement('button');
        dot.className = `dot w-3 h-3 rounded-full border border-white/30 ${index === 0 ? 'bg-yellow-400 w-8' : 'bg-white/60'}`;
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });

    updateContent();
    startAutoplay();
}

function updateSlidesPosition() {
    document.querySelectorAll('.carousel-slide').forEach((slide, i) => {
        slide.classList.toggle('active', i === currentIndex);
    });
}

function updateDots() {
    document.querySelectorAll('#dots button').forEach((dot, i) => {
        dot.classList.toggle('bg-yellow-400', i === currentIndex);
        dot.classList.toggle('w-8', i === currentIndex);
        dot.classList.toggle('bg-white/60', i !== currentIndex);
    });
}

function updateContent() {
    const slide = slidesData[currentIndex] || slidesData[0];
    slideContent.style.opacity = 0;

    setTimeout(() => {
        slideBadge.textContent = slide.badge;
        slideTitle.textContent = slide.title;
        slideDesc.textContent = slide.desc;
        slideContent.style.opacity = 1;
        counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slidesData.length).padStart(2, '0')}`;
    }, 200);
}

function goToSlide(index) {
    currentIndex = index;
    updateSlidesPosition();
    updateDots();
    updateContent();
    resetProgress();
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slidesData.length;
    updateSlidesPosition();
    updateDots();
    updateContent();
    resetProgress();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slidesData.length) % slidesData.length;
    updateSlidesPosition();
    updateDots();
    updateContent();
    resetProgress();
}

function resetProgress() {
    progressBar.style.width = '0%';
    if (isPlaying) startProgress();
}

function startProgress() {
    clearInterval(progressInterval);
    progressInterval = setInterval(() => {
        let w = parseFloat(progressBar.style.width) || 0;
        const nextWidth = Math.min(w + 2, 100);
        progressBar.style.width = `${nextWidth}%`;
        if (nextWidth >= 100) clearInterval(progressInterval);
    }, autoplayDuration / 50);
}

function startAutoplay() {
    clearInterval(autoplayInterval);
    startProgress();
    autoplayInterval = setInterval(nextSlide, autoplayDuration);
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
    clearInterval(progressInterval);
}

function toggleAutoplay() {
    isPlaying = !isPlaying;
    const icon = document.getElementById('pause-icon');
    if (isPlaying) {
        icon.classList.replace('fa-play', 'fa-pause');
        startAutoplay();
    } else {
        icon.classList.replace('fa-pause', 'fa-play');
        stopAutoplay();
    }
}

function handleTouchStart(event) {
    touchStartX = event.changedTouches[0].clientX;
}

function handleTouchEnd(event) {
    touchEndX = event.changedTouches[0].clientX;
    const distance = touchEndX - touchStartX;
    if (Math.abs(distance) < minSwipeDistance) return;
    if (distance < 0) {
        nextSlide();
    } else {
        prevSlide();
    }
}

window.onload = () => {
    initCarousel();

    if (carousel) {
        carousel.addEventListener('touchstart', handleTouchStart, { passive: true });
        carousel.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    // Keyboard
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });
};