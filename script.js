const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.textContent = '⏸️ Pause Music';
    } else {
        bgMusic.pause();
        musicBtn.textContent = '🎵 Play Music';
    }
});