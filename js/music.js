const songs = [
  {
    title: "Night Changes",
    artist: "One Direction",
    src: "song/night.mp3",
    cover: "images/images.webp"
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    src: "song/perfect.mp3",
    cover: "images/ed.jpg"
  },
  {
    title: "Waka Waka",
    artist: "Shakira",
    src: "song/waka.mp3",
    cover: "images/shakira.jpg"
  },
  {
    title: "Seniorita",
    artist: "Camila Cabello",
    src: "song/senorita.mp3",
    cover: "images/sen.jpg"
  },
  {
    title: "Dreamers",
    artist: "JungKook",
    src: "song/dreamers.mp3",
    cover: "images/jk.jpg"
  }
];

let currentSong = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const bottomTitle = document.getElementById("bottomTitle");
const progress = document.getElementById("progress");
const songList = document.getElementById("songList");

function loadSong(index) {
  let song = songs[index];
  audio.src = song.src;
  title.innerText = song.title;
  artist.innerText = song.artist;
  cover.src = song.cover;
  bottomTitle.innerText = song.title;
}

function playSong() {
  if (!audio.src) {
    loadSong(currentSong);
  }

  if (audio.paused) {
    audio.play().catch(err => {
      console.log("Play error:", err);
      alert("Click play again or check file path");
    });
  } else {
    audio.pause();
  }
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
}

// Create song list UI
songs.forEach((song, index) => {
  let div = document.createElement("div");
  div.classList.add("song");
  div.innerHTML = `
    <span>${song.title}</span>
    <span>${song.artist}</span>
  `;
  div.onclick = () => {
    currentSong = index;
    loadSong(index);
    audio.play();
  };
  songList.appendChild(div);
});

// Progress bar
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Auto next
audio.addEventListener("ended", nextSong);

// Init
loadSong(currentSong);

audio.addEventListener("error", () => {
  console.log("Audio Error: File not found or wrong path");
}); 