const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const progress = document.getElementById('progress');
const currentTimeDisplay = document.getElementById('currentTime');
const songList = document.getElementById('songList');

// Play button functionality
playBtn.addEventListener('click', () => {
    audioPlayer.play();
});

// Pause button functionality
pauseBtn.addEventListener('click', () => {
    audioPlayer.pause();
});

// Update progress bar and time display
audioPlayer.addEventListener('timeupdate', () => {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration;
    const percentage = (currentTime / duration) * 100;
    progress.value = percentage;

    // Update current time display
    const minutes = Math.floor(currentTime / 60);
    const seconds = Math.floor(currentTime % 60);
    currentTimeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
});

// Seek functionality
progress.addEventListener('input', () => {
    const duration = audioPlayer.duration;
    const seekTime = (progress.value / 100) * duration;
    audioPlayer.currentTime = seekTime;
});

// Song selection functionality
songList.addEventListener('click', (e) => {
    if (e.target && e.target.nodeName === "LI") {
        const songSrc = e.target.getAttribute('data-src');
        audioPlayer.src = songSrc;
        audioPlayer.play();
    }
});
