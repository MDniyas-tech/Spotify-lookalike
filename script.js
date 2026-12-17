const TRACKS = [
    {
        id: "tiny-shell",
        title: "Tiny Shell",
        artist: "Blue Deer, Nyles Lannon",
        album: "Coastal Drift",
        category: "chill",
        url: "https://res.cloudinary.com/dysr8rp4x/video/upload/v1779341314/Tiny_Shell_-_Blue_Deer_Nyles_Lannon_jpsyfs.mp3",
        cover: "assets/tiny_shell.png",
        accent: "rgba(96, 150, 180, 0.44)",
        accentSecondary: "rgba(30, 215, 96, 0.25)",
        listeners: "428,190 monthly listeners",
        bio: "Atmospheric indie soundscapes blending warm analog textures, shoreline field recordings, and delicate vocal harmonies.",
        duration: "--:--"
    },
    {
        id: "chase-the-sun",
        title: "Chase The Sun",
        artist: "Bel Tempo",
        album: "Neon Horizon",
        category: "upbeat",
        url: "https://res.cloudinary.com/dysr8rp4x/video/upload/v1779341313/Chase_The_Sun_-_Bel_Tempo_mry12p.mp3",
        cover: "assets/chase_the_sun.png",
        accent: "rgba(218, 68, 155, 0.46)",
        accentSecondary: "rgba(255, 130, 67, 0.28)",
        listeners: "812,450 monthly listeners",
        bio: "Driving electronic rhythms and luminous synthwave arpeggios crafted for late-night highway drives and golden-hour energy.",
        duration: "--:--"
    },
    {
        id: "turn-in-the-sun",
        title: "Turn In The Sun",
        artist: "Simon Herody",
        album: "Meadow Sessions",
        category: "chill",
        url: "https://res.cloudinary.com/dysr8rp4x/video/upload/v1779341311/Turn_In_The_Sun_-_Simon_Herody_tzigic.mp3",
        cover: "assets/turn_in_the_sun.png",
        accent: "rgba(202, 168, 65, 0.44)",
        accentSecondary: "rgba(74, 186, 112, 0.26)",
        listeners: "315,720 monthly listeners",
        bio: "Sun-drenched acoustic guitar melodies and warm folk storytelling inspired by quiet mornings in open fields.",
        duration: "--:--"
    },
    {
        id: "working",
        title: "Working",
        artist: "Cory Barker feat. Jordan King",
        album: "City After Hours",
        category: "music",
        url: "https://res.cloudinary.com/dysr8rp4x/video/upload/v1779341307/Working_-_Cory_Barker_feat._Jordan_King_dsoell.mp3",
        cover: "assets/working.png",
        accent: "rgba(147, 82, 214, 0.46)",
        accentSecondary: "rgba(240, 120, 75, 0.26)",
        listeners: "640,900 monthly listeners",
        bio: "Modern soulful R&B grooves anchored by crisp percussion, electric keys, and Jordan King's expressive vocal delivery.",
        duration: "--:--"
    },
    {
        id: "tonight-again",
        title: "Tonight Again",
        artist: "Rod Kim feat. Mostly Moss",
        album: "Electric Ballroom",
        category: "upbeat",
        url: "https://res.cloudinary.com/dysr8rp4x/video/upload/v1779341306/Tonight_Again_-_Rod_Kim_feat._Mostly_Moss_q8jeyi.mp3",
        cover: "assets/tonight_again.png",
        accent: "rgba(235, 92, 120, 0.46)",
        accentSecondary: "rgba(88, 101, 242, 0.28)",
        listeners: "954,310 monthly listeners",
        bio: "High-energy nu-disco anthems packed with shimmering basslines, sparkling synths, and dancefloor momentum.",
        duration: "--:--"
    }
];

const DEFAULT_PLAYLISTS = [
    {
        id: "daily-mix-1",
        name: "Daily Mix 1",
        type: "playlist",
        subtitle: "Made for you • Blue Deer, Simon Herody and more",
        cover: "assets/tiny_shell.png",
        accent: "rgba(96, 150, 180, 0.36)",
        trackIds: ["tiny-shell", "turn-in-the-sun", "working"]
    },
    {
        id: "night-drive",
        name: "Midnight Synth & Disco",
        type: "playlist",
        subtitle: "Playlist • Bel Tempo, Rod Kim",
        cover: "assets/chase_the_sun.png",
        accent: "rgba(218, 68, 155, 0.38)",
        trackIds: ["chase-the-sun", "tonight-again", "working"]
    },
    {
        id: "sunlit-acoustics",
        name: "Sunlit Acoustics",
        type: "playlist",
        subtitle: "Playlist • Warm folk & indie essentials",
        cover: "assets/turn_in_the_sun.png",
        accent: "rgba(202, 168, 65, 0.35)",
        trackIds: ["turn-in-the-sun", "tiny-shell"]
    },
    {
        id: "city-grooves",
        name: "Late Night R&B",
        type: "playlist",
        subtitle: "Playlist • Cory Barker, Jordan King",
        cover: "assets/working.png",
        accent: "rgba(147, 82, 214, 0.38)",
        trackIds: ["working", "tiny-shell", "tonight-again"]
    }
];

const GENRES = [
    { name: "Indie Chill", color: "#2d46b9", cover: "assets/tiny_shell.png", filter: "chill" },
    { name: "Synthwave", color: "#b91d73", cover: "assets/chase_the_sun.png", filter: "upbeat" },
    { name: "Acoustic Folk", color: "#8c6723", cover: "assets/turn_in_the_sun.png", filter: "chill" },
    { name: "R&B Soul", color: "#503750", cover: "assets/working.png", filter: "music" },
    { name: "Disco Pop", color: "#c9385b", cover: "assets/tonight_again.png", filter: "upbeat" }
];

const SVG_ICONS = {
    play: `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/></svg>`,
    pause: `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>`,
    playLg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>`,
    pauseLg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>`,
    plusCircle: `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/><path d="M11.75 8a.75.75 0 0 1-.75.75H8.75V11a.75.75 0 0 1-1.5 0V8.75H5a.75.75 0 0 1 0-1.5h2.25V5a.75.75 0 0 1 1.5 0v2.25H11a.75.75 0 0 1 .75.75z"/></svg>`,
    checkCircle: `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm11.748-1.97a.75.75 0 0 0-1.06-1.06l-4.47 4.47-1.405-1.406a.75.75 0 1 0-1.061 1.06l2.466 2.467 5.53-5.53z"/></svg>`,
    heartFilled: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    volHigh: `<path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"/><path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127v1.55z"/>`,
    volLow: `<path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"/>`,
    volMute: `<path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06z"/><path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.642 3.642 0 0 0-1.33 4.967 3.639 3.639 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.73 4.73 0 0 1-1.5-.694v1.3L2.817 9.852a2.141 2.141 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694V1.5z"/>`
};

// App State
const state = {
    currentTrackIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: "off", // "off" | "all" | "one"
    volume: 0.8,
    isMuted: false,
    likedIds: JSON.parse(localStorage.getItem("spotify_liked_ids") || '["tiny-shell","chase-the-sun"]'),
    playlists: [...DEFAULT_PLAYLISTS],
    activeView: "home", // "home" | "detail" | "search"
    activeCategory: "all",
    activeLibFilter: "all",
    activeDetailId: null, // "liked" or playlist id
    rightPanelMode: "np", // "np" | "queue" | "closed"
    isDraggingProgress: false,
    isDraggingVolume: false
};

const audio = new Audio();
audio.volume = state.volume;
audio.preload = "metadata";

// DOM Cache
const dom = {
    workspaceGrid: document.getElementById("workspace-grid"),
    librarySidebar: document.getElementById("library-sidebar"),
    libraryList: document.getElementById("library-list"),
    ambientBackdrop: document.getElementById("ambient-backdrop"),
    greetingHeading: document.getElementById("greeting-heading"),
    quickPicksGrid: document.getElementById("quick-picks-grid"),
    madeForYouGrid: document.getElementById("made-for-you-grid"),
    tracklistRows: document.getElementById("tracklist-rows"),
    homeView: document.getElementById("home-view"),
    detailView: document.getElementById("detail-view"),
    searchView: document.getElementById("search-view"),
    detailCoverWrap: document.getElementById("detail-cover-wrap"),
    detailCoverImg: document.getElementById("detail-cover-img"),
    detailType: document.getElementById("detail-type"),
    detailTitle: document.getElementById("detail-title"),
    detailSubtitle: document.getElementById("detail-subtitle"),
    detailTracklistRows: document.getElementById("detail-tracklist-rows"),
    detailPlayBtn: document.getElementById("detail-play-btn"),
    detailShuffleBtn: document.getElementById("detail-shuffle-btn"),
    searchInput: document.getElementById("global-search-input"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    searchHeading: document.getElementById("search-heading"),
    searchCardsGrid: document.getElementById("search-cards-grid"),
    browseGenresGrid: document.getElementById("browse-genres-grid"),
    rightPanel: document.getElementById("right-panel"),
    rightPanelTitle: document.getElementById("right-panel-title"),
    npPanelBody: document.getElementById("now-playing-panel-body"),
    queuePanelBody: document.getElementById("queue-panel-body"),
    npPanelCover: document.getElementById("np-panel-cover"),
    npPanelTitle: document.getElementById("np-panel-title"),
    npPanelArtist: document.getElementById("np-panel-artist"),
    npPanelLikeBtn: document.getElementById("np-panel-like-btn"),
    aboutArtistBanner: document.getElementById("about-artist-banner"),
    aboutArtistName: document.getElementById("about-artist-name"),
    aboutArtistListeners: document.getElementById("about-artist-listeners"),
    aboutArtistBio: document.getElementById("about-artist-bio"),
    queueNextItem: document.getElementById("queue-next-item"),
    queueCurrentSlot: document.getElementById("queue-current-slot"),
    queueUpcomingList: document.getElementById("queue-upcoming-list"),
    currentAlbumArt: document.getElementById("current-album-art"),
    currentSongTitle: document.getElementById("current-song-title"),
    currentSongArtist: document.getElementById("current-song-artist"),
    playerLikeBtn: document.getElementById("player-like-btn"),
    playPauseBtn: document.getElementById("play-pause-btn"),
    prevBtn: document.getElementById("prev-btn"),
    nextBtn: document.getElementById("next-btn"),
    shuffleBtn: document.getElementById("shuffle-btn"),
    repeatBtn: document.getElementById("repeat-btn"),
    progressContainer: document.getElementById("progress-container"),
    progressBar: document.getElementById("progress-bar"),
    currentTimeEl: document.getElementById("current-time"),
    totalDurationEl: document.getElementById("total-duration"),
    npViewBtn: document.getElementById("np-view-btn"),
    queueBtn: document.getElementById("queue-btn"),
    muteBtn: document.getElementById("mute-btn"),
    volumeIcon: document.getElementById("volume-icon"),
    volumeContainer: document.getElementById("volume-container"),
    volumeSlider: document.getElementById("volume-slider"),
    toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2400);
}

function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function setGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) dom.greetingHeading.textContent = "Good morning";
    else if (hour < 18) dom.greetingHeading.textContent = "Good afternoon";
    else dom.greetingHeading.textContent = "Good evening";
}

function preloadTrackDurations() {
    TRACKS.forEach((track) => {
        const probe = new Audio();
        probe.preload = "metadata";
        probe.src = track.url;
        probe.addEventListener("loadedmetadata", () => {
            if (Number.isFinite(probe.duration)) {
                track.duration = formatTime(probe.duration);
                renderAllTracklists();
            }
        });
    });
}

function getCurrentTrack() {
    return TRACKS[state.currentTrackIndex];
}

function isLiked(trackId) {
    return state.likedIds.includes(trackId);
}

function toggleLike(trackId, event) {
    if (event) event.stopPropagation();
    const idx = state.likedIds.indexOf(trackId);
    if (idx === -1) {
        state.likedIds.push(trackId);
        showToast("Added to Liked Songs");
    } else {
        state.likedIds.splice(idx, 1);
        showToast("Removed from Liked Songs");
    }
    localStorage.setItem("spotify_liked_ids", JSON.stringify(state.likedIds));
    syncUI();
}

function loadTrack(index, autoplay = false) {
    state.currentTrackIndex = (index + TRACKS.length) % TRACKS.length;
    const track = getCurrentTrack();
    if (audio.src !== track.url) {
        audio.src = track.url;
    }
    dom.progressBar.style.width = "0%";
    dom.currentTimeEl.textContent = "0:00";
    dom.totalDurationEl.textContent = track.duration !== "--:--" ? track.duration : "0:00";

    if (autoplay) {
        playAudio();
    }
    syncUI();
}

function playAudio() {
    const playPromise = audio.play();
    state.isPlaying = true;
    if (playPromise !== undefined) {
        playPromise.catch((err) => {
            console.warn("Audio playback interrupted or blocked:", err);
            state.isPlaying = false;
            syncPlayButtons();
        });
    }
    syncUI();
}

function pauseAudio() {
    audio.pause();
    state.isPlaying = false;
    syncUI();
}

function togglePlayTrack(index) {
    if (index === state.currentTrackIndex) {
        if (state.isPlaying) pauseAudio();
        else playAudio();
    } else {
        loadTrack(index, true);
    }
}

function nextTrack() {
    if (state.isShuffle && TRACKS.length > 1) {
        let randIdx;
        do {
            randIdx = Math.floor(Math.random() * TRACKS.length);
        } while (randIdx === state.currentTrackIndex);
        loadTrack(randIdx, true);
    } else {
        loadTrack(state.currentTrackIndex + 1, true);
    }
}

function prevTrack() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    loadTrack(state.currentTrackIndex - 1, true);
}

// Rendering Functions
function renderLibrary() {
    const items = [];

    if (state.activeLibFilter === "all" || state.activeLibFilter === "playlist") {
        items.push(`
            <div class="lib-item ${state.activeView === "detail" && state.activeDetailId === "liked" ? "active" : ""}" data-open-detail="liked">
                <div class="lib-cover liked-gradient">${SVG_ICONS.heartFilled}</div>
                <div class="lib-item-text">
                    <div class="lib-item-title">Liked Songs</div>
                    <div class="lib-item-sub">Playlist • ${state.likedIds.length} songs</div>
                </div>
            </div>
        `);

        state.playlists.forEach((pl) => {
            const isActive = state.activeView === "detail" && state.activeDetailId === pl.id;
            items.push(`
                <div class="lib-item ${isActive ? "active" : ""}" data-open-detail="${pl.id}">
                    <img class="lib-cover" src="${pl.cover}" alt="${pl.name}">
                    <div class="lib-item-text">
                        <div class="lib-item-title">${pl.name}</div>
                        <div class="lib-item-sub">Playlist • ${pl.trackIds.length} songs</div>
                    </div>
                </div>
            `);
        });
    }

    if (state.activeLibFilter === "all" || state.activeLibFilter === "artist") {
        TRACKS.forEach((track, idx) => {
            const isPlayingThis = idx === state.currentTrackIndex && state.isPlaying;
            items.push(`
                <div class="lib-item ${isPlayingThis ? "playing-item" : ""}" data-play-index="${idx}">
                    <img class="lib-cover round" src="${track.cover}" alt="${track.artist}">
                    <div class="lib-item-text">
                        <div class="lib-item-title">${track.artist}</div>
                        <div class="lib-item-sub">Artist</div>
                    </div>
                </div>
            `);
        });
    }

    dom.libraryList.innerHTML = items.join("");
}

function getFilteredTracks() {
    if (state.activeCategory === "all") return TRACKS;
    return TRACKS.filter((t) => t.category === state.activeCategory);
}

function renderQuickPicks() {
    const quickItems = [
        {
            type: "liked",
            title: "Liked Songs",
            cover: null,
            accent: "rgba(92, 62, 224, 0.42)"
        },
        ...TRACKS.map((track, idx) => ({
            type: "track",
            index: idx,
            title: track.title,
            cover: track.cover,
            accent: track.accent
        }))
    ];

    dom.quickPicksGrid.innerHTML = quickItems.map((item) => {
        const isTrack = item.type === "track";
        const isCurrent = isTrack && item.index === state.currentTrackIndex;
        const isPlayingThis = isCurrent && state.isPlaying;
        const coverHtml = isTrack
            ? `<img src="${item.cover}" alt="${item.title}">`
            : `<div class="lib-cover liked-gradient" style="width:64px;height:64px;border-radius:0;">${SVG_ICONS.heartFilled}</div>`;

        return `
            <div class="quick-card ${isCurrent ? "active" : ""} ${isPlayingThis ? "is-playing" : ""}"
                 data-accent="${item.accent}"
                 ${isTrack ? `data-play-index="${item.index}"` : `data-open-detail="liked"`}>
                ${coverHtml}
                <span class="quick-card-title">${item.title}</span>
                <button class="card-play-fab" aria-label="Play ${item.title}">
                    ${isPlayingThis ? SVG_ICONS.pause : SVG_ICONS.play}
                </button>
            </div>
        `;
    }).join("");
}

function renderMadeForYou() {
    const filtered = getFilteredTracks();
    dom.madeForYouGrid.innerHTML = filtered.map((track) => {
        const realIdx = TRACKS.findIndex((t) => t.id === track.id);
        const isCurrent = realIdx === state.currentTrackIndex;
        const isPlayingThis = isCurrent && state.isPlaying;
        return `
            <div class="media-card ${isCurrent ? "active" : ""} ${isPlayingThis ? "is-playing" : ""}"
                 data-play-index="${realIdx}" data-accent="${track.accent}">
                <div class="media-card-img-wrap">
                    <img src="${track.cover}" alt="${track.title}">
                    <button class="card-play-fab" aria-label="Play ${track.title}">
                        ${isPlayingThis ? SVG_ICONS.pause : SVG_ICONS.play}
                    </button>
                </div>
                <div class="media-card-title">${track.title}</div>
                <div class="media-card-desc">${track.artist}</div>
            </div>
        `;
    }).join("");
}

function buildTrackRowsHtml(tracksList) {
    if (!tracksList.length) {
        return `<p style="color:var(--text-secondary);padding:16px 8px;font-size:14px;">No songs in this collection yet. Click the + icon next to any song to add it to Liked Songs.</p>`;
    }
    return tracksList.map((track, rowNum) => {
        const realIdx = TRACKS.findIndex((t) => t.id === track.id);
        const isCurrent = realIdx === state.currentTrackIndex;
        const isPlayingThis = isCurrent && state.isPlaying;
        const liked = isLiked(track.id);

        const indexContent = isPlayingThis
            ? `<div class="eq-bars"><span></span><span></span><span></span><span></span></div>`
            : `<span class="track-index-num">${rowNum + 1}</span>`;

        return `
            <div class="track-row ${isCurrent ? "active" : ""}" data-play-index="${realIdx}">
                <div class="track-index-cell">
                    ${indexContent}
                    <span class="track-hover-play">${isPlayingThis ? SVG_ICONS.pause : SVG_ICONS.play}</span>
                </div>
                <div class="track-title-cell">
                    <img src="${track.cover}" alt="${track.title}">
                    <div class="track-name-group">
                        <div class="track-name">${track.title}</div>
                        <div class="track-artist">${track.artist}</div>
                    </div>
                </div>
                <div class="track-album">${track.album}</div>
                <button class="track-like-btn ${liked ? "liked" : ""}" data-like-id="${track.id}" title="${liked ? "Remove from Liked Songs" : "Save to Liked Songs"}">
                    ${liked ? SVG_ICONS.checkCircle : SVG_ICONS.plusCircle}
                </button>
                <div class="track-duration">${track.duration}</div>
            </div>
        `;
    }).join("");
}

function renderAllTracklists() {
    dom.tracklistRows.innerHTML = buildTrackRowsHtml(getFilteredTracks());
    if (state.activeView === "detail" && state.activeDetailId) {
        renderDetailView(state.activeDetailId);
    }
}

function renderDetailView(detailId) {
    state.activeDetailId = detailId;
    let title = "";
    let subtitle = "";
    let tracksList = [];
    let accent = "rgba(92, 62, 224, 0.45)";

    if (detailId === "liked") {
        title = "Liked Songs";
        tracksList = TRACKS.filter((t) => isLiked(t.id));
        subtitle = `M • ${tracksList.length} ${tracksList.length === 1 ? "song" : "songs"}`;
        dom.detailType.textContent = "Playlist";
        dom.detailCoverWrap.classList.add("liked-hero-cover");
        dom.detailCoverWrap.innerHTML = `<svg viewBox="0 0 24 24" width="74" height="74" fill="#ffffff"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    } else {
        const pl = state.playlists.find((p) => p.id === detailId) || state.playlists[0];
        title = pl.name;
        tracksList = TRACKS.filter((t) => pl.trackIds.includes(t.id));
        subtitle = `${pl.subtitle} • ${tracksList.length} songs`;
        accent = pl.accent;
        dom.detailType.textContent = "Playlist";
        dom.detailCoverWrap.classList.remove("liked-hero-cover");
        dom.detailCoverWrap.innerHTML = `<img src="${pl.cover}" alt="${pl.name}">`;
    }

    dom.detailTitle.textContent = title;
    dom.detailSubtitle.textContent = subtitle;
    dom.detailTracklistRows.innerHTML = buildTrackRowsHtml(tracksList);
    setAmbientColor(accent);

    const isCollectionPlaying = state.isPlaying && tracksList.some((t) => t.id === getCurrentTrack().id);
    dom.detailPlayBtn.innerHTML = isCollectionPlaying ? SVG_ICONS.pauseLg : SVG_ICONS.playLg;
}

function renderSearchView(query = "") {
    const q = query.trim().toLowerCase();
    if (!q) {
        dom.searchHeading.textContent = "Browse all";
        dom.searchCardsGrid.innerHTML = "";
        dom.browseGenresGrid.classList.remove("hidden");
        dom.browseGenresGrid.innerHTML = GENRES.map((g) => `
            <div class="genre-tile" style="background-color:${g.color}" data-genre-filter="${g.filter}">
                <span>${g.name}</span>
                <img src="${g.cover}" alt="${g.name}">
            </div>
        `).join("");
        return;
    }

    dom.browseGenresGrid.classList.add("hidden");
    const matches = TRACKS.filter(
        (t) =>
            t.title.toLowerCase().includes(q) ||
            t.artist.toLowerCase().includes(q) ||
            t.album.toLowerCase().includes(q)
    );

    dom.searchHeading.textContent = matches.length
        ? `Top results for "${query.trim()}"`
        : `No results found for "${query.trim()}"`;

    dom.searchCardsGrid.innerHTML = matches.map((track) => {
        const realIdx = TRACKS.findIndex((t) => t.id === track.id);
        const isCurrent = realIdx === state.currentTrackIndex;
        const isPlayingThis = isCurrent && state.isPlaying;
        return `
            <div class="media-card ${isCurrent ? "active" : ""} ${isPlayingThis ? "is-playing" : ""}" data-play-index="${realIdx}">
                <div class="media-card-img-wrap">
                    <img src="${track.cover}" alt="${track.title}">
                    <button class="card-play-fab">${isPlayingThis ? SVG_ICONS.pause : SVG_ICONS.play}</button>
                </div>
                <div class="media-card-title">${track.title}</div>
                <div class="media-card-desc">${track.artist}</div>
            </div>
        `;
    }).join("");
}

function renderRightPanel() {
    const current = getCurrentTrack();
    const nextIdx = (state.currentTrackIndex + 1) % TRACKS.length;
    const nextTrackItem = TRACKS[nextIdx];

    dom.npPanelCover.src = current.cover;
    dom.npPanelTitle.textContent = current.title;
    dom.npPanelArtist.textContent = current.artist;
    dom.aboutArtistBanner.style.backgroundImage = `url('${current.cover}')`;
    dom.aboutArtistName.textContent = current.artist;
    dom.aboutArtistListeners.textContent = current.listeners;
    dom.aboutArtistBio.textContent = current.bio;

    const liked = isLiked(current.id);
    dom.npPanelLikeBtn.classList.toggle("liked", liked);
    dom.npPanelLikeBtn.innerHTML = liked ? SVG_ICONS.checkCircle : SVG_ICONS.plusCircle;

    dom.queueNextItem.innerHTML = `
        <div class="queue-mini-row" data-play-index="${nextIdx}">
            <img src="${nextTrackItem.cover}" alt="${nextTrackItem.title}">
            <div class="queue-mini-info">
                <div class="queue-mini-title">${nextTrackItem.title}</div>
                <div class="queue-mini-artist">${nextTrackItem.artist}</div>
            </div>
        </div>
    `;

    dom.queueCurrentSlot.innerHTML = `
        <div class="queue-mini-row playing" data-play-index="${state.currentTrackIndex}">
            <img src="${current.cover}" alt="${current.title}">
            <div class="queue-mini-info">
                <div class="queue-mini-title">${current.title}</div>
                <div class="queue-mini-artist">${current.artist}</div>
            </div>
        </div>
    `;

    const upcoming = [];
    for (let i = 1; i < TRACKS.length; i++) {
        const idx = (state.currentTrackIndex + i) % TRACKS.length;
        const t = TRACKS[idx];
        upcoming.push(`
            <div class="queue-mini-row" data-play-index="${idx}">
                <img src="${t.cover}" alt="${t.title}">
                <div class="queue-mini-info">
                    <div class="queue-mini-title">${t.title}</div>
                    <div class="queue-mini-artist">${t.artist}</div>
                </div>
            </div>
        `);
    }
    dom.queueUpcomingList.innerHTML = upcoming.join("");

    // Panel visibility
    if (state.rightPanelMode === "closed") {
        dom.workspaceGrid.classList.add("right-hidden");
        dom.npViewBtn.classList.remove("active");
        dom.queueBtn.classList.remove("active");
    } else {
        dom.workspaceGrid.classList.remove("right-hidden");
        const isQueue = state.rightPanelMode === "queue";
        dom.rightPanelTitle.textContent = isQueue ? "Queue" : "Now Playing";
        dom.npPanelBody.classList.toggle("hidden", isQueue);
        dom.queuePanelBody.classList.toggle("hidden", !isQueue);
        dom.npViewBtn.classList.toggle("active", !isQueue);
        dom.queueBtn.classList.toggle("active", isQueue);
    }
}

function syncPlayButtons() {
    dom.playPauseBtn.innerHTML = state.isPlaying ? SVG_ICONS.pause : SVG_ICONS.play;
    dom.playPauseBtn.title = state.isPlaying ? "Pause" : "Play";
}

function syncPlayerBar() {
    const track = getCurrentTrack();
    dom.currentAlbumArt.src = track.cover;
    dom.currentSongTitle.textContent = track.title;
    dom.currentSongArtist.textContent = track.artist;

    const liked = isLiked(track.id);
    dom.playerLikeBtn.classList.toggle("liked", liked);
    dom.playerLikeBtn.innerHTML = liked ? SVG_ICONS.checkCircle : SVG_ICONS.plusCircle;

    dom.shuffleBtn.classList.toggle("active", state.isShuffle);
    dom.repeatBtn.classList.toggle("active", state.repeatMode !== "off");
    dom.repeatBtn.classList.toggle("repeat-one", state.repeatMode === "one");

    syncPlayButtons();
    syncVolumeUI();
}

function syncVolumeUI() {
    const effectiveVol = state.isMuted ? 0 : state.volume;
    dom.volumeSlider.style.width = `${effectiveVol * 100}%`;
    if (effectiveVol === 0) {
        dom.volumeIcon.innerHTML = SVG_ICONS.volMute;
    } else if (effectiveVol < 0.5) {
        dom.volumeIcon.innerHTML = SVG_ICONS.volLow;
    } else {
        dom.volumeIcon.innerHTML = SVG_ICONS.volHigh;
    }
}

function setAmbientColor(rgba, secondaryRgba = null) {
    document.documentElement.style.setProperty("--ambient-color", rgba);
    if (secondaryRgba) {
        document.documentElement.style.setProperty("--ambient-secondary", secondaryRgba);
    }
}

function switchView(viewName, detailId = null) {
    state.activeView = viewName;
    dom.homeView.classList.toggle("hidden", viewName !== "home");
    dom.detailView.classList.toggle("hidden", viewName !== "detail");
    dom.searchView.classList.toggle("hidden", viewName !== "search");

    document.getElementById("nav-home-btn").classList.toggle("active", viewName === "home");
    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mobileNav === viewName);
    });

    if (viewName === "detail") {
        renderDetailView(detailId);
    } else if (viewName === "search") {
        renderSearchView(dom.searchInput.value);
        setAmbientColor("rgba(60, 70, 95, 0.38)", "rgba(30, 215, 96, 0.2)");
    } else {
        const cur = getCurrentTrack();
        setAmbientColor(cur.accent, cur.accentSecondary);
    }
    renderLibrary();
}

function syncUI() {
    syncPlayerBar();
    renderLibrary();
    renderQuickPicks();
    renderMadeForYou();
    renderAllTracklists();
    renderRightPanel();
    if (state.activeView === "home") {
        const cur = getCurrentTrack();
        setAmbientColor(cur.accent, cur.accentSecondary);
    } else if (state.activeView === "search") {
        renderSearchView(dom.searchInput.value);
    }
}

// Progress & Volume Pointer Seeking
function updateSeekFromEvent(e) {
    const rect = dom.progressContainer.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    dom.progressBar.style.width = `${ratio * 100}%`;
    if (Number.isFinite(audio.duration)) {
        audio.currentTime = ratio * audio.duration;
        dom.currentTimeEl.textContent = formatTime(audio.currentTime);
    }
}

function updateVolumeFromEvent(e) {
    const rect = dom.volumeContainer.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    state.volume = ratio;
    state.isMuted = ratio === 0;
    audio.volume = ratio;
    audio.muted = state.isMuted;
    syncVolumeUI();
}

// Global Click Delegation
document.addEventListener("click", (e) => {
    const likeBtn = e.target.closest("[data-like-id]");
    if (likeBtn) {
        toggleLike(likeBtn.dataset.likeId, e);
        return;
    }

    const playEl = e.target.closest("[data-play-index]");
    if (playEl) {
        const idx = Number(playEl.dataset.playIndex);
        togglePlayTrack(idx);
        dom.librarySidebar.classList.remove("mobile-open");
        return;
    }

    const detailEl = e.target.closest("[data-open-detail]");
    if (detailEl) {
        switchView("detail", detailEl.dataset.openDetail);
        dom.librarySidebar.classList.remove("mobile-open");
        return;
    }

    const genreEl = e.target.closest("[data-genre-filter]");
    if (genreEl) {
        state.activeCategory = genreEl.dataset.genreFilter;
        document.querySelectorAll("#category-pills .pill").forEach((p) => {
            p.classList.toggle("active", p.dataset.category === state.activeCategory);
        });
        switchView("home");
        syncUI();
    }
});

// Hover ambient color preview on quick cards
dom.quickPicksGrid.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".quick-card[data-accent]");
    if (card && state.activeView === "home") {
        setAmbientColor(card.dataset.accent);
    }
});
dom.quickPicksGrid.addEventListener("mouseleave", () => {
    if (state.activeView === "home") {
        setAmbientColor(getCurrentTrack().accent);
    }
});

// Player Controls Events
dom.playPauseBtn.addEventListener("click", () => {
    if (state.isPlaying) pauseAudio();
    else playAudio();
});

dom.prevBtn.addEventListener("click", prevTrack);
dom.nextBtn.addEventListener("click", nextTrack);

dom.shuffleBtn.addEventListener("click", () => {
    state.isShuffle = !state.isShuffle;
    showToast(state.isShuffle ? "Shuffle enabled" : "Shuffle disabled");
    syncPlayerBar();
});

dom.repeatBtn.addEventListener("click", () => {
    const order = ["off", "all", "one"];
    const next = order[(order.indexOf(state.repeatMode) + 1) % order.length];
    state.repeatMode = next;
    const labels = { off: "Repeat off", all: "Repeat all", one: "Repeat one" };
    showToast(labels[next]);
    syncPlayerBar();
});

dom.playerLikeBtn.addEventListener("click", () => toggleLike(getCurrentTrack().id));
dom.npPanelLikeBtn.addEventListener("click", () => toggleLike(getCurrentTrack().id));

dom.muteBtn.addEventListener("click", () => {
    state.isMuted = !state.isMuted;
    audio.muted = state.isMuted;
    syncVolumeUI();
});

// Progress & Volume Dragging
dom.progressContainer.addEventListener("mousedown", (e) => {
    state.isDraggingProgress = true;
    updateSeekFromEvent(e);
});
dom.volumeContainer.addEventListener("mousedown", (e) => {
    state.isDraggingVolume = true;
    updateVolumeFromEvent(e);
});
window.addEventListener("mousemove", (e) => {
    if (state.isDraggingProgress) updateSeekFromEvent(e);
    if (state.isDraggingVolume) updateVolumeFromEvent(e);
});
window.addEventListener("mouseup", () => {
    state.isDraggingProgress = false;
    state.isDraggingVolume = false;
});

// Audio Events
audio.addEventListener("timeupdate", () => {
    if (state.isDraggingProgress || !Number.isFinite(audio.duration)) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    dom.progressBar.style.width = `${pct}%`;
    dom.currentTimeEl.textContent = formatTime(audio.currentTime);
    dom.totalDurationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(audio.duration)) {
        const formatted = formatTime(audio.duration);
        dom.totalDurationEl.textContent = formatted;
        getCurrentTrack().duration = formatted;
    }
});

audio.addEventListener("ended", () => {
    if (state.repeatMode === "one") {
        audio.currentTime = 0;
        playAudio();
    } else if (state.repeatMode === "all" || state.isShuffle || state.currentTrackIndex < TRACKS.length - 1) {
        nextTrack();
    } else {
        state.isPlaying = false;
        dom.progressBar.style.width = "0%";
        syncUI();
    }
});

// Navigation & UI Buttons
document.getElementById("logo-home-btn").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
});
document.getElementById("nav-home-btn").addEventListener("click", () => switchView("home"));
document.getElementById("browse-btn").addEventListener("click", () => switchView("search"));
document.getElementById("search-focus-btn").addEventListener("click", () => {
    dom.searchInput.focus();
    switchView("search");
});

dom.searchInput.addEventListener("focus", () => {
    switchView("search");
});

dom.searchInput.addEventListener("input", () => {
    const hasVal = dom.searchInput.value.trim().length > 0;
    dom.searchClearBtn.classList.toggle("hidden", !hasVal);
    switchView("search");
});

dom.searchClearBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    dom.searchClearBtn.classList.add("hidden");
    renderSearchView("");
    dom.searchInput.focus();
});

// Category Pills
document.querySelectorAll("#category-pills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
        state.activeCategory = pill.dataset.category;
        document.querySelectorAll("#category-pills .pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        if (state.activeView !== "home") switchView("home");
        renderMadeForYou();
        renderAllTracklists();
    });
});

// Library Filter Chips & Collapse
document.querySelectorAll(".library-chips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
        state.activeLibFilter = chip.dataset.libFilter;
        document.querySelectorAll(".library-chips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderLibrary();
    });
});

document.getElementById("toggle-library-btn").addEventListener("click", () => {
    dom.workspaceGrid.classList.toggle("library-collapsed");
});

document.getElementById("create-playlist-btn").addEventListener("click", () => {
    const num = state.playlists.length + 1;
    const newPl = {
        id: `custom-${num}`,
        name: `My Playlist #${num}`,
        type: "playlist",
        subtitle: "Playlist • Created by you",
        cover: TRACKS[num % TRACKS.length].cover,
        accent: TRACKS[num % TRACKS.length].accent,
        trackIds: [TRACKS[0].id, TRACKS[num % TRACKS.length].id]
    };
    state.playlists.push(newPl);
    showToast(`Created "${newPl.name}"`);
    switchView("detail", newPl.id);
});

// Detail view Play & Shuffle
dom.detailPlayBtn.addEventListener("click", () => {
    let list = state.activeDetailId === "liked"
        ? TRACKS.filter((t) => isLiked(t.id))
        : TRACKS.filter((t) => (state.playlists.find((p) => p.id === state.activeDetailId)?.trackIds || []).includes(t.id));
    if (!list.length) return;
    const currentInList = list.some((t) => t.id === getCurrentTrack().id);
    if (currentInList) {
        if (state.isPlaying) pauseAudio();
        else playAudio();
    } else {
        const firstIdx = TRACKS.findIndex((t) => t.id === list[0].id);
        loadTrack(firstIdx, true);
    }
});

dom.detailShuffleBtn.addEventListener("click", () => {
    state.isShuffle = true;
    nextTrack();
    showToast("Playing shuffled");
});

// Right Panel Controls
dom.npViewBtn.addEventListener("click", () => {
    state.rightPanelMode = state.rightPanelMode === "np" ? "closed" : "np";
    renderRightPanel();
});

dom.queueBtn.addEventListener("click", () => {
    state.rightPanelMode = state.rightPanelMode === "queue" ? "closed" : "queue";
    renderRightPanel();
});

document.getElementById("open-full-queue-btn").addEventListener("click", () => {
    state.rightPanelMode = "queue";
    renderRightPanel();
});

document.getElementById("close-right-panel-btn").addEventListener("click", () => {
    state.rightPanelMode = "closed";
    renderRightPanel();
});

// Header Decorative Actions
document.getElementById("premium-btn").addEventListener("click", () => showToast("Spotify Premium – Ad-free lossless listening active"));
document.getElementById("install-app-btn").addEventListener("click", () => showToast("Web Player running in instant mode"));
document.getElementById("notifications-btn").addEventListener("click", () => showToast("5 tracks loaded and ready to stream"));
document.getElementById("avatar-btn").addEventListener("click", () => showToast("Signed in as Music Lover"));
document.getElementById("show-all-tracks-btn").addEventListener("click", () => {
    state.activeCategory = "all";
    document.querySelectorAll("#category-pills .pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.category === "all");
    });
    syncUI();
});

// Mobile Nav
document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.mobileNav;
        if (target === "library") {
            dom.librarySidebar.classList.toggle("mobile-open");
        } else {
            dom.librarySidebar.classList.remove("mobile-open");
            switchView(target);
        }
    });
});

// Keyboard Shortcuts
document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.code === "Space") {
        e.preventDefault();
        if (state.isPlaying) pauseAudio();
        else playAudio();
    } else if (e.code === "ArrowRight") {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
        }
    } else if (e.code === "ArrowLeft") {
        audio.currentTime = Math.max(0, audio.currentTime - 5);
    } else if (e.key.toLowerCase() === "m") {
        state.isMuted = !state.isMuted;
        audio.muted = state.isMuted;
        syncVolumeUI();
    }
});

// Boot
setGreeting();
loadTrack(0, false);
preloadTrackDurations();
syncUI();
