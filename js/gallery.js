/**
 * SAGAR KUMAR - PORTFOLIO GALLERY & LIGHTBOX CONTROLLER
 */

let currentLightboxImages = [];
let currentLightboxIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  initLightboxEvents();
});

/* --------------------------------------------------------------------------
   1. RENDER SCREENSHOT GALLERY (AUTO-SCROLLING SLIDER WITH PHONE FRAMES)
   -------------------------------------------------------------------------- */
let activeAutoScrollInterval = null;

function stopScreenshotAutoScroll() {
  if (activeAutoScrollInterval) {
    clearInterval(activeAutoScrollInterval);
    activeAutoScrollInterval = null;
  }
}
window.stopScreenshotAutoScroll = stopScreenshotAutoScroll;

function renderScreenshotGallery(container, screenshots, folderName) {
  container.innerHTML = '';
  stopScreenshotAutoScroll();

  if (!screenshots || screenshots.length === 0) {
    container.innerHTML = `
      <div class="empty-gallery-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
        <p><strong>Application screenshots coming soon.</strong></p>
        <span style="font-size:0.8rem; color:var(--text-muted);">Place screenshot files in <code>assets/projects/${folderName}/screenshots/</code></span>
      </div>
    `;
    return;
  }

  const carouselWrapper = document.createElement('div');
  carouselWrapper.className = 'screenshot-carousel-wrapper';

  // Scroll Track
  const track = document.createElement('div');
  track.className = 'screenshot-carousel-track';

  screenshots.forEach((src, idx) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide-item';
    slide.innerHTML = `
      <div class="phone-frame-mockup">
        <div class="phone-frame-screen">
          <img src="${src}" alt="Screenshot ${idx + 1}" loading="lazy" onerror="this.src='assets/images/projects/placeholder.png'; this.onerror=null;">
          <div class="zoom-overlay">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>
          </div>
        </div>
      </div>
    `;

    slide.addEventListener('click', () => {
      openLightbox(screenshots, idx);
    });

    track.appendChild(slide);
  });

  carouselWrapper.appendChild(track);
  container.appendChild(carouselWrapper);

  // Smooth Auto-Scroll Logic
  let scrollSpeed = 1;

  function startAutoScroll() {
    stopScreenshotAutoScroll();
    activeAutoScrollInterval = setInterval(() => {
      if (!track) return;
      if (track.scrollLeft >= (track.scrollWidth - track.clientWidth - 2)) {
        track.scrollLeft = 0; // Seamless reset loop
      } else {
        track.scrollLeft += scrollSpeed;
      }
    }, 28);
  }

  // Start scrolling automatically on open
  setTimeout(startAutoScroll, 350);

  // Pause on hover or touch, resume on leave
  track.addEventListener('mouseenter', stopScreenshotAutoScroll);
  track.addEventListener('mouseleave', startAutoScroll);
  track.addEventListener('touchstart', stopScreenshotAutoScroll, { passive: true });
  track.addEventListener('touchend', startAutoScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   3. FULLSCREEN LIGHTBOX CONTROLLER
   -------------------------------------------------------------------------- */
function openLightbox(images, index) {
  currentLightboxImages = images;
  currentLightboxIndex = index;

  const overlay = document.getElementById('lightbox-overlay');
  const img = document.getElementById('lightbox-img');

  if (!overlay || !img) return;

  resetLightboxZoom();
  img.src = currentLightboxImages[currentLightboxIndex];
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const overlay = document.getElementById('lightbox-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    resetLightboxZoom();
  }
  document.body.style.overflow = '';
}

function resetLightboxZoom() {
  const img = document.getElementById('lightbox-img');
  const zoomBtn = document.getElementById('lightbox-zoom-btn');
  if (img) img.classList.remove('is-zoomed');
  if (zoomBtn && window.lucide) {
    zoomBtn.innerHTML = '<i class="lucide-zoom-in"></i>';
    window.lucide.createIcons();
  }
}

function toggleLightboxZoom() {
  const img = document.getElementById('lightbox-img');
  const zoomBtn = document.getElementById('lightbox-zoom-btn');
  if (!img) return;

  img.classList.toggle('is-zoomed');

  if (zoomBtn && window.lucide) {
    if (img.classList.contains('is-zoomed')) {
      zoomBtn.innerHTML = '<i class="lucide-zoom-out"></i>';
    } else {
      zoomBtn.innerHTML = '<i class="lucide-zoom-in"></i>';
    }
    window.lucide.createIcons();
  }
}

function nextLightboxImage() {
  if (currentLightboxImages.length === 0) return;
  resetLightboxZoom();
  currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
  document.getElementById('lightbox-img').src = currentLightboxImages[currentLightboxIndex];
}

function prevLightboxImage() {
  if (currentLightboxImages.length === 0) return;
  resetLightboxZoom();
  currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
  document.getElementById('lightbox-img').src = currentLightboxImages[currentLightboxIndex];
}

function initLightboxEvents() {
  const overlay = document.getElementById('lightbox-overlay');
  const img = document.getElementById('lightbox-img');
  const zoomBtn = document.getElementById('lightbox-zoom-btn');
  if (!overlay) return;

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-next')?.addEventListener('click', nextLightboxImage);
  document.getElementById('lightbox-prev')?.addEventListener('click', prevLightboxImage);

  zoomBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLightboxZoom();
  });

  img?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLightboxZoom();
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.id === 'lightbox-img-wrapper') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightboxImage();
    if (e.key === 'ArrowLeft') prevLightboxImage();
  });
}
