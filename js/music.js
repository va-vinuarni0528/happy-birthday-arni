/* =========================================================
   MUSIC CONTROLLER: assets/music/romantic.mp3
   Kompatibel dengan Android Chrome & Safari iPhone
   ========================================================= */

const MusicController = (() => {
  const audio = document.getElementById('bg-music');
  const toggleBtn = document.getElementById('music-toggle-btn');
  const iconPlay = document.getElementById('music-icon-play');
  const iconPause = document.getElementById('music-icon-pause');
  const labelText = document.getElementById('music-label');

  let isPlaying = false;

  // Memperbarui tampilan tombol Play/Pause
  function updateUI(playing) {
    isPlaying = playing;
    if (!toggleBtn) return;

    if (playing) {
      toggleBtn.classList.add('is-playing');
      toggleBtn.setAttribute('aria-label', 'Jeda musik');
      if (iconPlay) iconPlay.style.display = 'none';
      if (iconPause) iconPause.style.display = 'block';
      if (labelText) labelText.textContent = 'Playing';
    } else {
      toggleBtn.classList.remove('is-playing');
      toggleBtn.setAttribute('aria-label', 'Putar musik');
      if (iconPlay) iconPlay.style.display = 'block';
      if (iconPause) iconPause.style.display = 'none';
      if (labelText) labelText.textContent = 'Play';
    }
  }

  // Menampilkan tombol melayang di pojok kanan bawah
  function showController() {
    if (toggleBtn) {
      toggleBtn.classList.add('is-visible');
    }
  }

  // Memutar musik (harus dipanggil setelah interaksi klik pengguna)
  function play() {
    if (!audio) return;

    // Cegah pemutaran ulang dari awal jika lagu sudah berjalan
    if (!audio.paused) {
      updateUI(true);
      return;
    }

    audio.volume = 0.85;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          updateUI(true);
        })
        .catch((error) => {
          // Tangani dengan aman jika file MP3 belum diisi atau browser menunda audio
          console.info('Audio menunggu interaksi atau file romantic.mp3 belum tersedia:', error.message);
          updateUI(false);
        });
    }
  }

  // Menghentikan sementara musik
  function pause() {
    if (!audio) return;
    audio.pause();
    updateUI(false);
  }

  // Tombol toggle Play / Pause oleh pengguna
  function toggle() {
    if (!audio) return;
    if (audio.paused) {
      play();
    } else {
      pause();
    }
  }

  // Pasang event listener pada tombol pojok kanan bawah
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggle);
  }

  return {
    play,
    pause,
    toggle,
    showController
  };
})();