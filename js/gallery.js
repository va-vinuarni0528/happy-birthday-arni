/* =========================================================
   GALLERY & LIGHTBOX CONTROLLER: Our Little Memories
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const polaroidCards = document.querySelectorAll('.polaroid-card');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxFallbackBox = document.getElementById('lightbox-fallback-box');
  const lightboxFallbackFile = document.getElementById('lightbox-fallback-file');
  const lightboxCaption = document.getElementById('lightbox-caption');

  // 1. Cek setiap gambar polaroid; jika file belum ada di assets/images/, tampilkan placeholder elegan
  polaroidCards.forEach((card) => {
    const frame = card.querySelector('.polaroid-frame');
    const img = card.querySelector('.polaroid-img');

    if (img && frame) {
      img.addEventListener('error', () => {
        frame.classList.add('is-missing');
      });

      img.addEventListener('load', () => {
        frame.classList.remove('is-missing');
      });

      // Antisipasi jika browser sudah gagal memuat sebelum listener terpasang
      if (img.complete && img.naturalWidth === 0) {
        frame.classList.add('is-missing');
      }
    }
  });

  // 2. Fungsi membuka Lightbox
  function openLightbox(card) {
    if (!lightbox) return;

    const frame = card.querySelector('.polaroid-frame');
    const img = card.querySelector('.polaroid-img');
    const captionEl = card.querySelector('.polaroid-caption');
    const fileName = card.getAttribute('data-file') || 'arni.jpg';
    const captionText = captionEl ? captionEl.textContent.trim() : '';

    const isImageMissing = !img || (frame && frame.classList.contains('is-missing')) || img.naturalWidth === 0;

    if (!isImageMissing) {
      if (lightboxImg) {
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || captionText;
        lightboxImg.style.display = 'block';
      }
      if (lightboxFallbackBox) {
        lightboxFallbackBox.style.display = 'none';
      }
    } else {
      if (lightboxImg) {
        lightboxImg.style.display = 'none';
        lightboxImg.removeAttribute('src');
      }
      if (lightboxFallbackBox) {
        lightboxFallbackBox.style.display = 'flex';
      }
      if (lightboxFallbackFile) {
        lightboxFallbackFile.textContent = `assets/images/${fileName}`;
      }
    }

    if (lightboxCaption) {
      lightboxCaption.textContent = captionText;
    }

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked-scroll');
  }

  // 3. Fungsi menutup Lightbox
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked-scroll');
  }

  // Pasang event klik & keyboard (Enter/Spasi) pada setiap kartu polaroid
  polaroidCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  // Tutup saat tombol (×) diklik
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Tutup saat area gelap di luar foto diklik
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Tutup saat tombol Escape ditekan di keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
});