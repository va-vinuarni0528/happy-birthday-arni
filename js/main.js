/* =========================================================
   MAIN CONTROLLER: Opening, Ambient Effects, Scroll Reveal & Cake
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 0. AKTIFKAN KELOPAK BUNGA & FLOATING HEARTS RINGAN
  if (typeof EffectsController !== 'undefined') {
    EffectsController.createFloatingPetals('opening-particles', 7);
    EffectsController.createFloatingPetals('hero-particles', 6);
    EffectsController.createFloatingHearts('closing-particles', 7);
  }

  // 1. OPENING SCREEN & AMPLOP
  const openingScreen = document.getElementById('opening-screen');
  const openGiftBtn = document.getElementById('open-gift-btn');
  const envelopeVisual = document.getElementById('envelope-visual');
  const envelopeCard = document.querySelector('.envelope-card');
  const heroSection = document.getElementById('hero');

  function spawnOpeningHearts() {
    if (!envelopeCard) return;
    const offsets = [-65, -35, 0, 35, 65];

    offsets.forEach((offsetX, index) => {
      const heart = document.createElement('span');
      heart.className = 'burst-heart';
      heart.innerHTML = '&#10084;';
      heart.style.setProperty('--tx', `${offsetX}px`);
      heart.style.animationDelay = `${index * 0.08}s`;
      envelopeCard.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 1500);
    });
  }

  if (openGiftBtn && openingScreen) {
    openGiftBtn.addEventListener('click', () => {
      openGiftBtn.disabled = true;
      openGiftBtn.textContent = 'Opening Your Gift...';

      if (typeof MusicController !== 'undefined') {
        MusicController.play();
      }

      if (envelopeVisual) {
        envelopeVisual.classList.add('is-opening');
      }
      spawnOpeningHearts();

      setTimeout(() => {
        openingScreen.classList.add('is-dismissed');
        document.body.classList.remove('locked-scroll');

        if (typeof MusicController !== 'undefined') {
          MusicController.showController();
        }

        // Sambutan confetti lembut saat masuk ke Hero Section
        if (typeof EffectsController !== 'undefined') {
          EffectsController.launchConfetti(32);
        }

        if (heroSection) {
          heroSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 950);
    });
  }

  // 2. SCROLL REVEAL MENGGUNAKAN INTERSECTION OBSERVER
  const revealElements = document.querySelectorAll('.fade-in-element, .reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -20px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. LOVE LETTER: TOMBOL "READ MY LETTER"
  const readLetterBtn = document.getElementById('read-letter-btn');
  const letterWrapper = document.getElementById('letter-wrapper');

  if (readLetterBtn && letterWrapper) {
    readLetterBtn.addEventListener('click', () => {
      const isCurrentlyOpen = letterWrapper.classList.contains('is-open');

      if (!isCurrentlyOpen) {
        letterWrapper.classList.add('is-open');
        letterWrapper.setAttribute('aria-hidden', 'false');
        readLetterBtn.textContent = 'Close Letter';
        readLetterBtn.setAttribute('aria-expanded', 'true');

        setTimeout(() => {
          letterWrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 250);
      } else {
        letterWrapper.classList.remove('is-open');
        letterWrapper.setAttribute('aria-hidden', 'true');
        readLetterBtn.textContent = 'Read My Letter';
        readLetterBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 4. INTERACTIVE BIRTHDAY CAKE: "MAKE A WISH" & "CELEBRATE AGAIN"
  const birthdayCake = document.getElementById('birthday-cake');
  const makeWishBtn = document.getElementById('make-wish-btn');
  const celebrateAgainBtn = document.getElementById('celebrate-again-btn');
  const wishMessageBox = document.getElementById('wish-message-box');

  if (birthdayCake && makeWishBtn && celebrateAgainBtn) {
    makeWishBtn.addEventListener('click', () => {
      birthdayCake.classList.add('is-blown-out');

      if (typeof EffectsController !== 'undefined') {
        EffectsController.launchConfetti(52);
      }

      setTimeout(() => {
        if (wishMessageBox) {
          wishMessageBox.classList.add('is-revealed');
          wishMessageBox.setAttribute('aria-hidden', 'false');
        }
      }, 300);

      makeWishBtn.classList.add('is-hidden');
      celebrateAgainBtn.classList.remove('is-hidden');
    });

    celebrateAgainBtn.addEventListener('click', () => {
      birthdayCake.classList.remove('is-blown-out');

      if (wishMessageBox) {
        wishMessageBox.classList.remove('is-revealed');
        wishMessageBox.setAttribute('aria-hidden', 'true');
      }

      celebrateAgainBtn.classList.add('is-hidden');
      makeWishBtn.classList.remove('is-hidden');
    });
  }
});