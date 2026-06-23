// Spotify Web Player - Application Controller

// 1. TRACKS DATABASE (Local & Secure Cloudinary Fallbacks)
const tracks = [
  {
    id: "never-coming-down",
    title: "Never Coming Down",
    artist: "The Soundlings",
    album: "Skyward Echoes",
    duration: "2:23",
    durationSec: 143,
    localPath: "./Songs/Never Coming Down - The Soundlings.mp3",
    url: "https://res.cloudinary.com/dtrip7pfe/video/upload/v1780312505/Never_Coming_Down_-_The_Soundlings_ynxvuy.mp3",
    cover: "./assets/never_coming_down.png",
    color: "173, 50, 80", // Rose sunset red
    genre: "Indie Pop",
    lyrics: [
      { time: 0, text: "[Instrumental Intro]" },
      { time: 4, text: "Floating high above the ground..." },
      { time: 8, text: "With this melody we found" },
      { time: 13, text: "No more shadows, no more fear" },
      { time: 18, text: "Everything is perfectly clear" },
      { time: 23, text: "We are never coming down!" },
      { time: 28, text: "No, we are never coming down!" },
      { time: 33, text: "[Guitar Synth Bridge]" },
      { time: 44, text: "Look around at what we made" },
      { time: 48, text: "All the colors, they won't fade" },
      { time: 53, text: "Hand in hand we touch the sky" },
      { time: 58, text: "We don't even have to try" },
      { time: 62, text: "Cause we are never coming down!" },
      { time: 67, text: "No, we are never coming down!" },
      { time: 72, text: "[Instrumental Chorus Drop]" },
      { time: 92, text: "Do you feel the pressure rise?" },
      { time: 96, text: "See the sparks behind our eyes" },
      { time: 101, text: "No more limits, we are free" },
      { time: 106, text: "This is who we want to be" },
      { time: 110, text: "And we are never coming down..." },
      { time: 115, text: "Yeah, we are never coming down..." },
      { time: 120, text: "[Instrumental Outro]" },
      { time: 138, text: "[Fade Out]" }
    ]
  },
  {
    id: "always-yours",
    title: "Always Yours (feat. The Parrisian & Parris Fleming)",
    artist: "The Parrisian feat. Parris Fleming",
    album: "The Brass Collective",
    duration: "3:24",
    durationSec: 204,
    localPath: "./Songs/Always Yours (feat. The Parrisian & Parris Fleming) - The Parrisian feat. Parris Fleming.mp3",
    url: "https://res.cloudinary.com/dtrip7pfe/video/upload/v1780312449/Always_Yours_feat._The_Parrisian_Parris_Fleming_-_The_Parrisian_feat._Parris_Fleming_oy31u2.mp3",
    cover: "./assets/always_yours.png",
    color: "143, 85, 34", // Amber brass
    genre: "Jazz / Soul",
    lyrics: [
      { time: 0, text: "[Trumpet Solitary Intro]" },
      { time: 10, text: "When the night begins to fall..." },
      { time: 16, text: "I can hear your gentle call" },
      { time: 22, text: "Through the crowd and through the noise" },
      { time: 28, text: "Nothing matches with your voice" },
      { time: 34, text: "And I am always yours..." },
      { time: 40, text: "Yes, I am always yours" },
      { time: 45, text: "[Trumpet Harmony Interlude]" },
      { time: 58, text: "Time may come and time may go" },
      { time: 64, text: "But there's one thing that I know" },
      { time: 70, text: "Every beat inside my chest" },
      { time: 76, text: "Knows that you are simply the best" },
      { time: 82, text: "And I am always yours..." },
      { time: 88, text: "Yeah, I am always yours" },
      { time: 94, text: "[Flugelhorn & Brass Ensemble Solo]" },
      { time: 125, text: "Take my hand and walk with me" },
      { time: 131, text: "Into what we're meant to be" },
      { time: 137, text: "Underneath the golden light" },
      { time: 143, text: "Everything will be alright" },
      { time: 149, text: "Because I'm always yours..." },
      { time: 155, text: "Oh, I am always yours" },
      { time: 161, text: "[Epic Trumpet Outro]" },
      { time: 195, text: "[Brass Slow Reverb]" }
    ]
  },
  {
    id: "why-baby-why",
    title: "Why Baby Why (feat. Rodina & Alfie Tito)",
    artist: "Rodina feat. Alfie Tito",
    album: "Neon Blue Melancholy",
    duration: "3:24",
    durationSec: 204,
    localPath: "./Songs/Why Baby Why (feat. Rodina & Alfie Tito) - Rodina feat. Alfie Tito.mp3",
    url: "https://res.cloudinary.com/dtrip7pfe/video/upload/v1780312447/Why_Baby_Why_feat._Rodina_Alfie_Tito_-_Rodina_feat._Alfie_Tito_fnddlx.mp3",
    cover: "./assets/why_baby_why.png",
    color: "45, 95, 171", // Neon blue
    genre: "R&B / Synthwave",
    lyrics: [
      { time: 0, text: "[Melancholic Synth Pad Intro]" },
      { time: 8, text: "I see your keys upon the counter..." },
      { time: 14, text: "Your jacket hanging by the door" },
      { time: 20, text: "The silence getting slightly louder" },
      { time: 26, text: "I can't take this anymore" },
      { time: 31, text: "So why, baby, why?" },
      { time: 37, text: "Do you have to make me cry?" },
      { time: 43, text: "Tell me why, baby, why?" },
      { time: 49, text: "Did our love begin to die?" },
      { time: 55, text: "[Guitar Synth Harmony]" },
      { time: 66, text: "We used to talk until the morning" },
      { time: 72, text: "Now we just stare at our screens" },
      { time: 78, text: "You left without a single warning" },
      { time: 84, text: "Tearing up our golden dreams" },
      { time: 89, text: "So why, baby, why?" },
      { time: 95, text: "Do you have to make me cry?" },
      { time: 101, text: "Tell me why, baby, why?" },
      { time: 107, text: "Did our love begin to die?" },
      { time: 113, text: "[Synth Bass & Lead Solo]" },
      { time: 136, text: "Is it too late to turn it over?" },
      { time: 142, text: "Can we find our way back home?" },
      { time: 148, text: "As the nights are getting colder" },
      { time: 154, text: "I am freezing here alone" },
      { time: 159, text: "So tell me why, baby, why?" },
      { time: 165, text: "Do you have to make me cry?" },
      { time: 171, text: "Why, baby, why?" },
      { time: 177, text: "Did our love begin to die?" },
      { time: 183, text: "[Synth Fade Out]" },
      { time: 198, text: "[Quiet Reverb Ambient]" }
    ]
  },
  {
    id: "easy-with-you",
    title: "Easy With You (feat. Leon Albertson & Adryon de León)",
    artist: "Leon Albertson feat. Adryon de León",
    album: "Warm Shadows",
    duration: "3:11",
    durationSec: 191,
    localPath: "./Songs/Easy With You (feat. Leon Albertson  & Adryon de León) - Leon Albertson feat. Adryon de León.mp3",
    url: "https://res.cloudinary.com/dtrip7pfe/video/upload/v1780312446/Easy_With_You_feat._Leon_Albertson_Adryon_de_Le%C3%B3n_-_Leon_Albertson_feat._Adryon_de_Le%C3%B3n_h7yk3b.mp3",
    cover: "./assets/easy_with_you.png",
    color: "135, 115, 95", // Organic beige
    genre: "Acoustic Soul",
    lyrics: [
      { time: 0, text: "[Warm Acoustic Guitar Strumming]" },
      { time: 12, text: "Sunlight dancing on the ceiling..." },
      { time: 18, text: "Waking up right next to you" },
      { time: 24, text: "I have never had this feeling" },
      { time: 30, text: "Every little thing is new" },
      { time: 35, text: "It's so easy with you..." },
      { time: 41, text: "Yeah, it's easy with you" },
      { time: 46, text: "[Acoustic Percussion Join]" },
      { time: 52, text: "We don't need a fancy table" },
      { time: 58, text: "We don't need a grand design" },
      { time: 64, text: "Just a love that's strong and stable" },
      { time: 70, text: "Knowing that your hand is mine" },
      { time: 75, text: "It's so easy with you..." },
      { time: 81, text: "Oh, it's easy with you" },
      { time: 87, text: "[Beautiful Vocal & Guitar Solo]" },
      { time: 111, text: "Stormy weather is approaching" },
      { time: 117, text: "But I do not feel a care" },
      { time: 123, text: "With your arms around me holding" },
      { time: 129, text: "I can face it anywhere" },
      { time: 134, text: "It's so easy with you..." },
      { time: 140, text: "Yes, it's easy with you" },
      { time: 146, text: "[Vocal Ad-libs & Guitar Outro]" },
      { time: 180, text: "[Soft Acoustic Ring]" }
    ]
  },
  {
    id: "i-love-what",
    title: "I Love What You Do To Me",
    artist: "The Soundlings",
    album: "Holographic Hearts",
    duration: "3:28",
    durationSec: 208,
    localPath: "./Songs/I Love What You Do To Me - The Soundlings.mp3",
    url: "https://res.cloudinary.com/dtrip7pfe/video/upload/v1780312442/I_Love_What_You_Do_To_Me_-_The_Soundlings_tz5u5q.mp3",
    cover: "./assets/i_love_what.png",
    color: "90, 45, 158", // Violet purple
    genre: "Electro Pop",
    lyrics: [
      { time: 0, text: "[Holographic Electro Arpeggio]" },
      { time: 11, text: "Something in the way you look tonight..." },
      { time: 16, text: "Like a beacon burning bright" },
      { time: 22, text: "Takes away the gravity we hold" },
      { time: 27, text: "Turning silver into gold" },
      { time: 32, text: "And I love what you do to me..." },
      { time: 38, text: "Yes, I love what you do to me" },
      { time: 43, text: "[Pumping Electro Synth Chorus]" },
      { time: 54, text: "Every time we touch I lose control" },
      { time: 60, text: "Waking up my sleeping soul" },
      { time: 65, text: "Like an electric wave across the sea" },
      { time: 71, text: "Crashing all over me" },
      { time: 76, text: "Oh, I love what you do to me..." },
      { time: 82, text: "Yeah, I love what you do to me" },
      { time: 87, text: "[Fast Arpeggiated Synthesizer Solo]" },
      { time: 109, text: "No more questions, no more doubts" },
      { time: 114, text: "We are casting shadows out" },
      { time: 120, text: "Dancing on a thin laser line" },
      { time: 125, text: "Locked into this perfect design" },
      { time: 130, text: "Cause I love what you do to me..." },
      { time: 136, text: "Yes, I love what you do to me" },
      { time: 141, text: "[Intense Synth Instrumental Drop]" },
      { time: 173, text: "I love what you do to me..." },
      { time: 179, text: "Oh, I love what you do to me" },
      { time: 184, text: "[Holographic Synth Arpeggio Outro]" },
      { time: 202, text: "[Quiet Electric Hum Fade]" }
    ]
  }
];

// 2. STATE MANAGER
const state = {
  currentTrackIndex: 0,
  isPlaying: false,
  isShuffle: false,
  isRepeat: "off", // "off", "all", "one"
  likedTrackIds: ["never-coming-down", "easy-with-you"], // initially Liked Tracks
  activeTab: "home",
  activePlaylistId: "liked-songs",
  customPlaylists: [
    {
      id: "mix-1",
      name: "Late Night Beats",
      description: "Atmospheric, chill tracks for your midnight drives.",
      tracks: ["why-baby-why", "always-yours"]
    },
    {
      id: "mix-2",
      name: "Sunlit Acoustic",
      description: "Warm harmonies and easy acoustic rhythms.",
      tracks: ["easy-with-you", "never-coming-down"]
    }
  ],
  queue: [0, 1, 2, 3, 4],
  queuePosition: 0,
  drawerMode: "closed", // "closed", "lyrics", "queue"
  volume: 0.7,
  isMuted: false,
  history: ["home"] // back/forward tracking
};

// 3. DOM ELEMENTS
const dom = {
  audio: document.getElementById("audio-engine"),
  
  // Tabs & Nav
  navHome: document.getElementById("nav-home"),
  navSearch: document.getElementById("nav-search"),
  logoHome: document.getElementById("logo-home-trigger"),
  sidebarPlaylists: document.getElementById("library-playlists-list"),
  createPlaylistBtn: document.getElementById("create-playlist-btn"),
  
  // Views
  viewHome: document.getElementById("view-home"),
  viewSearch: document.getElementById("view-search"),
  viewPlaylist: document.getElementById("view-playlist"),
  viewContent: document.getElementById("view-content"),
  mainHeader: document.getElementById("main-header"),
  greetingTitle: document.getElementById("greeting-title"),
  
  // Search state
  searchBoxContainer: document.getElementById("search-box-container"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  searchDefaultState: document.getElementById("search-default-state"),
  searchResultsState: document.getElementById("search-results-state"),
  categoriesGrid: document.getElementById("categories-grid"),
  bestMatchCard: document.getElementById("best-match-card"),
  searchSongsList: document.getElementById("search-songs-list"),
  searchPlaylistsGrid: document.getElementById("search-playlists-grid"),
  searchPlaylistsSection: document.getElementById("search-playlists-section"),
  
  // Playlist View items
  playlistHero: document.getElementById("playlist-hero"),
  heroArtContainer: document.getElementById("hero-art-container"),
  heroTitle: document.getElementById("hero-title"),
  heroDesc: document.getElementById("hero-description"),
  heroSongsCount: document.getElementById("hero-songs-count"),
  heroTotalDuration: document.getElementById("hero-total-duration"),
  playlistMainPlay: document.getElementById("playlist-main-play"),
  playlistHeartToggle: document.getElementById("playlist-heart-toggle"),
  songsTableBody: document.getElementById("songs-table-body"),
  playlistSearchInput: document.getElementById("playlist-search-input"),
  
  // Drawers
  rightDrawer: document.getElementById("right-drawer"),
  drawerTitle: document.getElementById("drawer-title"),
  closeDrawerBtn: document.getElementById("close-drawer-btn"),
  lyricsPanel: document.getElementById("lyrics-panel"),
  lyricsContainer: document.getElementById("lyrics-container"),
  queuePanel: document.getElementById("queue-panel"),
  queueCurrentTrack: document.getElementById("queue-current-track"),
  queueListContainer: document.getElementById("queue-list-container"),
  
  // Bottom Player Bar
  playerAlbumArt: document.getElementById("player-album-art"),
  playerTrackName: document.getElementById("player-track-name"),
  playerTrackArtist: document.getElementById("player-track-artist"),
  playerHeartBtn: document.getElementById("player-heart-btn"),
  playerEq: document.getElementById("player-eq"),
  
  // Player Controls
  ctrlShuffle: document.getElementById("ctrl-shuffle"),
  ctrlPrev: document.getElementById("ctrl-prev"),
  ctrlPlayPause: document.getElementById("ctrl-play-pause"),
  ctrlNext: document.getElementById("ctrl-next"),
  ctrlRepeat: document.getElementById("ctrl-repeat"),
  repeatBadge: document.getElementById("repeat-badge"),
  
  // Sliders
  progressSlider: document.getElementById("progress-slider"),
  progressFill: document.getElementById("progress-fill"),
  progressHandle: document.getElementById("progress-handle"),
  timeCurrent: document.getElementById("track-time-current"),
  timeTotal: document.getElementById("track-time-total"),
  
  volumeSlider: document.getElementById("volume-slider"),
  volumeFill: document.getElementById("volume-fill"),
  volumeHandle: document.getElementById("volume-handle"),
  utilVolume: document.getElementById("util-volume"),
  
  // Utilities
  utilLyrics: document.getElementById("util-lyrics"),
  utilQueue: document.getElementById("util-queue"),
  utilFullscreen: document.getElementById("util-fullscreen"),
  
  // Modal for Custom Playlist
  playlistModal: document.getElementById("playlist-modal"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  modalCancelBtn: document.getElementById("modal-cancel-btn"),
  modalSaveBtn: document.getElementById("modal-save-btn"),
  modalPlaylistName: document.getElementById("modal-playlist-name"),
  modalPlaylistDesc: document.getElementById("modal-playlist-desc"),
  
  // Nav Arrows
  headerPrevBtn: document.getElementById("header-prev-btn"),
  headerNextBtn: document.getElementById("header-next-btn"),

  // Fullscreen Elements
  fullscreenOverlay: document.getElementById("fullscreen-overlay"),
  fsBgBlur: document.getElementById("fs-bg-blur"),
  fsCloseBtn: document.getElementById("fs-close-btn"),
  fsAlbumArt: document.getElementById("fs-album-art"),
  fsTrackTitle: document.getElementById("fs-track-title"),
  fsTrackArtist: document.getElementById("fs-track-artist"),
  fsHeartBtn: document.getElementById("fs-heart-btn"),
  fsLyricsPanel: document.getElementById("fs-lyrics-panel"),
  fsLyricsContainer: document.getElementById("fs-lyrics-container"),
  fsTimeCurrent: document.getElementById("fs-time-current"),
  fsTimeTotal: document.getElementById("fs-time-total"),
  fsProgressSlider: document.getElementById("fs-progress-slider"),
  fsProgressFill: document.getElementById("fs-progress-fill"),
  fsProgressHandle: document.getElementById("fs-progress-handle"),
  fsShuffle: document.getElementById("fs-shuffle"),
  fsPrev: document.getElementById("fs-prev"),
  fsPlayPause: document.getElementById("fs-play-pause"),
  fsNext: document.getElementById("fs-next"),
  fsRepeat: document.getElementById("fs-repeat")
};

// 4. BROWSE CATEGORIES (Search default state)
const categories = [
  { name: "Podcasts", color: "#e13300", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "Made For You", color: "#1e3264", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "New Releases", color: "#e8115b", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "Pop", color: "#148a08", image: "https://images.unsplash.com/photo-1529518969858-8bbc65152f6e?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "Hip-Hop", color: "#bc5900", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "Rock", color: "#e91429", image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "Jazz / Blues", color: "#777777", image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=120&h=120&q=80" },
  { name: "Chill", color: "#d84000", image: "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&w=120&h=120&q=80" }
];

// 5. AUDIO LIFE CYCLE ENGINE
function initAudio() {
  // Try local first, fallback to Cloudinary if error occurs
  const currentTrack = tracks[state.currentTrackIndex];
  dom.audio.src = currentTrack.localPath;
  
  dom.audio.addEventListener("timeupdate", onTimeUpdate);
  dom.audio.addEventListener("ended", onTrackEnded);
  
  dom.audio.addEventListener("error", function(e) {
    // If local fails, dynamically fall back to Cloudinary link!
    const track = tracks[state.currentTrackIndex];
    if (dom.audio.src.indexOf(encodeURIComponent(track.localPath).replace(/%2F/g, '/')) !== -1 || dom.audio.src.indexOf("Songs/") !== -1) {
      console.warn(`Local file not resolved. Re-routing audio engine source to Cloudinary: ${track.url}`);
      dom.audio.src = track.url;
      if (state.isPlaying) {
        dom.audio.play().catch(err => console.error("Cloudinary audio source failed:", err));
      }
    }
  });

  // Init volume slider to match state
  updateSliderProgress(dom.volumeSlider, dom.volumeFill, dom.volumeHandle, state.volume * 100);
}

function loadTrack(index, autostart = true) {
  state.currentTrackIndex = index;
  const track = tracks[index];
  
  // Set source
  dom.audio.src = track.localPath;
  dom.audio.load();
  
  // Update Player Metadata
  dom.playerAlbumArt.src = track.cover;
  dom.playerTrackName.textContent = track.title;
  dom.playerTrackArtist.textContent = track.artist;
  
  // Update theme shifting colors
  document.documentElement.style.setProperty("--theme-color-rgb", track.color);
  
  // Update Heart Button state in control bar
  const isLiked = state.likedTrackIds.includes(track.id);
  if (isLiked) {
    dom.playerHeartBtn.classList.add("liked");
    dom.playerHeartBtn.querySelector("i").className = "fa-solid fa-heart";
  } else {
    dom.playerHeartBtn.classList.remove("liked");
    dom.playerHeartBtn.querySelector("i").className = "fa-regular fa-heart";
  }

  // Update Fullscreen Player metadata if overlay is ready
  if (dom.fsAlbumArt) {
    dom.fsAlbumArt.src = track.cover;
    dom.fsTrackTitle.textContent = track.title;
    dom.fsTrackArtist.textContent = track.artist;
    dom.fsBgBlur.style.backgroundImage = `url('${track.cover}')`;
    
    // Sync heart button
    if (isLiked) {
      dom.fsHeartBtn.classList.add("liked");
      dom.fsHeartBtn.querySelector("i").className = "fa-solid fa-heart";
    } else {
      dom.fsHeartBtn.classList.remove("liked");
      dom.fsHeartBtn.querySelector("i").className = "fa-regular fa-heart";
    }
    
    // Build fullscreen lyrics
    buildFullscreenLyricsView(track);
  }

  // Update visualizer state
  if (state.isPlaying) {
    dom.playerEq.classList.remove("hidden");
  } else {
    dom.playerEq.classList.add("hidden");
  }

  // Build active lyrics view
  buildLyricsView(track);

  // If viewing playlists, high-light current row
  highlightActiveTableRow();
  
  // Auto play
  if (autostart) {
    playAudio();
  } else {
    pauseAudio();
  }

  // Sync Queue sidebar
  renderQueueSidebar();
}

function playAudio() {
  state.isPlaying = true;
  dom.ctrlPlayPause.innerHTML = `<i class="fa-solid fa-pause"></i>`;
  dom.ctrlPlayPause.title = "Pause";
  dom.playerEq.classList.remove("hidden");

  if (dom.fsPlayPause) {
    dom.fsPlayPause.innerHTML = `<i class="fa-solid fa-pause"></i>`;
    dom.fsPlayPause.title = "Pause";
  }
  
  dom.audio.play().catch(err => {
    console.warn("Autoplay block or loading error:", err);
    state.isPlaying = false;
    dom.ctrlPlayPause.innerHTML = `<i class="fa-solid fa-play"></i>`;
    dom.ctrlPlayPause.title = "Play";
    if (dom.fsPlayPause) {
      dom.fsPlayPause.innerHTML = `<i class="fa-solid fa-play"></i>`;
      dom.fsPlayPause.title = "Play";
    }
    dom.playerEq.classList.add("hidden");
  });

  highlightActiveTableRow();
}

function pauseAudio() {
  state.isPlaying = false;
  dom.ctrlPlayPause.innerHTML = `<i class="fa-solid fa-play"></i>`;
  dom.ctrlPlayPause.title = "Play";
  
  if (dom.fsPlayPause) {
    dom.fsPlayPause.innerHTML = `<i class="fa-solid fa-play"></i>`;
    dom.fsPlayPause.title = "Play";
  }

  dom.audio.pause();
  dom.playerEq.classList.add("hidden");
  highlightActiveTableRow();
}

function togglePlay() {
  if (state.isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function nextTrack() {
  if (state.isRepeat === "one") {
    dom.audio.currentTime = 0;
    playAudio();
    return;
  }

  if (state.isShuffle) {
    // Pick random index excluding active one if possible
    let rand = state.currentTrackIndex;
    while (rand === state.currentTrackIndex && tracks.length > 1) {
      rand = Math.floor(Math.random() * tracks.length);
    }
    loadTrack(rand);
  } else {
    let nextIndex = state.currentTrackIndex + 1;
    if (nextIndex >= tracks.length) {
      nextIndex = 0; // Wrap around
      if (state.isRepeat === "off") {
        loadTrack(nextIndex, false); // load but don't autoplay
        return;
      }
    }
    loadTrack(nextIndex);
  }
}

function prevTrack() {
  // If track played > 3s, restart it
  if (dom.audio.currentTime > 3) {
    dom.audio.currentTime = 0;
    return;
  }

  let prevIndex = state.currentTrackIndex - 1;
  if (prevIndex < 0) {
    prevIndex = state.isRepeat === "all" ? tracks.length - 1 : 0;
  }
  loadTrack(prevIndex);
}

function onTrackEnded() {
  nextTrack();
}

// Format duration from seconds to MM:SS
function formatTime(sec) {
  if (isNaN(sec) || sec === null) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function onTimeUpdate() {
  if (!dom.audio.duration) return;
  
  const current = dom.audio.currentTime;
  const total = dom.audio.duration;
  const pct = (current / total) * 100;
  
  // Update time labels
  dom.timeCurrent.textContent = formatTime(current);
  dom.timeTotal.textContent = formatTime(total);

  if (dom.fsTimeCurrent) {
    dom.fsTimeCurrent.textContent = formatTime(current);
    dom.fsTimeTotal.textContent = formatTime(total);
  }
  
  // Update seek slider unless user is actively dragging it
  if (document.activeElement !== dom.progressSlider) {
    updateSliderProgress(dom.progressSlider, dom.progressFill, dom.progressHandle, pct);
  }
  if (dom.fsProgressSlider && document.activeElement !== dom.fsProgressSlider) {
    updateSliderProgress(dom.fsProgressSlider, dom.fsProgressFill, dom.fsProgressHandle, pct);
  }

  // Update synchronized lyrics scrolling
  updateLyricsHighlight(current);
}

// 6. CUSTOM INTERACTIVE SLIDERS PROGRESS FILL
function updateSliderProgress(slider, fillEl, handleEl, percent) {
  percent = Math.max(0, Math.min(100, percent));
  slider.value = percent;
  fillEl.style.width = `${percent}%`;
  handleEl.style.left = `${percent}%`;
}

function handleProgressInput(e) {
  const pct = e.target.value;
  dom.progressFill.style.width = `${pct}%`;
  dom.progressHandle.style.left = `${pct}%`;
  
  if (dom.audio.duration) {
    dom.timeCurrent.textContent = formatTime((pct / 100) * dom.audio.duration);
  }
}

function handleProgressChange(e) {
  const pct = e.target.value;
  if (dom.audio.duration) {
    dom.audio.currentTime = (pct / 100) * dom.audio.duration;
  }
}

function handleVolumeInput(e) {
  const pct = e.target.value;
  dom.volumeFill.style.width = `${pct}%`;
  dom.volumeHandle.style.left = `${pct}%`;
  
  state.volume = pct / 100;
  dom.audio.volume = state.volume;
  
  if (state.volume === 0) {
    state.isMuted = true;
    dom.utilVolume.innerHTML = `<i class="fa-solid fa-volume-xmark"></i>`;
  } else {
    state.isMuted = false;
    updateVolumeIcon(state.volume);
  }
}

function updateVolumeIcon(vol) {
  if (vol > 0.6) {
    dom.utilVolume.innerHTML = `<i class="fa-solid fa-volume-high"></i>`;
  } else if (vol > 0.15) {
    dom.utilVolume.innerHTML = `<i class="fa-solid fa-volume-low"></i>`;
  } else {
    dom.utilVolume.innerHTML = `<i class="fa-solid fa-volume-off"></i>`;
  }
}

function toggleMute() {
  if (state.isMuted) {
    state.isMuted = false;
    dom.audio.volume = state.volume;
    updateSliderProgress(dom.volumeSlider, dom.volumeFill, dom.volumeHandle, state.volume * 100);
    updateVolumeIcon(state.volume);
  } else {
    state.isMuted = true;
    dom.audio.volume = 0;
    updateSliderProgress(dom.volumeSlider, dom.volumeFill, dom.volumeHandle, 0);
    dom.utilVolume.innerHTML = `<i class="fa-solid fa-volume-xmark"></i>`;
  }
}

// 7. SPA ROUTER & VIEW RENDERER
function navigateToTab(tabId) {
  state.activeTab = tabId;
  state.history.push(tabId);
  
  // Toggle Header Nav arrow status (back arrow logic)
  if (state.history.length > 1) {
    dom.headerPrevBtn.classList.remove("disabled");
  } else {
    dom.headerPrevBtn.classList.add("disabled");
  }

  // Remove active from all sidebar nav elements
  dom.navHome.classList.remove("active");
  dom.navSearch.classList.remove("active");
  
  // Reset main search box visibility
  dom.searchBoxContainer.classList.add("hidden");

  // Reset side bar active template selectors
  document.querySelectorAll(".playlist-item").forEach(item => item.classList.remove("active-list-item"));

  // Hide all views
  dom.viewHome.classList.remove("active");
  dom.viewSearch.classList.remove("active");
  dom.viewPlaylist.classList.remove("active");

  if (tabId === "home") {
    dom.navHome.classList.add("active");
    dom.viewHome.classList.add("active");
    renderHomeView();
  } else if (tabId === "search") {
    dom.navSearch.classList.add("active");
    dom.viewSearch.classList.add("active");
    dom.searchBoxContainer.classList.remove("hidden");
    dom.searchInput.focus();
    renderSearchView();
  }
}

function navigateToPlaylist(playlistId) {
  state.activePlaylistId = playlistId;
  state.activeTab = "playlist";
  state.history.push(`playlist:${playlistId}`);
  
  dom.headerPrevBtn.classList.remove("disabled");
  
  dom.navHome.classList.remove("active");
  dom.navSearch.classList.remove("active");
  dom.searchBoxContainer.classList.add("hidden");
  
  dom.viewHome.classList.remove("active");
  dom.viewSearch.classList.remove("active");
  dom.viewPlaylist.classList.add("active");

  // Highlight active playlist in sidebar
  document.querySelectorAll(".playlist-item").forEach(item => {
    if (item.getAttribute("data-playlist-id") === playlistId) {
      item.classList.add("active-list-item");
    } else {
      item.classList.remove("active-list-item");
    }
  });

  renderPlaylistView(playlistId);
}

function handleGoBack() {
  if (state.history.length <= 1) return;
  
  // pop current
  state.history.pop();
  const prevLocation = state.history[state.history.length - 1];
  
  // Clear navigation stack item
  state.history.pop(); // remove duplicate generated by navigation triggers

  if (prevLocation.startsWith("playlist:")) {
    const plId = prevLocation.split(":")[1];
    navigateToPlaylist(plId);
  } else {
    navigateToTab(prevLocation);
  }
}

// 8. TEMPLATE RENDERING METHODS
function renderHomeView() {
  // Dynamically set greeting based on local time
  const hr = new Date().getHours();
  let greeting = "Good evening";
  if (hr < 12) greeting = "Good morning";
  else if (hr < 17) greeting = "Good afternoon";
  dom.greetingTitle.textContent = greeting;

  // Render Recently Played Access Grid
  const quickGrid = document.getElementById("quick-access-grid");
  // Keep Liked Songs, then add up to 5 custom playlists
  let quickCardsHtml = `
    <div class="quick-card" data-playlist-id="liked-songs">
      <div class="quick-card-img liked-songs-gradient">
        <i class="fa-solid fa-heart"></i>
      </div>
      <div class="quick-card-details">
        <span class="quick-card-title">Liked Songs</span>
      </div>
      <button class="quick-play-btn" data-playlist-id="liked-songs" title="Play Liked Songs">
        <i class="fa-solid fa-play"></i>
      </button>
    </div>
  `;

  state.customPlaylists.forEach(pl => {
    const pCover = pl.tracks.length > 0 ? tracks.find(t => t.id === pl.tracks[0]).cover : "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'56' height%3D'56'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23282828'%2F%3E%3C%2Fsvg%3E";
    quickCardsHtml += `
      <div class="quick-card" data-playlist-id="${pl.id}">
        <div class="quick-card-img">
          <img src="${pCover}" alt="${pl.name}">
        </div>
        <div class="quick-card-details">
          <span class="quick-card-title">${pl.name}</span>
        </div>
        <button class="quick-play-btn" data-playlist-id="${pl.id}" title="Play ${pl.name}">
          <i class="fa-solid fa-play"></i>
        </button>
      </div>
    `;
  });

  quickGrid.innerHTML = quickCardsHtml;

  // Re-bind quick-access click triggers
  document.querySelectorAll(".quick-card").forEach(card => {
    card.addEventListener("click", function(e) {
      if (e.target.closest(".quick-play-btn")) return; // skip play button handling separately
      const pId = this.getAttribute("data-playlist-id");
      navigateToPlaylist(pId);
    });
  });

  document.querySelectorAll(".quick-play-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      const pId = this.getAttribute("data-playlist-id");
      playPlaylistTracks(pId);
    });
  });

  // Render Top Mixes Carousel
  const mixesGrid = document.getElementById("featured-mixes-grid");
  let mixesHtml = "";
  
  // Populate default 5 tracks as standalone single-track mini-albums
  tracks.forEach((track, i) => {
    mixesHtml += `
      <div class="playlist-card" data-track-index="${i}">
        <div class="card-img-wrapper">
          <img src="${track.cover}" alt="${track.title}">
          <button class="playlist-card-play-btn" title="Play ${track.title}">
            <i class="fa-solid fa-play"></i>
          </button>
        </div>
        <div class="card-info">
          <span class="card-title">${track.title}</span>
          <span class="card-desc">Single &bull; ${track.artist}</span>
        </div>
      </div>
    `;
  });

  mixesGrid.innerHTML = mixesHtml;

  // Bind carousel album cards
  document.querySelectorAll(".playlist-card").forEach(card => {
    card.addEventListener("click", function(e) {
      const idx = parseInt(this.getAttribute("data-track-index"));
      loadTrack(idx);
    });
  });

  // Render popular artists grid
  const artistsGrid = document.getElementById("popular-artists-grid");
  let artistsHtml = "";
  const popularArtists = [
    { name: "The Soundlings", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=150&h=150&q=80", desc: "Electro & Indie Ambient pop artists." },
    { name: "Leon Albertson", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80", desc: "Soulful vocals and warm acoustic guitar." },
    { name: "The Parrisian", img: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=150&h=150&q=80", desc: "Modern jazz collective and horn ensemble." },
    { name: "Rodina", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80", desc: "Synthwave grooves and alternative R&B beats." }
  ];

  popularArtists.forEach(art => {
    artistsHtml += `
      <div class="playlist-card artist-card">
        <div class="card-img-wrapper">
          <img src="${art.img}" alt="${art.name}">
        </div>
        <div class="card-info">
          <span class="card-title">${art.name}</span>
          <span class="card-desc">Artist &bull; ${art.desc}</span>
        </div>
      </div>
    `;
  });
  artistsGrid.innerHTML = artistsHtml;
}

function renderSearchView() {
  // Populate Browse Categories Grid
  let categoriesHtml = "";
  categories.forEach(cat => {
    categoriesHtml += `
      <div class="browse-card" style="background-color: ${cat.color}">
        <span class="browse-card-title">${cat.name}</span>
        <img class="browse-card-img" src="${cat.image}" alt="${cat.name}">
      </div>
    `;
  });
  dom.categoriesGrid.innerHTML = categoriesHtml;
}

function renderPlaylistView(playlistId) {
  let plTitle = "";
  let plDesc = "";
  let plCover = "";
  let plTracks = [];
  let isCustom = false;
  let customPlObj = null;

  if (playlistId === "liked-songs") {
    plTitle = "Liked Songs";
    plDesc = "Your personal collection of liked tracks.";
    plCover = `
      <div class="playlist-img-wrapper liked-songs-gradient" style="width: 100%; height: 100%; border-radius: 4px; font-size: 80px;">
        <i class="fa-solid fa-heart"></i>
      </div>
    `;
    plTracks = tracks.filter(t => state.likedTrackIds.includes(t.id));
    
    // Toggle active state in controls
    dom.playlistHeartToggle.style.display = "none"; // Liked songs doesn't need to like itself
  } else {
    isCustom = true;
    customPlObj = state.customPlaylists.find(pl => pl.id === playlistId);
    
    if (!customPlObj) {
      navigateToTab("home");
      return;
    }
    
    plTitle = customPlObj.name;
    plDesc = customPlObj.description || "A custom playlist curated by Guest User.";
    plTracks = tracks.filter(t => customPlObj.tracks.includes(t.id));
    
    const pFirstCover = plTracks.length > 0 ? plTracks[0].cover : "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'232' height%3D'232'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23282828'%2F%3E%3C%2Fsvg%3E";
    plCover = `<img src="${pFirstCover}" alt="${plTitle}">`;
    
    dom.playlistHeartToggle.style.display = "block";
    dom.playlistHeartToggle.className = "playlist-action-btn border-heart-btn";
    dom.playlistHeartToggle.querySelector("i").className = "fa-regular fa-trash-can";
    dom.playlistHeartToggle.title = "Delete Playlist";
  }

  // Update Hero elements
  dom.heroTitle.textContent = plTitle;
  dom.heroDesc.textContent = plDesc;
  dom.heroArtContainer.innerHTML = plCover;
  
  dom.heroSongsCount.textContent = `${plTracks.length} song${plTracks.length === 1 ? "" : "s"}`;
  
  // Calculate total duration in seconds
  let totSec = plTracks.reduce((sum, t) => sum + t.durationSec, 0);
  let totMin = Math.round(totSec / 60);
  dom.heroTotalDuration.textContent = `${totMin} min`;

  // Shifting header background to match dominant album artwork if playlist is dynamic
  if (plTracks.length > 0) {
    document.documentElement.style.setProperty("--theme-color-rgb", plTracks[0].color);
  } else {
    document.documentElement.style.setProperty("--theme-color-rgb", "83, 83, 83");
  }

  // Render Table Song Rows
  dom.songsTableBody.innerHTML = "";
  if (plTracks.length === 0) {
    dom.songsTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 48px; color: var(--text-grey);">
          <i class="fa-solid fa-music" style="font-size: 32px; margin-bottom: 12px; display: block;"></i>
          No tracks in this playlist. Use search or explore home to find and add tracks!
        </td>
      </tr>
    `;
    return;
  }

  plTracks.forEach((track, index) => {
    const trackGlobalIndex = tracks.findIndex(t => t.id === track.id);
    const dateAdded = "June 1, 2026";
    const isLiked = state.likedTrackIds.includes(track.id);
    
    const isActive = (state.currentTrackIndex === trackGlobalIndex);
    const rowClass = isActive ? "active-row" : "";
    
    const heartIcon = isLiked ? "fa-solid fa-heart liked" : "fa-regular fa-heart";
    const heartClass = isLiked ? "table-row-heart liked" : "table-row-heart";

    const tr = document.createElement("tr");
    tr.className = rowClass;
    tr.setAttribute("data-track-index", trackGlobalIndex);
    tr.innerHTML = `
      <td class="col-index">
        <div class="index-col-content">
          <span class="table-index-num">${index + 1}</span>
          <span class="table-play-icon"><i class="fa-solid ${state.isPlaying && isActive ? 'fa-pause' : 'fa-play'}"></i></span>
        </div>
      </td>
      <td class="col-title">
        <img class="title-art" src="${track.cover}" alt="${track.title}">
        <div class="title-meta">
          <span class="title-name">${track.title}</span>
          <span class="title-artist">${track.artist}</span>
        </div>
      </td>
      <td class="col-album">${track.album}</td>
      <td class="col-date">${dateAdded}</td>
      <td class="col-duration">
        <div class="duration-col-content">
          <button class="${heartClass}" data-track-id="${track.id}" title="Toggle favorite">
            <i class="${heartIcon}"></i>
          </button>
          <span class="row-duration">${track.duration}</span>
          <button class="table-options-btn" data-track-id="${track.id}" title="Playlist Options">
            <i class="fa-solid fa-ellipsis"></i>
          </button>
        </div>
      </td>
    `;

    // Row Click to play
    tr.addEventListener("click", function(e) {
      if (e.target.closest("button")) return; // skip if clicked heart or options
      
      if (isActive) {
        togglePlay();
      } else {
        // Change playlist queue context
        state.queue = plTracks.map(t => tracks.findIndex(tg => tg.id === t.id));
        state.queuePosition = state.queue.indexOf(trackGlobalIndex);
        loadTrack(trackGlobalIndex);
      }
    });

    // Row Heart Trigger
    tr.querySelector(".table-row-heart").addEventListener("click", function(e) {
      e.stopPropagation();
      const tId = this.getAttribute("data-track-id");
      toggleTrackLike(tId);
      renderPlaylistView(playlistId); // Refresh table
    });

    // Row Options Dropdown (Add to Playlist Context Menu)
    tr.querySelector(".table-options-btn").addEventListener("click", function(e) {
      e.stopPropagation();
      const tId = this.getAttribute("data-track-id");
      showTrackContextMenu(e.clientX, e.clientY, tId);
    });

    dom.songsTableBody.appendChild(tr);
  });
}

// Highlight currently playing song row
function highlightActiveTableRow() {
  const activeIndex = state.currentTrackIndex;
  
  document.querySelectorAll("#songs-table-body tr").forEach(row => {
    const rowIdx = parseInt(row.getAttribute("data-track-index"));
    const isRowActive = (rowIdx === activeIndex);
    
    const playIcon = row.querySelector(".table-play-icon i");
    
    if (isRowActive) {
      row.classList.add("active-row");
      if (playIcon) {
        playIcon.className = state.isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
      }
    } else {
      row.classList.remove("active-row");
      if (playIcon) {
        playIcon.className = "fa-solid fa-play";
      }
    }
  });

  // Also sync search rows if active
  document.querySelectorAll("#search-songs-list .compact-track-row").forEach(row => {
    const rowIdx = parseInt(row.getAttribute("data-track-index"));
    const isRowActive = (rowIdx === activeIndex);
    const numIcon = row.querySelector(".row-play-trigger i");
    
    if (isRowActive) {
      row.style.color = "var(--spotify-green)";
      if (numIcon) numIcon.className = state.isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
    } else {
      row.style.color = "var(--text-white)";
      if (numIcon) numIcon.className = "fa-solid fa-music";
    }
  });
}

// 9. DYNAMIC PLAYLISTS & "LIKED SONGS" CRUD
function toggleTrackLike(trackId) {
  const index = state.likedTrackIds.indexOf(trackId);
  const track = tracks.find(t => t.id === trackId);
  
  if (index === -1) {
    state.likedTrackIds.push(trackId);
    triggerNotification(`Added "${track.title}" to Liked Songs.`);
  } else {
    state.likedTrackIds.splice(index, 1);
    triggerNotification(`Removed "${track.title}" from Liked Songs.`);
  }
  
  // Update sidebar Like count
  document.getElementById("lib-liked-count").textContent = state.likedTrackIds.length;
  
  // Sync now playing bar heart
  const activeTrack = tracks[state.currentTrackIndex];
  if (activeTrack.id === trackId) {
    const isNowLiked = state.likedTrackIds.includes(trackId);
    if (isNowLiked) {
      dom.playerHeartBtn.classList.add("liked");
      dom.playerHeartBtn.querySelector("i").className = "fa-solid fa-heart";
      if (dom.fsHeartBtn) {
        dom.fsHeartBtn.classList.add("liked");
        dom.fsHeartBtn.querySelector("i").className = "fa-solid fa-heart";
      }
    } else {
      dom.playerHeartBtn.classList.remove("liked");
      dom.playerHeartBtn.querySelector("i").className = "fa-regular fa-heart";
      if (dom.fsHeartBtn) {
        dom.fsHeartBtn.classList.remove("liked");
        dom.fsHeartBtn.querySelector("i").className = "fa-regular fa-heart";
      }
    }
  }

  // Update active view if Liked Songs is currently opened
  if (state.activeTab === "playlist" && state.activePlaylistId === "liked-songs") {
    renderPlaylistView("liked-songs");
  }
}

function handlePlaylistDelete(playlistId) {
  if (playlistId === "liked-songs") return;
  const plIdx = state.customPlaylists.findIndex(pl => pl.id === playlistId);
  
  if (plIdx !== -1) {
    const plName = state.customPlaylists[plIdx].name;
    state.customPlaylists.splice(plIdx, 1);
    triggerNotification(`Deleted playlist "${plName}".`);
    
    // Sync UI elements
    renderSidebarPlaylistsList();
    navigateToTab("home");
  }
}

function renderSidebarPlaylistsList() {
  const libList = dom.sidebarPlaylists;
  
  // Keep the Liked Songs (Default pin element)
  const likedSongsItem = dom.libLikedCount ? null : document.getElementById("lib-liked-songs");
  document.getElementById("lib-liked-count").textContent = state.likedTrackIds.length;
  
  // Clear any existing custom playlist nodes
  libList.querySelectorAll(".playlist-item:not(#lib-liked-songs)").forEach(node => node.remove());

  // Render each custom playlist
  state.customPlaylists.forEach(pl => {
    const plTracks = tracks.filter(t => pl.tracks.includes(t.id));
    const coverArt = plTracks.length > 0 ? plTracks[0].cover : "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'56' height%3D'56'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23282828'%2F%3E%3C%2Fsvg%3E";
    
    const div = document.createElement("div");
    div.className = "playlist-item";
    if (state.activeTab === "playlist" && state.activePlaylistId === pl.id) {
      div.classList.add("active-list-item");
    }
    div.setAttribute("data-playlist-id", pl.id);
    
    div.innerHTML = `
      <div class="playlist-img-wrapper">
        <img src="${coverArt}" alt="${pl.name}">
      </div>
      <div class="playlist-info">
        <span class="playlist-name">${pl.name}</span>
        <span class="playlist-meta">Playlist &bull; ${pl.tracks.length} songs</span>
      </div>
    `;

    div.addEventListener("click", () => {
      navigateToPlaylist(pl.id);
    });

    libList.appendChild(div);
  });
}

function showCreatePlaylistModal() {
  dom.playlistModal.classList.remove("hidden");
  dom.modalPlaylistName.value = `My Curated Playlist #${state.customPlaylists.length + 1}`;
  dom.modalPlaylistDesc.value = "";
  dom.modalPlaylistName.focus();
}

function hideCreatePlaylistModal() {
  dom.playlistModal.classList.add("hidden");
}

function handlePlaylistCreateSave() {
  const name = dom.modalPlaylistName.value.trim() || `My Playlist #${state.customPlaylists.length + 1}`;
  const desc = dom.modalPlaylistDesc.value.trim() || "A gorgeous custom collection curated by Guest User.";
  
  const newPl = {
    id: `playlist-${Date.now()}`,
    name: name,
    description: desc,
    tracks: []
  };

  state.customPlaylists.push(newPl);
  hideCreatePlaylistModal();
  renderSidebarPlaylistsList();
  
  triggerNotification(`Created playlist "${name}".`);
  navigateToPlaylist(newPl.id);
}

function addTrackToPlaylist(trackId, playlistId) {
  const pl = state.customPlaylists.find(p => p.id === playlistId);
  if (!pl) return;
  
  if (pl.tracks.includes(trackId)) {
    triggerNotification(`"${tracks.find(t => t.id === trackId).title}" is already in this playlist.`);
    return;
  }

  pl.tracks.push(trackId);
  renderSidebarPlaylistsList();
  triggerNotification(`Added track to "${pl.name}".`);
  
  if (state.activeTab === "playlist" && state.activePlaylistId === playlistId) {
    renderPlaylistView(playlistId);
  }
}

function playPlaylistTracks(playlistId) {
  let plTracks = [];
  if (playlistId === "liked-songs") {
    plTracks = tracks.filter(t => state.likedTrackIds.includes(t.id));
  } else {
    const pl = state.customPlaylists.find(p => p.id === playlistId);
    if (pl) plTracks = tracks.filter(t => pl.tracks.includes(t.id));
  }

  if (plTracks.length === 0) {
    triggerNotification("No tracks in this playlist to play.");
    return;
  }

  // Populate Queue
  state.queue = plTracks.map(t => tracks.findIndex(tg => tg.id === t.id));
  state.queuePosition = 0;
  loadTrack(state.queue[0]);
}

// 10. REAL-TIME MULTI-FIELD SEARCH SYSTEM
function handleSearchQuery(query) {
  query = query.trim().toLowerCase();
  
  if (!query) {
    dom.clearSearchBtn.classList.add("hidden");
    dom.searchDefaultState.classList.remove("hidden");
    dom.searchResultsState.classList.add("hidden");
    return;
  }

  dom.clearSearchBtn.classList.remove("hidden");
  dom.searchDefaultState.classList.add("hidden");
  dom.searchResultsState.classList.remove("hidden");

  // Filtering songs
  const matchedTracks = tracks.filter(t => 
    t.title.toLowerCase().includes(query) || 
    t.artist.toLowerCase().includes(query) ||
    t.album.toLowerCase().includes(query) ||
    t.genre.toLowerCase().includes(query)
  );

  // Render Best Match Card (use first match)
  const bestMatchContainer = dom.bestMatchCard;
  if (matchedTracks.length > 0) {
    const match = matchedTracks[0];
    const matchIdx = tracks.findIndex(t => t.id === match.id);
    
    bestMatchContainer.innerHTML = `
      <div class="best-match-img-wrapper">
        <img src="${match.cover}" alt="${match.title}">
      </div>
      <span class="best-match-title">${match.title}</span>
      <div class="best-match-meta">
        <span class="best-match-artist">${match.artist}</span>
        <span class="best-match-badge">${match.genre}</span>
      </div>
      <button class="playlist-card-play-btn" title="Play Now">
        <i class="fa-solid fa-play"></i>
      </button>
    `;
    
    bestMatchContainer.style.display = "flex";
    
    // Bind click to card
    bestMatchContainer.onclick = function(e) {
      loadTrack(matchIdx);
    };
  } else {
    bestMatchContainer.innerHTML = `
      <div style="padding: 24px; text-align: center; color: var(--text-grey);">
        <i class="fa-regular fa-face-frown" style="font-size: 32px; margin-bottom: 8px;"></i>
        <span>No matching results</span>
      </div>
    `;
    bestMatchContainer.onclick = null;
  }

  // Render Track results list
  const songsList = dom.searchSongsList;
  songsList.innerHTML = "";
  
  if (matchedTracks.length === 0) {
    songsList.innerHTML = `<div style="padding: 16px; color: var(--text-grey);">No matching songs found.</div>`;
  } else {
    matchedTracks.slice(0, 4).forEach(track => {
      const idx = tracks.findIndex(t => t.id === track.id);
      const isLiked = state.likedTrackIds.includes(track.id);
      const isCurrent = (state.currentTrackIndex === idx);
      
      const trRow = document.createElement("div");
      trRow.className = "compact-track-row";
      trRow.setAttribute("data-track-index", idx);
      
      if (isCurrent) {
        trRow.style.color = "var(--spotify-green)";
      }

      trRow.innerHTML = `
        <div class="track-row-left">
          <span class="row-play-trigger"><i class="fa-solid ${isCurrent && state.isPlaying ? 'fa-pause' : 'fa-music'}"></i></span>
          <img class="row-img" src="${track.cover}" alt="${track.title}">
          <div class="row-meta-info">
            <span class="row-title">${track.title}</span>
            <span class="row-artist">${track.artist}</span>
          </div>
        </div>
        <div class="track-row-right">
          <button class="row-heart-btn ${isLiked ? 'liked' : ''}" data-track-id="${track.id}">
            <i class="fa-solid fa-heart"></i>
          </button>
          <span class="row-duration">${track.duration}</span>
          <button class="table-options-btn" data-track-id="${track.id}" style="opacity:1"><i class="fa-solid fa-plus"></i></button>
        </div>
      `;

      // Click to play
      trRow.addEventListener("click", function(e) {
        if (e.target.closest("button")) return;
        if (isCurrent) {
          togglePlay();
        } else {
          state.queue = matchedTracks.map(t => tracks.findIndex(tg => tg.id === t.id));
          state.queuePosition = state.queue.indexOf(idx);
          loadTrack(idx);
        }
      });

      // Like
      trRow.querySelector(".row-heart-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        toggleTrackLike(this.getAttribute("data-track-id"));
        handleSearchQuery(dom.searchInput.value); // refresh list
      });

      // Add to playlist direct hook
      trRow.querySelector(".table-options-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        showTrackContextMenu(e.clientX, e.clientY, this.getAttribute("data-track-id"));
      });

      songsList.appendChild(trRow);
    });
  }

  // Render Matching playlists results
  const plResultsSection = dom.searchPlaylistsSection;
  const plResultsGrid = dom.searchPlaylistsGrid;
  plResultsGrid.innerHTML = "";
  
  const matchedPlaylists = state.customPlaylists.filter(pl => 
    pl.name.toLowerCase().includes(query) || pl.description.toLowerCase().includes(query)
  );

  if (matchedPlaylists.length > 0) {
    plResultsSection.classList.remove("hidden");
    matchedPlaylists.forEach(pl => {
      const plTracks = tracks.filter(t => pl.tracks.includes(t.id));
      const pCover = plTracks.length > 0 ? plTracks[0].cover : "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'56' height%3D'56'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23282828'%2F%3E%3C%2Fsvg%3E";
      
      const card = document.createElement("div");
      card.className = "playlist-card";
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${pCover}" alt="${pl.name}">
          <button class="playlist-card-play-btn" title="Play">
            <i class="fa-solid fa-play"></i>
          </button>
        </div>
        <div class="card-info">
          <span class="card-title">${pl.name}</span>
          <span class="card-desc">Playlist &bull; Curated Curations</span>
        </div>
      `;

      card.addEventListener("click", function(e) {
        if (e.target.closest("button")) {
          e.stopPropagation();
          playPlaylistTracks(pl.id);
        } else {
          navigateToPlaylist(pl.id);
        }
      });
      
      plResultsGrid.appendChild(card);
    });
  } else {
    plResultsSection.classList.add("hidden");
  }
}

// Track Context Menu dropdown logic
function showTrackContextMenu(x, y, trackId) {
  // Remove existing dropdown if any
  const oldMenu = document.getElementById("custom-context-menu");
  if (oldMenu) oldMenu.remove();

  const menu = document.createElement("div");
  menu.id = "custom-context-menu";
  menu.style.position = "fixed";
  menu.style.left = `${x - 140}px`;
  menu.style.top = `${y + 10}px`;
  menu.style.backgroundColor = "#282828";
  menu.style.border = "1px solid #333";
  menu.style.borderRadius = "4px";
  menu.style.boxShadow = "0 8px 24px rgba(0,0,0,0.5)";
  menu.style.padding = "4px 0";
  menu.style.zIndex = "9999";
  menu.style.minWidth = "160px";

  // Options
  let html = `<div style="padding: 6px 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--text-grey);">Add to Playlist</div>`;
  
  state.customPlaylists.forEach(pl => {
    html += `
      <div class="context-item" data-pl-id="${pl.id}" style="padding: 8px 16px; font-size: 13px; cursor: pointer; color: var(--text-white); transition: background-color 0.2s;">
        ${pl.name}
      </div>
    `;
  });
  
  html += `
    <div style="border-top: 1px solid #3e3e3e; margin: 4px 0;"></div>
    <div class="context-item" data-action="create-new" style="padding: 8px 16px; font-size: 13px; cursor: pointer; color: var(--spotify-green); font-weight: 600;">
      + Create New Playlist
    </div>
  `;

  menu.innerHTML = html;

  // Bind clicks
  menu.querySelectorAll(".context-item").forEach(item => {
    item.addEventListener("click", function() {
      const plId = this.getAttribute("data-pl-id");
      const action = this.getAttribute("data-action");

      if (plId) {
        addTrackToPlaylist(trackId, plId);
      } else if (action === "create-new") {
        showCreatePlaylistModal();
        // pre-populate name
        dom.modalPlaylistName.value = `Mix for ${tracks.find(t => t.id === trackId).title}`;
        // intercept modal save to inject track
        const defaultSaveHandler = dom.modalSaveBtn.onclick;
        dom.modalSaveBtn.onclick = function() {
          const name = dom.modalPlaylistName.value.trim() || "My Playlist";
          const newPl = {
            id: `playlist-${Date.now()}`,
            name: name,
            description: "Curated mix.",
            tracks: [trackId]
          };
          state.customPlaylists.push(newPl);
          hideCreatePlaylistModal();
          renderSidebarPlaylistsList();
          navigateToPlaylist(newPl.id);
          triggerNotification(`Created playlist "${name}" with 1 track.`);
          
          // restore standard modal trigger
          dom.modalSaveBtn.onclick = handlePlaylistCreateSave;
        };
      }
      menu.remove();
    });

    item.addEventListener("mouseenter", function() {
      this.style.backgroundColor = "rgba(255,255,255,0.08)";
    });
    item.addEventListener("mouseleave", function() {
      this.style.backgroundColor = "transparent";
    });
  });

  document.body.appendChild(menu);

  // Close context menu when clicking outside
  setTimeout(() => {
    document.addEventListener("click", function closeMenu(e) {
      if (!menu.contains(e.target)) {
        menu.remove();
        document.removeEventListener("click", closeMenu);
      }
    });
  }, 10);
}

// 11. LYRICS & QUEUE RIGHT PANEL UTILITIES
function buildLyricsView(track) {
  dom.lyricsContainer.innerHTML = "";
  if (!track.lyrics || track.lyrics.length === 0) {
    dom.lyricsContainer.innerHTML = `<div style="padding: 24px; color: var(--text-grey);">Lyrics not available for this track.</div>`;
    return;
  }

  track.lyrics.forEach((line, index) => {
    const div = document.createElement("div");
    div.className = "lyrics-line";
    div.setAttribute("data-time", line.time);
    div.setAttribute("data-index", index);
    div.textContent = line.text;

    div.addEventListener("click", function() {
      dom.audio.currentTime = line.time;
      playAudio();
    });

    dom.lyricsContainer.appendChild(div);
  });
}

function buildFullscreenLyricsView(track) {
  dom.fsLyricsContainer.innerHTML = "";
  if (!track.lyrics || track.lyrics.length === 0) {
    dom.fsLyricsContainer.innerHTML = `<div style="padding: 24px; color: rgba(255,255,255,0.4); font-size: 24px;">Lyrics not available for this track.</div>`;
    return;
  }

  track.lyrics.forEach((line, index) => {
    const div = document.createElement("div");
    div.className = "fs-lyrics-line";
    div.setAttribute("data-time", line.time);
    div.setAttribute("data-index", index);
    div.textContent = line.text;

    div.addEventListener("click", function() {
      dom.audio.currentTime = line.time;
      playAudio();
    });

    dom.fsLyricsContainer.appendChild(div);
  });
}

function updateLyricsHighlight(currentTime) {
  // 1. Sidebar lyrics
  if (state.drawerMode === "lyrics") {
    const lines = dom.lyricsContainer.querySelectorAll(".lyrics-line");
    if (lines.length > 0) {
      let activeLine = null;
      lines.forEach(line => {
        const t = parseFloat(line.getAttribute("data-time"));
        if (currentTime >= t) {
          activeLine = line;
        }
      });

      if (activeLine) {
        lines.forEach(l => l.classList.remove("active"));
        activeLine.classList.add("active");

        const cHeight = dom.lyricsPanel.offsetHeight;
        const lOffset = activeLine.offsetTop;
        const lHeight = activeLine.offsetHeight;
        
        dom.lyricsPanel.scrollTo({
          top: lOffset - cHeight / 2 + lHeight / 2,
          behavior: "smooth"
        });
      }
    }
  }

  // 2. Fullscreen lyrics
  if (dom.fullscreenOverlay && !dom.fullscreenOverlay.classList.contains("hidden")) {
    const fsLines = dom.fsLyricsContainer.querySelectorAll(".fs-lyrics-line");
    if (fsLines.length > 0) {
      let activeFsLine = null;
      fsLines.forEach(line => {
        const t = parseFloat(line.getAttribute("data-time"));
        if (currentTime >= t) {
          activeFsLine = line;
        }
      });

      if (activeFsLine) {
        fsLines.forEach(l => l.classList.remove("active"));
        activeFsLine.classList.add("active");

        const cHeight = dom.fsLyricsPanel.offsetHeight;
        const lOffset = activeFsLine.offsetTop;
        const lHeight = activeFsLine.offsetHeight;
        
        dom.fsLyricsPanel.scrollTo({
          top: lOffset - cHeight / 2 + lHeight / 2,
          behavior: "smooth"
        });
      }
    }
  }
}

function renderQueueSidebar() {
  // Current track details
  const curTrack = tracks[state.currentTrackIndex];
  dom.queueCurrentTrack.innerHTML = `
    <div class="queue-track-row" style="background: none; padding:0">
      <div class="queue-row-left">
        <img class="queue-row-img" src="${curTrack.cover}" alt="${curTrack.title}">
        <div class="queue-row-meta">
          <span class="queue-row-title" style="color: var(--spotify-green);">${curTrack.title}</span>
          <span class="queue-row-artist">${curTrack.artist}</span>
        </div>
      </div>
      <span class="row-duration" style="font-size: 12px; color: var(--text-grey);">${curTrack.duration}</span>
    </div>
  `;

  // Next up tracks in queue list
  const queueList = dom.queueListContainer;
  queueList.innerHTML = "";

  // Get index list of upcoming songs based on queue position
  const activeQueuePos = state.queue.indexOf(state.currentTrackIndex);
  let upcomingIndices = [];
  
  if (activeQueuePos !== -1) {
    for (let i = activeQueuePos + 1; i < state.queue.length; i++) {
      upcomingIndices.push(state.queue[i]);
    }
  }

  if (upcomingIndices.length === 0) {
    queueList.innerHTML = `<div style="padding: 12px 0; color: var(--text-grey); font-size: 13px;">Queue is empty. It will auto-wrap or load new tracks.</div>`;
    return;
  }

  upcomingIndices.forEach((trackIdx, index) => {
    const track = tracks[trackIdx];
    const div = document.createElement("div");
    div.className = "queue-track-row";
    div.innerHTML = `
      <div class="queue-row-left">
        <img class="queue-row-img" src="${track.cover}" alt="${track.title}">
        <div class="queue-row-meta">
          <span class="queue-row-title">${track.title}</span>
          <span class="queue-row-artist">${track.artist}</span>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:8px;">
        <span class="row-duration" style="font-size:12px; color: var(--text-grey);">${track.duration}</span>
        <button class="queue-remove-btn" data-index="${index}" title="Remove from queue"><i class="fa-regular fa-circle-xmark"></i></button>
      </div>
    `;

    // Click row to play instantly
    div.addEventListener("click", (e) => {
      if (e.target.closest(".queue-remove-btn")) return;
      loadTrack(trackIdx);
    });

    // Remove from queue click trigger
    div.querySelector(".queue-remove-btn").addEventListener("click", function(e) {
      e.stopPropagation();
      const removeIdx = parseInt(this.getAttribute("data-index"));
      const actualQueuePosIdx = activeQueuePos + 1 + removeIdx;
      state.queue.splice(actualQueuePosIdx, 1);
      renderQueueSidebar();
      triggerNotification("Track removed from play queue.");
    });

    queueList.appendChild(div);
  });
}

function toggleDrawerMode(mode) {
  if (state.drawerMode === mode) {
    // close drawer
    state.drawerMode = "closed";
    dom.rightDrawer.classList.remove("open");
    dom.utilLyrics.classList.remove("active");
    dom.utilQueue.classList.remove("active");
  } else {
    state.drawerMode = mode;
    dom.rightDrawer.classList.add("open");
    
    // Toggle active state icons
    dom.utilLyrics.classList.remove("active");
    dom.utilQueue.classList.remove("active");
    
    if (mode === "lyrics") {
      dom.drawerTitle.textContent = "Lyrics";
      dom.lyricsPanel.classList.remove("hidden");
      dom.queuePanel.classList.add("hidden");
      dom.utilLyrics.classList.add("active");
      buildLyricsView(tracks[state.currentTrackIndex]);
    } else if (mode === "queue") {
      dom.drawerTitle.textContent = "Play Queue";
      dom.lyricsPanel.classList.add("hidden");
      dom.queuePanel.classList.remove("hidden");
      dom.utilQueue.classList.add("active");
      renderQueueSidebar();
    }
  }
}

function syncPlaybackStateIcons() {
  // Shuffle
  dom.ctrlShuffle.classList.toggle("active", state.isShuffle);
  if (dom.fsShuffle) {
    dom.fsShuffle.classList.toggle("active", state.isShuffle);
  }
  
  // Repeat
  if (state.isRepeat === "off") {
    dom.ctrlRepeat.className = "control-btn";
    if (dom.fsRepeat) dom.fsRepeat.className = "control-btn fs-ctrl-btn";
  } else if (state.isRepeat === "all") {
    dom.ctrlRepeat.className = "control-btn active";
    if (dom.fsRepeat) dom.fsRepeat.className = "control-btn fs-ctrl-btn active";
  } else {
    dom.ctrlRepeat.className = "control-btn active active-one";
    if (dom.fsRepeat) dom.fsRepeat.className = "control-btn fs-ctrl-btn active active-one";
  }
}

// 12. FULL SCREEN TOGGLE MODE
function toggleFullScreen() {
  const isOverlayHidden = dom.fullscreenOverlay.classList.contains("hidden");
  
  if (isOverlayHidden) {
    // Open Overlay
    dom.fullscreenOverlay.classList.remove("hidden");
    
    // Sync metadata
    const track = tracks[state.currentTrackIndex];
    dom.fsAlbumArt.src = track.cover;
    dom.fsTrackTitle.textContent = track.title;
    dom.fsTrackArtist.textContent = track.artist;
    dom.fsBgBlur.style.backgroundImage = `url('${track.cover}')`;
    buildFullscreenLyricsView(track);
    syncPlaybackStateIcons();
    
    // Update play button
    dom.fsPlayPause.innerHTML = `<i class="fa-solid ${state.isPlaying ? 'fa-pause' : 'fa-play'}"></i>`;
    dom.fsPlayPause.title = state.isPlaying ? "Pause" : "Play";

    // Request browser fullscreen too if possible
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.log("Iframe fullscreen blocked:", err));
    }
  } else {
    // Close Overlay
    dom.fullscreenOverlay.classList.add("hidden");
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(err => console.log("Exit fullscreen blocked:", err));
    }
  }
}

// 13. TOAST NOTIFICATIONS UTILITY
function triggerNotification(msg) {
  // Remove older toasts
  const oldToast = document.querySelector(".spotify-toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.className = "spotify-toast";
  toast.style.position = "fixed";
  toast.style.bottom = "100px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.backgroundColor = "#2e77d0";
  toast.style.color = "#ffffff";
  toast.style.padding = "12px 24px";
  toast.style.borderRadius = "4px";
  toast.style.boxShadow = "0 8px 16px rgba(0,0,0,0.3)";
  toast.style.fontSize = "14px";
  toast.style.fontWeight = "600";
  toast.style.zIndex = "99999";
  toast.style.animation = "toast-enter 0.25s ease-out";
  toast.innerHTML = `<i class="fa-solid fa-circle-info" style="margin-right: 8px;"></i> ${msg}`;

  document.body.appendChild(toast);

  // Keyframe styles
  if (!document.getElementById("toast-keyframes")) {
    const style = document.createElement("style");
    style.id = "toast-keyframes";
    style.innerHTML = `
      @keyframes toast-enter {
        from { bottom: 80px; opacity: 0; }
        to { bottom: 100px; opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = "toast-exit 0.25s ease-in";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

// 14. INTERACTIVE EVENT BINDINGS
function registerEventListeners() {
  // Tab/Routing triggers
  dom.navHome.addEventListener("click", () => navigateToTab("home"));
  dom.navSearch.addEventListener("click", () => navigateToTab("search"));
  dom.logoHome.addEventListener("click", (e) => {
    e.preventDefault();
    navigateToTab("home");
  });
  
  // Back arrow triggers
  dom.headerPrevBtn.addEventListener("click", handleGoBack);
  
  // Custom Playlist Modals
  dom.createPlaylistBtn.addEventListener("click", showCreatePlaylistModal);
  dom.closeModalBtn.addEventListener("click", hideCreatePlaylistModal);
  dom.modalCancelBtn.addEventListener("click", hideCreatePlaylistModal);
  dom.modalSaveBtn.addEventListener("click", handlePlaylistCreateSave);
  
  // Modal save on Enter
  dom.modalPlaylistName.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handlePlaylistCreateSave();
  });
  
  // Default Liked Songs item trigger
  document.getElementById("lib-liked-songs").addEventListener("click", () => {
    navigateToPlaylist("liked-songs");
  });

  // Track playback controls
  dom.ctrlPlayPause.addEventListener("click", togglePlay);
  dom.ctrlNext.addEventListener("click", nextTrack);
  dom.ctrlPrev.addEventListener("click", prevTrack);
  
  // Playback States toggling
  dom.ctrlShuffle.addEventListener("click", () => {
    state.isShuffle = !state.isShuffle;
    syncPlaybackStateIcons();
    triggerNotification(state.isShuffle ? "Shuffle is ON" : "Shuffle is OFF");
  });
  
  dom.ctrlRepeat.addEventListener("click", () => {
    if (state.isRepeat === "off") {
      state.isRepeat = "all";
    } else if (state.isRepeat === "all") {
      state.isRepeat = "one";
    } else {
      state.isRepeat = "off";
    }
    syncPlaybackStateIcons();
    triggerNotification(`Repeat mode set to: ${state.isRepeat.toUpperCase()}`);
  });

  // Slider inputs
  dom.progressSlider.addEventListener("input", handleProgressInput);
  dom.progressSlider.addEventListener("change", handleProgressChange);
  
  dom.volumeSlider.addEventListener("input", handleVolumeInput);
  dom.utilVolume.addEventListener("click", toggleMute);

  // Playbar Heart
  dom.playerHeartBtn.addEventListener("click", () => {
    toggleTrackLike(tracks[state.currentTrackIndex].id);
  });

  // Drawer slider buttons
  dom.utilLyrics.addEventListener("click", () => toggleDrawerMode("lyrics"));
  dom.utilQueue.addEventListener("click", () => toggleDrawerMode("queue"));
  dom.closeDrawerBtn.addEventListener("click", () => toggleDrawerMode(state.drawerMode));

  // Search input handlers
  dom.searchInput.addEventListener("input", (e) => {
    handleSearchQuery(e.target.value);
  });
  
  dom.clearSearchBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    handleSearchQuery("");
  });

  // Main viewport play button triggers
  dom.playlistMainPlay.addEventListener("click", () => {
    playPlaylistTracks(state.activePlaylistId);
  });
  
  dom.playlistHeartToggle.addEventListener("click", () => {
    handlePlaylistDelete(state.activePlaylistId);
  });

  // Search inside playlist
  dom.playlistSearchInput.addEventListener("input", function(e) {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll("#songs-table-body tr").forEach(row => {
      const title = row.querySelector(".title-name").textContent.toLowerCase();
      const art = row.querySelector(".title-artist").textContent.toLowerCase();
      
      if (title.includes(q) || art.includes(q)) {
        row.style.display = "table-row";
      } else {
        row.style.display = "none";
      }
    });
  });

  // Full Screen
  dom.utilFullscreen.addEventListener("click", toggleFullScreen);

  // Fullscreen Overlay Event Listeners
  if (dom.fsCloseBtn) {
    dom.fsCloseBtn.addEventListener("click", toggleFullScreen);
    
    dom.fsPlayPause.addEventListener("click", togglePlay);
    dom.fsNext.addEventListener("click", nextTrack);
    dom.fsPrev.addEventListener("click", prevTrack);
    
    dom.fsShuffle.addEventListener("click", () => {
      state.isShuffle = !state.isShuffle;
      syncPlaybackStateIcons();
      triggerNotification(state.isShuffle ? "Shuffle is ON" : "Shuffle is OFF");
    });
    
    dom.fsRepeat.addEventListener("click", () => {
      if (state.isRepeat === "off") {
        state.isRepeat = "all";
      } else if (state.isRepeat === "all") {
        state.isRepeat = "one";
      } else {
        state.isRepeat = "off";
      }
      syncPlaybackStateIcons();
      triggerNotification(`Repeat mode set to: ${state.isRepeat.toUpperCase()}`);
    });
    
    dom.fsHeartBtn.addEventListener("click", () => {
      toggleTrackLike(tracks[state.currentTrackIndex].id);
      const isNowLiked = state.likedTrackIds.includes(tracks[state.currentTrackIndex].id);
      dom.fsHeartBtn.classList.toggle("liked", isNowLiked);
      dom.fsHeartBtn.querySelector("i").className = isNowLiked ? "fa-solid fa-heart" : "fa-regular fa-heart";
    });
    
    // Scrubbing in fullscreen
    dom.fsProgressSlider.addEventListener("input", (e) => {
      const pct = e.target.value;
      dom.fsProgressFill.style.width = `${pct}%`;
      dom.fsProgressHandle.style.left = `${pct}%`;
      if (dom.audio.duration) {
        dom.fsTimeCurrent.textContent = formatTime((pct / 100) * dom.audio.duration);
      }
    });
    dom.fsProgressSlider.addEventListener("change", (e) => {
      const pct = e.target.value;
      if (dom.audio.duration) {
        dom.audio.currentTime = (pct / 100) * dom.audio.duration;
      }
    });
  }

  // Floating header color scrolling overlay logic
  dom.viewContent.addEventListener("scroll", function() {
    if (this.scrollTop > 50) {
      dom.mainHeader.classList.add("scrolled");
    } else {
      dom.mainHeader.classList.remove("scrolled");
    }
  });

  // Keyboard controls shortcut
  document.addEventListener("keydown", function(e) {
    // ignore if input is focused
    if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") return;
    
    if (e.code === "Space") {
      e.preventDefault();
      togglePlay();
    }

    if (e.key === "Escape" && !dom.fullscreenOverlay.classList.contains("hidden")) {
      e.preventDefault();
      toggleFullScreen();
    }
  });
}

// 15. INITIALIZE APPLICATION
function startApp() {
  registerEventListeners();
  initAudio();
  loadTrack(0, false); // load first track (Never Coming Down) but pause
  renderSidebarPlaylistsList();
  renderHomeView();
  renderSearchView();
}

// Start execution
window.addEventListener("DOMContentLoaded", startApp);
