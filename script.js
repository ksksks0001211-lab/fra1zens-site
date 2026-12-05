const pageLinks = document.querySelectorAll('[data-page]');
const sections = document.querySelectorAll('.page-section');

function showPage(pageName) {
  sections.forEach(section => section.classList.toggle('active', section.id === pageName));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageName);
  });
}

pageLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const pageName = link.dataset.page;
    showPage(pageName);
    history.replaceState(null, '', `#${pageName}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const initialPage = window.location.hash.slice(1);
if (['home', 'contacts', 'devices'].includes(initialPage)) showPage(initialPage);
const tracks = [
    {
        name: "Wii Party - Main Menu",
        src: "assets/music/Wii Party - Main Menu.mp3"
    },
    {
        name: "Yume 2kki - Lotus Waters",
        src: "assets/music/Yume 2kki - Lotus Waters.mp3"
    },
    {
        name: "Takeshi Abo - Lease",
        src: "assets/music/Takeshi Abo - Lease.mp3"
    },
    {
        name: "Scizzie - Aquatic Ambience",
        src: "assets/music/Scizzie - Aquatic Ambience.mp3"
    },
    {
        name: "Microsoft - title",
        src: "assets/music/Microsoft - title.mp3"
    },
    {
        name: "Mii Maker - New Look",
        src: "assets/music/Mii Maker - New Look.mp3"
    },
    {
        name: "Mario 64 - Dire, Dire Docks",
        src: "assets/music/Mario 64 - Dire, Dire Docks.mp3"
    },
    {
        name: "Aphex Twin - Flim",
        src: "assets/music/Aphex Twin - Flim.mp3"
    }
];

const audio = document.getElementById("audio");
const trackName = document.getElementById("track-name");
const playBtn = document.getElementById("play-btn");

let currentTrack = 0;

// Загрузка композиции
function loadTrack(index) {
    audio.src = tracks[index].src;
    trackName.textContent = tracks[index].name;
}

// Воспроизведение и пауза
function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
}

// Следующий трек
function nextTrack() {
    currentTrack = (currentTrack + 1) % tracks.length;
    loadTrack(currentTrack);
    audio.play();
    playBtn.textContent = "⏸";
}

// Предыдущий трек
function prevTrack() {
    currentTrack =
        (currentTrack - 1 + tracks.length) % tracks.length;

    loadTrack(currentTrack);
    audio.play();
    playBtn.textContent = "⏸";
}

// Когда песня закончится — включить следующую
audio.addEventListener("ended", nextTrack);

// Начальная композиция
loadTrack(currentTrack);
const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return min + ":" + String(sec).padStart(2, "0");
}

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);

    if (audio.duration) {
        progress.value =
            (audio.currentTime / audio.duration) * 100;
    }
});

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});