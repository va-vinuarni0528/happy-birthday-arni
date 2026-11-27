/* =========================================================
   VISUAL EFFECTS CONTROLLER: Petals, Floating Hearts & Confetti
   Dioptimalkan untuk performa mulus pada smartphone kelas menengah
   ========================================================= */

const EffectsController = (() => {
  const colors = ['#E8AAB9', '#F5DCE3', '#B9827C', '#F5EBDD', '#F3C677'];

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // 1. Kelopak bunga melayang ringan (jumlah dibatasi agar hemat baterai & GPU)
  function createFloatingPetals(containerId, count = 7) {
    if (prefersReducedMotion()) return;
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal-particle';

      const leftPos = (100 / count) * i + Math.random() * 8;
      const duration = 10 + Math.random() * 5; // 10s - 15s (lembut, tidak terburu-buru)
      const delay = Math.random() * 6;
      const drift = (Math.random() - 0.5) * 60;
      const scale = 0.75 + Math.random() * 0.45;

      petal.style.left = `${Math.min(leftPos, 95)}%`;
      petal.style.width = `${12 * scale}px`;
      petal.style.height = `${16 * scale}px`;
      petal.style.setProperty('--petal-dur', `${duration}s`);
      petal.style.setProperty('--petal-delay', `${delay}s`);
      petal.style.setProperty('--petal-drift', `${drift}px`);

      container.appendChild(petal);
    }
  }

  // 2. Hati melayang lembut di bagian penutup
  function createFloatingHearts(containerId, count = 7) {
    if (prefersReducedMotion()) return;
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart-particle';
      heart.innerHTML = '&#10084;';

      const leftPos = (100 / count) * i + Math.random() * 8;
      const duration = 9 + Math.random() * 4;
      const delay = Math.random() * 5;
      const drift = (Math.random() - 0.5) * 50;
      const size = 0.85 + Math.random() * 0.5;

      heart.style.left = `${Math.min(leftPos, 94)}%`;
      heart.style.fontSize = `${size}rem`;
      heart.style.setProperty('--heart-dur', `${duration}s`);
      heart.style.setProperty('--heart-delay', `${delay}s`);
      heart.style.setProperty('--heart-drift', `${drift}px`);

      container.appendChild(heart);
    }
  }

  // 3. Confetti pada momen perayaan
  function launchConfetti(count = 48) {
    if (prefersReducedMotion()) return;

    const container = document.createElement('div');
    container.className = 'confetti-container';
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';

      const color = colors[Math.floor(Math.random() * colors.length)];
      const leftPos = Math.random() * 100;
      const size = Math.random() * 6 + 6;
      const duration = Math.random() * 1.4 + 2.2;
      const delay = Math.random() * 0.45;
      const driftX = (Math.random() - 0.5) * 90;
      const rotateEnd = Math.random() * 540 + 180;

      piece.style.backgroundColor = color;
      piece.style.left = `${leftPos}vw`;
      piece.style.width = `${size}px`;
      piece.style.height = `${size * 0.65}px`;
      piece.style.animationDuration = `${duration}s`;
      piece.style.animationDelay = `${delay}s`;
      piece.style.setProperty('--drift-x', `${driftX}px`);
      piece.style.setProperty('--rot-end', `${rotateEnd}deg`);

      if (i % 3 === 0) {
        piece.style.borderRadius = '50%';
      }

      container.appendChild(piece);
    }

    setTimeout(() => {
      container.remove();
    }, 4300);
  }

  return {
    createFloatingPetals,
    createFloatingHearts,
    launchConfetti
  };
})();