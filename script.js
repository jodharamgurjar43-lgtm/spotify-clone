/* ===== SONGS DATA (100% Pure Full Hindi Songs) ===== */
const songs = [
  { id:0, youtubeId:"ZtYtFxQvI20", title:"Kesariya", artist:"Arijit Singh & Pritam", album:"Brahmāstra (2022)", duration:"4:24", cover:"https://i.ytimg.com/vi/ZtYtFxQvI20/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyrics:`Mujhko itna bataye koi\nKaise tujhse dil na lagaye koi\nRabba ne tujhko banane mein\nKardi hai husn ki khaali tijoriyan\n\nKaajal ki siyaahi se likhi\nHai tune jaane kitno ki love storiyan\n\nKesariya tera ishq hai piya\nRang jaaun jo main haath lagaun\nDin beete saara teri fikr mein\nRain saari teri khair manaun` },
  { id:1, youtubeId:"YALvuUpY_b0", title:"Apna Bana Le", artist:"Arijit Singh & Sachin-Jigar", album:"Bhediya (2022)", duration:"4:22", cover:"https://i.ytimg.com/vi/YALvuUpY_b0/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyrics:`Tu mera koi na hoke bhi kuch laage\nTu mera koi na hoke bhi kuch laage\n\nKiya re jo bhi tune kaise kiya re\nJiya ko mere baandh aise liya re\nSamajh ke bhi na samajh main sakoon\n\nSabero ka mere tu sooraj laage\nTu mera koi na hoke bhi kuch laage\nApna bana le piya, apna bana le piya` },
  { id:2, youtubeId:"284Ov7ysmfA", title:"Channa Mereya", artist:"Arijit Singh & Pritam", album:"Ae Dil Hai Mushkil (2016)", duration:"3:03", cover:"https://i.ytimg.com/vi/284Ov7ysmfA/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyrics:`Accha chalta hoon, duaon mein yaad rakhna\nMere zikr ka zubaan pe swaad rakhna\nDil ke sandookon mein\nAcche kaam rakhna\nChitthi taaron mein bhi mera tu salaam rakhna\n\nAndhera tera maine le liya\nMera ujla sitaara tere naam kiya\nChanna mereya mereya, channa mereya mereya\nChanna mereya mereya beliya, o piya` },
  { id:3, youtubeId:"fyJvsb2cQy8", title:"Kal Ho Naa Ho", artist:"Sonu Nigam", album:"Kal Ho Naa Ho (2003)", duration:"5:21", cover:"https://i.ytimg.com/vi/fyJvsb2cQy8/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyrics:`Har ghadi badal rahi hai roop zindagi\nChhaaon hai kabhi, kabhi hai dhoop zindagi\nHar pal yahan jee bhar jiyo\nJo hai samaa, kal ho naa ho\n\nChaahe jo tumhe poore dil se\nMilta hai woh mushkil se\nAisa jo koi kahin hai\nBas wohi sabse haseen hai\nUs haath ko tum thaam lo\nWoh meherbaan, kal ho naa ho` },
  { id:4, youtubeId:"IpDKk6XqxZo", title:"Tujh Mein Rab Dikhta Hai", artist:"Roopkumar Rathod", album:"Rab Ne Bana Di Jodi (2008)", duration:"4:42", cover:"https://i.ytimg.com/vi/IpDKk6XqxZo/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", lyrics:`Tu hi toh jannat meri, tu hi mera junoon\nTu hi toh mannat meri, tu hi rooh ka sukoon\nTu hi ankhiyon ki thandak, tu hi dil ki hai dastak\nAur kuch na jaanoon main, bas itna hi jaanoon\n\nTujh mein rab dikhta hai, yaara main kya karoon\nSajde sar jhukta hai, yaara main kya karoon` },
  { id:5, youtubeId:"JigspDUOeJQ", title:"Zara Sa", artist:"KK & Pritam", album:"Jannat (2008)", duration:"5:04", cover:"https://i.ytimg.com/vi/JigspDUOeJQ/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", lyrics:`Zara sa dil mein de jagah tu\nZara sa apna le bana\nZara sa khwabon mein saja tu\nZara sa yaadon mein basa\n\nMain chaahoon tujhko meri jaan bepanah\nFida hoon tujhpe meri jaan bepanah` },
  { id:6, youtubeId:"ru_5PA8cwkE", title:"Mitwa", artist:"Shafqat Amanat Ali & Shankar Mahadevan", album:"Kabhi Alvida Naa Kehna (2006)", duration:"6:01", cover:"https://i.ytimg.com/vi/ru_5PA8cwkE/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", lyrics:`Mere mann yeh bata de tu\nKis or chala hai tu\nKya paya nahi tune\nKya dhoondh raha hai tu\n\nJo hai ankahee, jo hai ansuni\nWoh baat kya hai bata\nMitwa, kahe dhadkanein tujhse kya\nMitwa, yeh khudse toh na tu chhupa` },
  { id:7, youtubeId:"qtz5mpvgAM0", title:"Mere Haath Mein", artist:"Sonu Nigam & Sunidhi Chauhan", album:"Fanaa (2006)", duration:"4:43", cover:"https://i.ytimg.com/vi/qtz5mpvgAM0/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", lyrics:`Mere haath mein tera haath ho\nSaari jannatein mere saath ho\nTu jo paas ho, phir kya yeh jahaan\nTere pyaar mein ho jaaun fanaa\n\nTere dil mein meri saanson ko panaah mil jaaye\nTere ishq mein meri jaan fanaa ho jaaye` },
  { id:8, youtubeId:"L0zKs8i7Nc8", title:"Suraj Hua Maddham", artist:"Sonu Nigam & Alka Yagnik", album:"Kabhi Khushi Kabhie Gham (2001)", duration:"7:57", cover:"https://i.ytimg.com/vi/L0zKs8i7Nc8/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", lyrics:`Suraj hua maddham, chaand jalne laga\nAasmaan yeh haaye kyun pighalne laga\nMain thehra raha, zameen chalne lagi\nDhadka yeh dil, saans thamne lagi\n\nHaan, yeh kya hua, kya yeh mera pehla pehla pyaar hai\nSajna, kya yeh mera pehla pehla pyaar hai` },
  { id:9, youtubeId:"jo6iAkSoraY", title:"Tere Liye", artist:"Lata Mangeshkar & Roopkumar Rathod", album:"Veer-Zaara (2004)", duration:"5:33", cover:"https://i.ytimg.com/vi/jo6iAkSoraY/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", lyrics:`Tere liye hum hain jiye\nHonthon ko siye\nDil mein magar jalte rahe\nChaahat ke diye\n\nTere liye, tere liye\nTere liye, tere liye\nZindagi leke aayi hai beete din ki kitaab\nGhere hain ab humein yaadein behisaab` },
  { id:10, youtubeId:"cNV5hLSa9H8", title:"Tujhe Dekha Toh Yeh Jaana Sanam", artist:"Kumar Sanu & Lata Mangeshkar", album:"Dilwale Dulhania Le Jayenge (1995)", duration:"5:14", cover:"https://i.ytimg.com/vi/cNV5hLSa9H8/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", lyrics:`Tujhe dekha toh yeh jaana sanam\nPyaar hota hai deewana sanam\nAb yahan se kahan jaayein hum\nTeri baahon mein mar jaayein hum\n\nAankhen meri sapne tere\nDil mera, yaadein teri\nO, mera hai kya sab kuch tera\nJaan teri, saansein teri\n\nMeri aankhon mein aansu tere aa gaye\nMuskuraane lage sab zamaane ke gham\nTujhe dekha toh yeh jaana sanam\nPyaar hota hai deewana sanam` },
  { id:11, youtubeId:"1R8MGdgZDns", title:"Pehla Nasha", artist:"Udit Narayan & Sadhana Sargam", album:"Jo Jeeta Wohi Sikandar (1992)", duration:"4:52", cover:"https://i.ytimg.com/vi/1R8MGdgZDns/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", lyrics:`Chaahe tum kuch na kaho maine sun liya\nKi saathi pyaar ka mujhe chun liya\nChun liya, maine sun liya\n\nPehla nasha, pehla khumaar\nNaya pyaar hai, naya intezaar\nKar loon main kya apna haal\nAye dil-e-bekaraar, mere dil-e-bekaraar\nTu hi bata\n\nUdta hi phiroon in hawaaon mein kahin\nYa main jhool jaaoon in ghataaon mein kahin` },
  { id:12, youtubeId:"9u-r5W4WVO4", title:"Tip Tip Barsa Paani", artist:"Udit Narayan & Alka Yagnik", album:"Mohra (1994)", duration:"5:39", cover:"https://i.ytimg.com/vi/9u-r5W4WVO4/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", lyrics:`Tip-tip barsa paani, paani ne aag lagayi\nAag lagi dil mein toh dil ko teri yaad aayi\nTeri yaad aayi toh jal utha mera bheega badan\nAb tum hi batao sajan hum kya karein\n\nDuur badi kulhad se chhalak gayi pyaali\nKaale kaale badalon ne kar diya kamaal\nTip tip barsa paani, paani ne aag lagayi` },
  { id:13, youtubeId:"QPXRP61ZgxA", title:"Dil To Pagal Hai", artist:"Lata Mangeshkar & Udit Narayan", album:"Dil To Pagal Hai (1997)", duration:"5:55", cover:"https://i.ytimg.com/vi/QPXRP61ZgxA/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyrics:`Dil to pagal hai, dil deewana hai\nPehli pehli baar milata hai yehi\nSeene mein aag lagata hai\nDheere dheere pyaar sikhata hai yehi\n\nSaari saari raat jagaata hai yehi\nAnjaani si pyaas jagata hai yehi\nDil to pagal hai, dil deewana hai` },
  { id:14, youtubeId:"zWPsjhBaRb0", title:"Humko Humise Chura Lo", artist:"Lata Mangeshkar & Udit Narayan", album:"Mohabbatein (2000)", duration:"7:07", cover:"https://i.ytimg.com/vi/zWPsjhBaRb0/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyrics:`Humko humise chura lo\nDil mein kahin tum chhupa lo\nHum akele kho na jaayein\nDoor tumse ho na jaayein\nPaas aao gale se laga lo` },
  { id:15, youtubeId:"d-0t_MOu-WM", title:"Ek Ladki Ko Dekha Toh Aisa Laga", artist:"Kumar Sanu", album:"1942: A Love Story (1994)", duration:"4:33", cover:"https://i.ytimg.com/vi/d-0t_MOu-WM/hqdefault.jpg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyrics:`Ek ladki ko dekha toh aisa laga\nJaise khilta gulaab, jaise shayar ka khwaab\nJaise ujali kiran, jaise ban mein hiran\nJaise chaandni raat, jaise narmi ki baat\nJaise mandir mein ho ek jalta diya` }
];

/* ===== STATE ===== */
let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isMuted = false;
let isLiked = false;
let likedSongs = new Set();
let queue = [];
let sleepTimerId = null;
let sleepEndTime = null;
let sleepInterval = null;
let ctxTargetIndex = -1;
let isDark = true;
let activeEngine = "audio"; // "audio" | "youtube"
let ytPlayer = null;
let ytReady = false;
let ytProgressTimer = null;
let pendingYtVideoId = null;
const YT_KEY_STORAGE = "spotify_clone_yt_api_key";

/* ===== DOM ===== */
const audio = document.getElementById("audioPlayer");
const playIcon = document.getElementById("playIcon");
const progressFill = document.getElementById("progressFill");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const volumeBar = document.getElementById("volumeBar");
const volumeIcon = document.getElementById("volumeIcon");
const playerCover = document.getElementById("playerCover");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const likeBtn = document.getElementById("likeBtn");
const toastContainer = document.getElementById("toastContainer");
const contextMenu = document.getElementById("contextMenu");
const visualizerCanvas = document.getElementById("visualizer");
const ctx2d = visualizerCanvas.getContext("2d");

/* ===========================
   MOBILE / TABLET SIDEBAR
=========================== */
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (!sidebar || !backdrop) return;
  const isOpen = sidebar.classList.toggle("open");
  backdrop.classList.toggle("show", isOpen);
}

function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (sidebar) sidebar.classList.remove("open");
  if (backdrop) backdrop.classList.remove("show");
}

/* ===========================
   VIEW SWITCHING
=========================== */
function showView(viewName, navEl) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const view = document.getElementById(viewName + "View");
  if (view) view.classList.add("active");

  document.querySelectorAll(".nav-item, .mobile-nav-item").forEach(n => {
    n.classList.toggle("active", n.dataset.nav === viewName || n === navEl);
  });

  // Close mobile/tablet drawer on navigation
  closeSidebar();

  // Scroll to top
  document.querySelector(".main-content").scrollTop = 0;

  // Refresh views
  if (viewName === "liked") renderLiked();
  if (viewName === "queue") renderQueue();
  if (viewName === "library") renderLibrary();
  if (viewName === "lyrics") updateLyrics();
  return false;
}

/* ===========================
   RENDER FUNCTIONS
=========================== */

function renderRetroCards() {
  const grid = document.getElementById("retroCards");
  if (!grid) return;
  grid.innerHTML = "";
  const retroSongs = songs.filter(s => s.id >= 10 && s.id < 16);
  retroSongs.forEach((song) => {
    const globalIdx = songs.findIndex(x => x.id === song.id);
    const card = document.createElement("div");
    card.className = "playlist-card";
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${song.cover}" alt="${song.title}"/>
        <button class="card-play-btn" onclick="event.stopPropagation();playSong(${globalIdx})"><i class="fas fa-play"></i></button>
      </div>
      <p class="card-name">${song.title}</p>
      <p class="card-desc">${song.artist}</p>
    `;
    card.onclick = () => playSong(globalIdx);
    grid.appendChild(card);
  });
}

function renderHomeCards() {
  const grid = document.getElementById("homeCards");
  grid.innerHTML = "";
  songs.slice(0,5).forEach((song, i) => {
    const card = document.createElement("div");
    card.className = "playlist-card";
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${song.cover}" alt="${song.title}"/>
        <button class="card-play-btn" onclick="event.stopPropagation();playSong(${i})"><i class="fas fa-play"></i></button>
      </div>
      <p class="card-name">${song.title}</p>
      <p class="card-desc">${song.artist}</p>
    `;
    card.onclick = () => playSong(i);
    grid.appendChild(card);
  });
}

function renderSongTable(tbodyId, songList, indexMap) {
  const tbody = document.getElementById(tbodyId);
  tbody.innerHTML = "";
  songList.forEach((song, i) => {
    const globalIndex = indexMap ? indexMap[i] : i;
    const isActive = globalIndex === currentIndex;
    const tr = document.createElement("tr");
    tr.className = "song-row" + (isActive ? " active-song" : "");
    tr.onclick = () => playSong(globalIndex);
    tr.addEventListener("contextmenu", (e) => openContextMenu(e, globalIndex));
    tr.innerHTML = `
      <td class="song-num">
        <span class="num-text">${isActive && isPlaying
          ? `<span class="eq-bars"><span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span></span>`
          : i + 1}
        </span>
        <span class="play-icon-cell"><i class="fas fa-${isActive && isPlaying ? "pause" : "play"}"></i></span>
      </td>
      <td>
        <div class="song-info">
          <img src="${song.cover}" class="song-cover" alt="${song.title}"/>
          <div class="song-details">
            <div class="title">${song.title}</div>
            <div class="artist">${song.artist}</div>
          </div>
        </div>
      </td>
      <td class="song-album">${song.album}</td>
      <td class="song-duration">${song.duration}</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAll() {
  renderSongTable("homeSongList", songs.slice(0, 16), null);
  renderLibrary();
  renderLiked();
  renderQueue();
  renderHomeCards();
  renderRetroCards();
}

function renderLibrary() {
  renderSongTable("librarySongList", songs, null);
  document.getElementById("libCount").textContent = songs.length + " songs";
}

function renderLiked() {
  const likedArr = songs.filter(s => likedSongs.has(s.id));
  const indexMap = likedArr.map(s => songs.findIndex(x => x.id === s.id));
  renderSongTable("likedSongList", likedArr, indexMap);
  const count = likedSongs.size;
  document.getElementById("likedCount").textContent = count + " song" + (count !== 1 ? "s" : "");
  document.getElementById("likedEmpty").style.display = count === 0 ? "block" : "none";
  document.getElementById("likedTableWrap").style.display = count === 0 ? "none" : "table";
}

function renderQueue() {
  const nowPlaying = document.getElementById("queueNowPlaying");
  const queueListEl = document.getElementById("queueList");
  const queueEmpty = document.getElementById("queueEmpty");
  const song = songs[currentIndex];
  nowPlaying.innerHTML = `
    <div class="queue-item" onclick="playSong(${currentIndex})">
      <img src="${song.cover}" alt="${song.title}"/>
      <div class="queue-item-info">
        <div class="q-title" style="color:var(--green)">${song.title}</div>
        <div class="q-artist">${song.artist}</div>
      </div>
      <span style="color:var(--green);font-size:12px;margin-left:auto;padding:4px 8px">▶ Playing</span>
    </div>
  `;
  queueListEl.innerHTML = "";
  if (queue.length === 0) {
    // Show upcoming songs
    const upcoming = [];
    let next = (currentIndex + 1) % songs.length;
    for (let i = 0; i < 5; i++) {
      upcoming.push({ song: songs[next], globalIndex: next });
      next = (next + 1) % songs.length;
    }
    upcoming.forEach(({ song, globalIndex }) => {
      const item = createQueueItem(song, globalIndex, false);
      queueListEl.appendChild(item);
    });
  } else {
    queue.forEach((globalIndex, qi) => {
      const item = createQueueItem(songs[globalIndex], globalIndex, true, qi);
      queueListEl.appendChild(item);
    });
  }
  queueEmpty.style.display = "none";
}

function createQueueItem(song, globalIndex, canRemove, queueIdx) {
  const div = document.createElement("div");
  div.className = "queue-item";
  div.innerHTML = `
    <img src="${song.cover}" alt="${song.title}"/>
    <div class="queue-item-info">
      <div class="q-title">${song.title}</div>
      <div class="q-artist">${song.artist}</div>
    </div>
    ${canRemove ? `<button class="q-remove" onclick="event.stopPropagation();removeFromQueue(${queueIdx})"><i class="fas fa-times"></i></button>` : ""}
  `;
  div.onclick = () => playSong(globalIndex);
  return div;
}

function clearQueue() {
  queue = [];
  renderQueue();
  showToast("Queue cleared!", "info");
}

function removeFromQueue(qi) {
  queue.splice(qi, 1);
  renderQueue();
}

/* ===========================
   YOUTUBE FULL-SONG PLAYER & API
=========================== */
function getYtApiKey() {
  try {
    return (localStorage.getItem(YT_KEY_STORAGE) || "").trim();
  } catch (_) {
    return "";
  }
}

function updateYtModalUI() {
  const key = getYtApiKey();
  const badge = document.getElementById("ytKeyBadge");
  const statusEl = document.getElementById("ytKeyStatus");
  const clearBtn = document.getElementById("clearYtKeyBtn");
  const input = document.getElementById("ytApiKeyInput");
  if (badge) badge.style.display = key ? "inline" : "none";
  if (input && key) input.value = key;
  if (statusEl) {
    statusEl.style.display = key ? "block" : "none";
    statusEl.textContent = key ? "✅ YouTube API Key active — Full songs enabled!" : "";
  }
  if (clearBtn) clearBtn.style.display = key ? "flex" : "none";
}

function openYtModal() {
  updateYtModalUI();
  document.getElementById("ytKeyModal").classList.add("show");
}

function closeYtModal() {
  document.getElementById("ytKeyModal").classList.remove("show");
}

function saveYtApiKey() {
  const val = (document.getElementById("ytApiKeyInput").value || "").trim();
  if (!val) {
    showToast("Valid YouTube API key paste karein!", "error");
    return;
  }
  try { localStorage.setItem(YT_KEY_STORAGE, val); } catch (_) {}
  updateYtModalUI();
  closeYtModal();
  showToast("✅ YouTube API Key saved! Ab full songs chalenge.", "success");
}

function clearYtApiKey() {
  try { localStorage.removeItem(YT_KEY_STORAGE); } catch (_) {}
  document.getElementById("ytApiKeyInput").value = "";
  updateYtModalUI();
  showToast("YouTube API key removed.", "info");
}

function initYouTubeAPI() {
  window.onYouTubeIframeAPIReady = () => {
    ytPlayer = new YT.Player("ytPlayer", {
      height: "135",
      width: "240",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        rel: 0,
        playsinline: 1
      },
      events: {
        onReady: () => {
          ytReady = true;
          ytPlayer.setVolume(parseInt(volumeBar.value, 10) || 70);
          if (isMuted) ytPlayer.mute();
          if (pendingYtVideoId && activeEngine === "youtube") {
            const vid = pendingYtVideoId;
            pendingYtVideoId = null;
            ytPlayer.loadVideoById(vid);
          }
        },
        onStateChange: (e) => {
          if (activeEngine !== "youtube") return;
          if (e.data === YT.PlayerState.PLAYING) {
            isPlaying = true;
            updatePlayIcon();
            const dur = ytPlayer.getDuration();
            if (dur > 0 && songs[currentIndex]) {
              songs[currentIndex].duration = formatTime(dur);
              totalTimeEl.textContent = formatTime(dur);
            }
            startYtProgressLoop();
          } else if (e.data === YT.PlayerState.PAUSED) {
            stopYtProgressLoop();
          } else if (e.data === YT.PlayerState.ENDED) {
            stopYtProgressLoop();
            if (isRepeat) {
              ytPlayer.seekTo(0, true);
              ytPlayer.playVideo();
            } else {
              nextSong();
            }
          }
        },
        onError: async () => {
          if (activeEngine !== "youtube") return;
          stopYtProgressLoop();
          const failedSong = songs[currentIndex];
          const errIndex = currentIndex;
          if (failedSong && failedSong.altYoutubeIds && failedSong.altYoutubeIds.length > 0) {
            const nextVid = failedSong.altYoutubeIds.shift();
            failedSong.youtubeId = nextVid;
            if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === "function") {
              ytPlayer.loadVideoById(nextVid);
            }
            return;
          }
          if (failedSong && !failedSong._triedLyricSearch) {
            failedSong._triedLyricSearch = true;
            try {
              const { items: backups } = await fetchPipedSongs(`${failedSong.title} lyrics`, 5);
              if (currentIndex !== errIndex) return;
              const altIds = backups.map(b => b.videoId).filter(id => id && id !== failedSong.youtubeId);
              if (altIds.length > 0) {
                failedSong.youtubeId = altIds.shift();
                failedSong.altYoutubeIds = altIds;
                if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === "function") {
                  ytPlayer.loadVideoById(failedSong.youtubeId);
                }
                return;
              }
            } catch (_) {}
          }
          if (failedSong) {
            failedSong._ytBlocked = true;
            delete failedSong.youtubeId;
          }
          showToast("YouTube embed restricted — switching to preview", "info");
          playSong(errIndex, true);
        }
      }
    });
  };

  if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }
}

function startYtProgressLoop() {
  stopYtProgressLoop();
  ytProgressTimer = setInterval(() => {
    if (activeEngine !== "youtube" || !ytReady || typeof ytPlayer.getCurrentTime !== "function") return;
    const dur = ytPlayer.getDuration();
    const cur = ytPlayer.getCurrentTime();
    if (!dur) return;
    progressFill.style.width = Math.min(100, (cur / dur) * 100) + "%";
    currentTimeEl.textContent = formatTime(cur);
    totalTimeEl.textContent = formatTime(dur);
    updateLyricsHighlight();
  }, 400);
}

function stopYtProgressLoop() {
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
}

function stopAllPlayback() {
  stopYtProgressLoop();
  pendingYtVideoId = null;
  audio.pause();
  if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
    try { ytPlayer.pauseVideo(); } catch (_) {}
  }
}

function getActiveCurrentTime() {
  if (activeEngine === "youtube" && ytReady && typeof ytPlayer.getCurrentTime === "function") {
    return ytPlayer.getCurrentTime() || 0;
  }
  return audio.currentTime || 0;
}

function getActiveDuration() {
  if (activeEngine === "youtube" && ytReady && typeof ytPlayer.getDuration === "function") {
    return ytPlayer.getDuration() || 0;
  }
  return audio.duration || 0;
}

function extractYoutubeId(text) {
  if (!text) return null;
  const trimmed = text.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function decodeHtmlEntities(str) {
  const txt = document.createElement("textarea");
  txt.innerHTML = str || "";
  return txt.value;
}

let searchState = { query: "", merged: [], seenKeys: new Set(), nextPageToken: null, usedMode: "yt" };

async function fetchYoutubeSongs(query, limit = 25, pageToken = "") {
  const key = getYtApiKey();
  if (!key) return { items: [], nextPageToken: null };
  let url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&videoCategoryId=10&maxResults=${limit}&q=${encodeURIComponent(query)}&key=${encodeURIComponent(key)}`;
  if (pageToken) url += `&pageToken=${encodeURIComponent(pageToken)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("YouTube API error " + res.status);
  const data = await res.json();
  return {
    items: (data.items || []).filter(item => item.id && item.id.videoId),
    nextPageToken: data.nextPageToken || null
  };
}

async function fetchPipedSongs(query, limit = 25, nextpage = "") {
  const url = nextpage
    ? `https://api.piped.private.coffee/nextpage/search?nextpage=${encodeURIComponent(nextpage)}&q=${encodeURIComponent(query)}&filter=videos`
    : `https://api.piped.private.coffee/search?q=${encodeURIComponent(query)}&filter=videos`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error("Piped search error " + res.status);
  const data = await res.json();
  const items = (data.items || [])
    .filter(item => item.url && item.url.includes("/watch?v=") && item.duration >= 60 && item.duration <= 1800)
    .slice(0, limit)
    .map(item => ({
      videoId: item.url.split("v=")[1].slice(0, 11),
      title: item.title || "Hindi Song",
      artist: item.uploaderName || "YouTube Music",
      duration: formatTime(item.duration)
    }));
  return { items, nextpage: data.nextpage || null };
}

function registerYoutubeTrack(videoId, title, artist, cover, duration = "Full", altYoutubeIds = []) {
  const existingIdx = songs.findIndex(s => s.youtubeId === videoId);
  if (existingIdx !== -1) return existingIdx;

  const newSong = {
    id: nextDynamicId++,
    youtubeId: videoId,
    altYoutubeIds: [...altYoutubeIds],
    title: decodeHtmlEntities(title) || "YouTube Track",
    artist: decodeHtmlEntities(artist) || "YouTube Music",
    album: "Full Hindi Song",
    duration: duration || "Full",
    cover: cover || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    lyrics: `${decodeHtmlEntities(title) || "YouTube Track"} — ${decodeHtmlEntities(artist) || "YouTube Music"}\n\n🎵 Full song streaming via YouTube Player.`
  };
  songs.push(newSong);
  return songs.length - 1;
}

/* ===========================
   ITUNES SEARCH API (JSONP)
=========================== */
let nextDynamicId = 1000;
let searchDebounceTimer = null;
let activeSearchToken = 0;

function fetchItunesSongs(term, limit = 15) {
  return new Promise((resolve, reject) => {
    const cbName = "itunesCb_" + Date.now() + "_" + Math.floor(Math.random() * 100000);
    const script = document.createElement("script");
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("iTunes request timeout"));
    }, 8000);

    function cleanup() {
      clearTimeout(timer);
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[cbName] = (data) => {
      cleanup();
      const tracks = (data && data.results ? data.results : []).filter(t => t.previewUrl);
      resolve(tracks);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("iTunes request failed"));
    };

    script.src = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&country=IN&limit=${limit}&callback=${cbName}`;
    document.body.appendChild(script);
  });
}

function registerApiTrack(track) {
  const existingIdx = songs.findIndex(
    s => s.trackId === track.trackId || (s.title === track.trackName && s.artist === track.artistName)
  );
  if (existingIdx !== -1) {
    if (!songs[existingIdx].src.includes("itunes.apple.com") && track.previewUrl) {
      songs[existingIdx].src = track.previewUrl;
      songs[existingIdx]._resolved = true;
    }
    return existingIdx;
  }

  const newSong = {
    id: nextDynamicId++,
    trackId: track.trackId,
    title: track.trackName,
    artist: track.artistName,
    album: track.collectionName || "Single",
    duration: "0:30",
    cover: (track.artworkUrl100 || "https://picsum.photos/seed/music/300/300").replace("100x100bb", "300x300bb"),
    src: track.previewUrl,
    _resolved: true,
    lyrics: `${track.trackName} — ${track.artistName}\n\n🎵 Playing official 30-second preview via iTunes Search API.`
  };
  songs.push(newSong);
  return songs.length - 1;
}

/* ===========================
   PLAY SONG
=========================== */
async function playSong(index, skipYt = false) {
  currentIndex = index;
  const song = songs[index];
  if (!song) return;

  stopAllPlayback();
  hasStartedPlayback = true;
  progressFill.style.width = "0%";
  currentTimeEl.textContent = "0:00";
  totalTimeEl.textContent = song.duration || "0:00";

  // If YouTube API key is set and song has no youtubeId yet, try finding a full embeddable video
  if (!skipYt && !song._ytBlocked && !song.youtubeId && !song._ytChecked && getYtApiKey()) {
    song._ytChecked = true;
    try {
      const { items: ytItems } = await fetchYoutubeSongs(`${song.title} ${song.artist} audio`, 1);
      if (ytItems.length > 0) {
        song.youtubeId = ytItems[0].id.videoId;
        if (ytItems[0].snippet && ytItems[0].snippet.thumbnails && ytItems[0].snippet.thumbnails.high) {
          song.cover = ytItems[0].snippet.thumbnails.high.url;
        }
      }
    } catch (_) {}
  }

  if (currentIndex !== index) return;

  // Use YouTube Player when youtubeId is available
  if (!skipYt && !song._ytBlocked && song.youtubeId) {
    activeEngine = "youtube";
    isPlaying = true;
    updatePlayerUI(song);
    updatePlayIcon();
    renderAll();
    updateLyrics();
    if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      ytPlayer.loadVideoById(song.youtubeId);
    } else {
      pendingYtVideoId = song.youtubeId;
    }
    showToast(`🎵 Full Song (YouTube): ${song.title}`, "success");
    return;
  }

  // Otherwise use <audio> (iTunes 30s preview or MP3 src)
  activeEngine = "audio";
  if (!song._resolved && song.src.includes("soundhelix.com")) {
    song._resolved = true;
    try {
      let results = await fetchItunesSongs(`${song.title} ${song.artist}`, 3);
      if (results.length === 0) {
        results = await fetchItunesSongs(song.title, 3);
      }
      if (results.length > 0 && results[0].previewUrl) {
        song.src = results[0].previewUrl;
        if (results[0].artworkUrl100) {
          song.cover = results[0].artworkUrl100.replace("100x100bb", "300x300bb");
        }
      }
    } catch (_) {
      // Fallback gracefully to existing src if offline/blocked
    }
  }

  if (currentIndex !== index) return;

  audio.src = song.src;
  audio.play().catch(() => {});
  isPlaying = true;
  updatePlayerUI(song);
  updatePlayIcon();
  renderAll();
  updateLyrics();
  showToast(`🎵 Now Playing: ${song.title}`, "success");
}

function updatePlayerUI(song) {
  playerCover.src = song.cover;
  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;
  document.title = `${song.title} • ${song.artist} | Spotify`;
  // Update liked btn
  likeBtn.className = "like-btn" + (likedSongs.has(song.id) ? " liked" : "");
  likeBtn.innerHTML = likedSongs.has(song.id) ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
}

/* ===========================
   PLAY / PAUSE
=========================== */
let hasStartedPlayback = false;

function togglePlay() {
  if (!hasStartedPlayback) { playSong(currentIndex); return; }
  if (activeEngine === "youtube" && ytReady && ytPlayer) {
    if (isPlaying) {
      ytPlayer.pauseVideo();
      stopYtProgressLoop();
    } else {
      ytPlayer.playVideo();
      startYtProgressLoop();
    }
    isPlaying = !isPlaying;
    updatePlayIcon();
    renderAll();
    return;
  }
  if (!audio.src || audio.src === window.location.href) { playSong(0); return; }
  if (isPlaying) { audio.pause(); } else { audio.play().catch(() => {}); }
  isPlaying = !isPlaying;
  updatePlayIcon();
  renderAll();
}

function updatePlayIcon() {
  playIcon.className = isPlaying ? "fas fa-pause" : "fas fa-play";
}

/* ===========================
   NEXT / PREV
=========================== */
function nextSong() {
  if (queue.length > 0) { playSong(queue.shift()); return; }
  if (isShuffle) {
    let rand; do { rand = Math.floor(Math.random() * songs.length); } while (rand === currentIndex && songs.length > 1);
    playSong(rand);
  } else {
    playSong((currentIndex + 1) % songs.length);
  }
}

function prevSong() {
  if (getActiveCurrentTime() > 3) {
    if (activeEngine === "youtube" && ytReady && ytPlayer) ytPlayer.seekTo(0, true);
    else audio.currentTime = 0;
    return;
  }
  playSong((currentIndex - 1 + songs.length) % songs.length);
}

/* ===========================
   SHUFFLE / REPEAT
=========================== */
function toggleShuffle() {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);
  showToast(isShuffle ? "Shuffle ON 🔀" : "Shuffle OFF", "info");
}

function toggleRepeat() {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);
  showToast(isRepeat ? "Repeat ON 🔁" : "Repeat OFF", "info");
}

/* ===========================
   LIKE
=========================== */
function toggleLike() {
  const song = songs[currentIndex];
  if (likedSongs.has(song.id)) {
    likedSongs.delete(song.id);
    likeBtn.className = "like-btn";
    likeBtn.innerHTML = '<i class="far fa-heart"></i>';
    showToast(`Removed from Liked Songs`, "info");
  } else {
    likedSongs.add(song.id);
    likeBtn.className = "like-btn liked";
    likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast(`❤️ Added to Liked Songs!`, "success");
  }
  renderAll();
}

function playLiked() {
  const likedArr = songs.filter(s => likedSongs.has(s.id));
  if (likedArr.length === 0) { showToast("Koi liked songs nahi hai!", "error"); return; }
  const idx = songs.findIndex(s => s.id === likedArr[0].id);
  playSong(idx);
}

function shuffleLiked() {
  const likedArr = songs.filter(s => likedSongs.has(s.id));
  if (likedArr.length === 0) { showToast("Koi liked songs nahi hai!", "error"); return; }
  const rand = likedArr[Math.floor(Math.random() * likedArr.length)];
  const idx = songs.findIndex(s => s.id === rand.id);
  isShuffle = true; shuffleBtn.classList.add("active");
  playSong(idx);
}

/* ===========================
   VOLUME
=========================== */
function changeVolume(val) {
  audio.volume = val / 100;
  if (ytReady && ytPlayer && typeof ytPlayer.setVolume === "function") {
    ytPlayer.setVolume(Number(val));
    if (val == 0) ytPlayer.mute();
    else ytPlayer.unMute();
  }
  volumeBar.style.setProperty("--vol", val + "%");
  if (val == 0) volumeIcon.className = "fas fa-volume-mute";
  else if (val < 50) volumeIcon.className = "fas fa-volume-down";
  else volumeIcon.className = "fas fa-volume-up";
  isMuted = val == 0;
}

let prevVol = 70;
function toggleMute() {
  if (isMuted) {
    audio.volume = prevVol / 100;
    volumeBar.value = prevVol;
    changeVolume(prevVol);
  } else {
    prevVol = parseInt(volumeBar.value);
    volumeBar.value = 0;
    changeVolume(0);
  }
  isMuted = !isMuted;
}

/* ===========================
   PROGRESS BAR
=========================== */
function formatTime(s) {
  if (!s || isNaN(s)) return "0:00";
  return `${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,"0")}`;
}

audio.addEventListener("timeupdate", () => {
  if (activeEngine !== "audio" || !audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = pct + "%";
  currentTimeEl.textContent = formatTime(audio.currentTime);
  totalTimeEl.textContent = formatTime(audio.duration);
  updateLyricsHighlight();
});

audio.addEventListener("ended", () => {
  if (activeEngine !== "audio") return;
  if (isRepeat) { audio.currentTime = 0; audio.play(); }
  else nextSong();
});

function seekClick(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  if (activeEngine === "youtube" && ytReady && ytPlayer) {
    const dur = ytPlayer.getDuration();
    if (dur) {
      ytPlayer.seekTo(pct * dur, true);
      progressFill.style.width = pct * 100 + "%";
      currentTimeEl.textContent = formatTime(pct * dur);
    }
    return;
  }
  if (audio.duration) audio.currentTime = pct * audio.duration;
}

/* ===========================
   SEARCH
=========================== */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[ch]));
}

function renderSearchResultsUI() {
  const resultsEl = document.getElementById("searchResults");
  const { query, merged, nextPageToken, usedMode } = searchState;

  if (merged.length === 0) {
    resultsEl.innerHTML = `<div class="search-hint"><i class="fas fa-search fa-3x"></i><p>"${escapeHtml(query)}" nahi mila 😔</p></div>`;
    return;
  }

  resultsEl.innerHTML = `
    <div class="search-results-title">"${escapeHtml(query)}" ke results (${merged.length}) <span class="search-api-badge ${usedMode === "yt" ? "yt" : ""}">${usedMode === "yt" ? "Full Songs • YouTube" : "30s Previews • iTunes"}</span></div>
    <table class="songs-table">
      <thead><tr><th>#</th><th>Title</th><th>Album</th><th><i class="fas fa-clock"></i></th></tr></thead>
      <tbody id="searchSongList"></tbody>
    </table>
    ${nextPageToken ? `<div class="load-more-wrap"><button class="outline-btn" id="loadMoreBtn" onclick="loadMoreSearchResults()"><i class="fas fa-plus"></i> Load More Songs</button></div>` : ""}
  `;
  renderSongTable("searchSongList", merged, merged.map(s => s.globalIndex));
}

async function fetchAndAppendSearchPage(isLoadMore = false) {
  const token = activeSearchToken;
  const trimmed = searchState.query;
  const hasYtKey = Boolean(getYtApiKey());

  if (hasYtKey) {
    const { items: ytItems, nextPageToken } = await fetchYoutubeSongs(
      trimmed,
      25,
      isLoadMore ? searchState.nextPageToken : ""
    );
    if (token !== activeSearchToken) return false;
    searchState.nextPageToken = nextPageToken;
    ytItems.forEach(item => {
      const vid = item.id.videoId;
      const sn = item.snippet || {};
      const thumb = sn.thumbnails && (sn.thumbnails.high || sn.thumbnails.medium || sn.thumbnails.default);
      const idx = registerYoutubeTrack(vid, sn.title, sn.channelTitle, thumb ? thumb.url : "");
      const key = `yt|${vid}`;
      if (!searchState.seenKeys.has(key)) {
        searchState.seenKeys.add(key);
        searchState.merged.push({ ...songs[idx], globalIndex: idx });
      }
    });
    return true;
  }

  let pipedOk = false;
  try {
    const { items: pipedItems, nextpage } = await fetchPipedSongs(
      trimmed,
      25,
      isLoadMore ? searchState.nextPageToken : ""
    );
    if (token !== activeSearchToken) return false;
    if (pipedItems.length > 0) {
      pipedOk = true;
      searchState.nextPageToken = nextpage;
      const allIds = pipedItems.map(p => p.videoId);
      pipedItems.forEach((item, pos) => {
        const backups = allIds.filter((id, j) => j !== pos).slice(0, 4);
        const idx = registerYoutubeTrack(
          item.videoId,
          item.title,
          item.artist,
          `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`,
          item.duration,
          backups
        );
        const key = `yt|${item.videoId}`;
        if (!searchState.seenKeys.has(key)) {
          searchState.seenKeys.add(key);
          searchState.merged.push({ ...songs[idx], globalIndex: idx });
        }
      });
    }
  } catch (_) {}

  if (!pipedOk && !isLoadMore) {
    searchState.usedMode = "itunes";
    searchState.nextPageToken = null;
    const apiTracks = await fetchItunesSongs(trimmed, 25);
    if (token !== activeSearchToken) return false;
    apiTracks.forEach(track => {
      const idx = registerApiTrack(track);
      const key = `${songs[idx].title.toLowerCase()}|${songs[idx].artist.toLowerCase()}`;
      if (!searchState.seenKeys.has(key)) {
        searchState.seenKeys.add(key);
        searchState.merged.push({ ...songs[idx], globalIndex: idx });
      }
    });
  }
  return true;
}

async function loadMoreSearchResults() {
  if (!searchState.nextPageToken) return;
  const btn = document.getElementById("loadMoreBtn");
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Loading...`;
  }
  try {
    const ok = await fetchAndAppendSearchPage(true);
    if (ok) renderSearchResultsUI();
  } catch (_) {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i class="fas fa-plus"></i> Load More Songs`;
    }
    showToast("Aur songs load nahi ho paaye.", "error");
  }
}

function handleSearch(query) {
  const resultsEl = document.getElementById("searchResults");
  const trimmed = query.trim();
  clearTimeout(searchDebounceTimer);
  const token = ++activeSearchToken;

  if (!trimmed) {
    resultsEl.innerHTML = `<div class="search-hint"><i class="fas fa-search fa-3x"></i><p>Search karo koi bhi song, artist ya YouTube link paste karo!</p></div>`;
    return;
  }

  // Direct YouTube URL / Video ID pasted into Search (works without API key!)
  const pastedYtId = extractYoutubeId(trimmed);
  if (pastedYtId) {
    const idx = registerYoutubeTrack(pastedYtId, `YouTube Song (${pastedYtId})`, "YouTube Full Track");
    resultsEl.innerHTML = `
      <div class="search-results-title">YouTube Link Ready <span class="search-api-badge yt">Full Song • YouTube</span></div>
      <table class="songs-table">
        <thead><tr><th>#</th><th>Title</th><th>Album</th><th><i class="fas fa-clock"></i></th></tr></thead>
        <tbody id="searchSongList"></tbody>
      </table>
    `;
    renderSongTable("searchSongList", [songs[idx]], [idx]);
    fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${pastedYtId}`)
      .then(r => r.json())
      .then(info => {
        if (token !== activeSearchToken || !info || !info.title) return;
        songs[idx].title = info.title;
        if (info.author_name) songs[idx].artist = info.author_name;
        renderSongTable("searchSongList", [songs[idx]], [idx]);
      })
      .catch(() => {});
    return;
  }

  const q = trimmed.toLowerCase();
  const localMatches = songs.map((s, i) => ({ ...s, globalIndex: i }))
    .filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.album.toLowerCase().includes(q));

  searchState = {
    query: trimmed,
    merged: [],
    seenKeys: new Set(),
    nextPageToken: null,
    usedMode: "yt"
  };

  localMatches.forEach(item => {
    const key = item.youtubeId ? `yt|${item.youtubeId}` : `${item.title.toLowerCase()}|${item.artist.toLowerCase()}`;
    if (!searchState.seenKeys.has(key)) {
      searchState.seenKeys.add(key);
      searchState.merged.push(item);
    }
  });

  resultsEl.innerHTML = `
    <div class="search-results-title">Searching "${escapeHtml(trimmed)}"... <span class="search-api-badge yt">Full Songs</span></div>
    ${localMatches.length ? `
      <table class="songs-table">
        <thead><tr><th>#</th><th>Title</th><th>Album</th><th><i class="fas fa-clock"></i></th></tr></thead>
        <tbody id="searchSongList"></tbody>
      </table>
    ` : `<div class="search-hint"><i class="fas fa-spinner fa-spin fa-2x"></i><p>Songs search ho rahe hain...</p></div>`}
  `;
  if (localMatches.length) {
    renderSongTable("searchSongList", localMatches, localMatches.map(s => s.globalIndex));
  }

  searchDebounceTimer = setTimeout(async () => {
    try {
      const ok = await fetchAndAppendSearchPage(false);
      if (ok && token === activeSearchToken) renderSearchResultsUI();
    } catch (_) {
      if (token !== activeSearchToken) return;
      if (localMatches.length === 0) {
        resultsEl.innerHTML = `<div class="search-hint"><i class="fas fa-wifi fa-3x"></i><p>Live search unavailable — local songs mein "${escapeHtml(trimmed)}" nahi mila.</p></div>`;
      }
    }
  }, 400);
}

/* ===========================
   TOAST NOTIFICATIONS
=========================== */
function showToast(msg, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icon = type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️";
  toast.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ===========================
   CONTEXT MENU
=========================== */
function openContextMenu(e, index) {
  e.preventDefault();
  ctxTargetIndex = index;
  contextMenu.style.left = Math.min(e.clientX, window.innerWidth - 200) + "px";
  contextMenu.style.top = Math.min(e.clientY, window.innerHeight - 200) + "px";
  contextMenu.classList.add("show");
}

document.addEventListener("click", () => contextMenu.classList.remove("show"));

function ctxPlay() { if (ctxTargetIndex >= 0) playSong(ctxTargetIndex); }
function ctxAddQueue() {
  if (ctxTargetIndex >= 0) {
    queue.push(ctxTargetIndex);
    showToast(`Added to queue: ${songs[ctxTargetIndex].title}`, "success");
    renderQueue();
  }
}
function ctxLike() {
  if (ctxTargetIndex >= 0) {
    const song = songs[ctxTargetIndex];
    likedSongs.add(song.id);
    showToast(`❤️ Liked: ${song.title}`, "success");
    renderAll();
  }
}
function ctxShare() {
  const song = songs[ctxTargetIndex];
  if (navigator.clipboard) navigator.clipboard.writeText(`Now listening: ${song.title} by ${song.artist}`);
  showToast("Song link copied! 🔗", "info");
}
function ctxInfo() {
  if (ctxTargetIndex < 0) return;
  const song = songs[ctxTargetIndex];
  document.getElementById("infoModalBody").innerHTML = `
    <img src="${song.cover}" class="info-cover" alt="${song.title}"/>
    <div class="info-row"><span class="info-label">Title</span><span class="info-value">${song.title}</span></div>
    <div class="info-row"><span class="info-label">Artist</span><span class="info-value">${song.artist}</span></div>
    <div class="info-row"><span class="info-label">Album</span><span class="info-value">${song.album}</span></div>
    <div class="info-row"><span class="info-label">Duration</span><span class="info-value">${song.duration}</span></div>
    <div class="info-row"><span class="info-label">Liked</span><span class="info-value">${likedSongs.has(song.id) ? "❤️ Yes" : "🤍 No"}</span></div>
  `;
  document.getElementById("infoModal").classList.add("show");
}
function closeInfoModal() { document.getElementById("infoModal").classList.remove("show"); }

/* ===========================
   SLEEP TIMER
=========================== */
function openSleepModal() { document.getElementById("sleepModal").classList.add("show"); }
function closeSleepModal() { document.getElementById("sleepModal").classList.remove("show"); }

function setSleepTimer(minutes) {
  if (sleepTimerId) clearTimeout(sleepTimerId);
  if (sleepInterval) clearInterval(sleepInterval);
  const ms = minutes * 60 * 1000;
  sleepEndTime = Date.now() + ms;
  sleepTimerId = setTimeout(() => {
    stopAllPlayback(); isPlaying = false; updatePlayIcon();
    showToast("💤 Sleep Timer: Music stopped!", "info");
    clearTimerUI(); renderAll();
  }, ms);
  startTimerCountdown();
  showToast(`⏱ Sleep timer set: ${minutes} min`, "success");
  document.getElementById("timerBadge").style.display = "inline";
  document.getElementById("timerBadge").textContent = minutes + "m";
  closeSleepModal();
}

function setCustomTimer() {
  const val = parseInt(document.getElementById("customMinutes").value);
  if (!val || val < 1) { showToast("Valid minutes daalo!", "error"); return; }
  setSleepTimer(val);
}

function startTimerCountdown() {
  const statusEl = document.getElementById("timerStatus");
  const cancelBtn = document.getElementById("cancelTimerBtn");
  statusEl.style.display = "block";
  cancelBtn.style.display = "flex";
  sleepInterval = setInterval(() => {
    const remaining = sleepEndTime - Date.now();
    if (remaining <= 0) { clearInterval(sleepInterval); return; }
    const m = Math.floor(remaining / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    statusEl.textContent = `⏱ Music stops in: ${m}:${s.toString().padStart(2,"0")}`;
    document.getElementById("timerBadge").textContent = `${m}m ${s}s`;
  }, 1000);
}

function cancelSleepTimer() {
  if (sleepTimerId) clearTimeout(sleepTimerId);
  if (sleepInterval) clearInterval(sleepInterval);
  sleepTimerId = null; sleepEndTime = null;
  clearTimerUI();
  showToast("Sleep timer cancelled!", "info");
  closeSleepModal();
}

function clearTimerUI() {
  document.getElementById("timerStatus").style.display = "none";
  document.getElementById("cancelTimerBtn").style.display = "none";
  document.getElementById("timerBadge").style.display = "none";
}

/* ===========================
   THEME TOGGLE
=========================== */
function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  document.getElementById("themeIcon").className = isDark ? "fas fa-moon" : "fas fa-sun";
  document.getElementById("themeLabel").textContent = isDark ? "Dark Mode" : "Light Mode";
  showToast(isDark ? "🌙 Dark Mode ON" : "☀️ Light Mode ON", "info");
}

/* ===========================
   LYRICS
=========================== */
function updateLyrics() {
  const song = songs[currentIndex];
  document.getElementById("lyricsCover").src = song.cover;
  document.getElementById("lyricsTitle").textContent = song.title;
  document.getElementById("lyricsArtist").textContent = song.artist;
  const lyricsBox = document.getElementById("lyricsBox");
  const lines = song.lyrics.split("\n");
  lyricsBox.innerHTML = lines.map((line, i) =>
    `<p class="lyric-line" data-index="${i}">${line || "&nbsp;"}</p>`
  ).join("");
}

function updateLyricsHighlight() {
  const dur = getActiveDuration();
  if (!dur) return;
  const lines = document.querySelectorAll(".lyric-line");
  if (!lines.length) return;
  const pct = getActiveCurrentTime() / dur;
  const activeIdx = Math.floor(pct * lines.length);
  lines.forEach((l, i) => {
    l.classList.toggle("active-line", i === activeIdx);
  });
  // Scroll active line into view
  const activeLine = lines[activeIdx];
  if (activeLine && document.getElementById("lyricsView").classList.contains("active")) {
    activeLine.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/* ===========================
   VISUALIZER (Canvas)
=========================== */
let analyser, dataArray, source, audioCtx;
let visualizerRunning = false;
let animFrame;
const BAR_COUNT = 20;

function initVisualizer() {
  // Using simulated visualizer to avoid CORS issues with audio
  simulateVisualizer();
}

function drawVisualizer() {
  // Not used - using simulated visualizer
}

function simulateVisualizer() {
  animFrame = requestAnimationFrame(simulateVisualizer);
  const fakeData = new Uint8Array(BAR_COUNT);
  for (let i = 0; i < BAR_COUNT; i++) {
    fakeData[i] = isPlaying ? Math.random() * 180 + 20 : 10;
  }
  drawBars(fakeData);
}

function drawBars(data) {
  const W = visualizerCanvas.width, H = visualizerCanvas.height;
  ctx2d.clearRect(0, 0, W, H);
  const barW = W / BAR_COUNT - 1;
  for (let i = 0; i < BAR_COUNT; i++) {
    const val = (data[i] || 0) / 255;
    const barH = val * H;
    const gradient = ctx2d.createLinearGradient(0, H - barH, 0, H);
    gradient.addColorStop(0, "#1db954");
    gradient.addColorStop(1, "#0a7a35");
    ctx2d.fillStyle = isPlaying ? gradient : "#333";
    ctx2d.beginPath();
    ctx2d.roundRect(i * (barW + 1), H - barH, barW, barH, 2);
    ctx2d.fill();
  }
}

/* ===========================
   KEYBOARD SHORTCUTS
=========================== */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeSidebar();
    closeSleepModal();
    closeInfoModal();
    closeYtModal();
    closeAuthModal();
    closeAccountModal();
    closePremiumModal();
  }
  if (e.target.tagName === "INPUT") return;
  if (e.code === "Space") { e.preventDefault(); togglePlay(); }
  else if (e.code === "ArrowRight") nextSong();
  else if (e.code === "ArrowLeft") prevSong();
  else if (e.code === "ArrowUp") { const v = Math.min(100, +volumeBar.value + 10); volumeBar.value = v; changeVolume(v); }
  else if (e.code === "ArrowDown") { const v = Math.max(0, +volumeBar.value - 10); volumeBar.value = v; changeVolume(v); }
  else if (e.key === "m" || e.key === "M") toggleMute();
  else if (e.key === "l" || e.key === "L") toggleLike();
  else if (e.key === "s" || e.key === "S") toggleShuffle();
});

/* ===========================
   CLOSE MODALS ON BACKDROP
=========================== */
document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", e => {
    if (e.target === overlay) {
      overlay.classList.remove("show");
    }
  });
});

/* ===========================
   AUTH, ACCOUNT & PREMIUM QR
=========================== */
const AUTH_USERS_KEY = "spotify_clone_users";
const AUTH_SESSION_KEY = "spotify_clone_current_user";
const UPI_ID = "spotifyclone@upi";
const TRIAL_DURATION_MS = 24 * 60 * 60 * 1000;
let selectedPlan = { name: "Individual", price: 119, duration: "1 Month" };

function normalizePhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

function formatPhoneDisplay(phone) {
  const clean = normalizePhone(phone);
  return clean.length === 10 ? `+91 ${clean}` : (phone || "Not added");
}

function createOneDayTrial() {
  const now = Date.now();
  return {
    active: true,
    isTrial: true,
    plan: "1-Day Free Trial",
    price: 0,
    duration: "24 Hours",
    activatedAt: new Date(now).toISOString(),
    expiresAt: now + TRIAL_DURATION_MS
  };
}

function formatRemainingTrial(expiresAt) {
  const diff = Math.max(0, (expiresAt || 0) - Date.now());
  const hrs = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${hrs}h ${mins}m left`;
}

function findUserIndex(users, user) {
  return users.findIndex(u =>
    (user.phone && u.phone === user.phone) || (user.email && u.email === user.email)
  );
}

function syncUserSubscription(user) {
  if (!user || !user.premium) return user;
  if (user.premium.isTrial && user.premium.expiresAt && Date.now() >= user.premium.expiresAt) {
    user.premium = { ...user.premium, active: false, expired: true };
    const users = getStoredUsers();
    const idx = findUserIndex(users, user);
    if (idx !== -1) {
      users[idx].premium = user.premium;
      saveStoredUsers(users);
    }
    try { localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user)); } catch (_) {}
  }
  return user;
}

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "[]");
  } catch (_) {
    return [];
  }
}

function saveStoredUsers(users) {
  try { localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users)); } catch (_) {}
}

function getCurrentUser() {
  try {
    const raw = JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || "null");
    return syncUserSubscription(raw);
  } catch (_) {
    return null;
  }
}

function setCurrentUser(user) {
  try {
    if (user) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(AUTH_SESSION_KEY);
  } catch (_) {}
  updateAuthUI();
}

function updateAuthUI() {
  const user = getCurrentUser();
  const authBtn = document.getElementById("authBtn");
  const premiumBtn = document.getElementById("premiumBtn");
  if (!authBtn || !premiumBtn) return;

  if (user) {
    const initial = (user.name || user.phone || user.email || "U").trim().charAt(0).toUpperCase();
    const firstName = (user.name || "User").trim().split(/\s+/)[0];
    authBtn.className = "signup-btn user-pill";
    authBtn.innerHTML = `<span class="user-avatar-dot">${escapeHtml(initial)}</span><span>${escapeHtml(firstName)}</span>`;
    if (user.premium && user.premium.active) {
      premiumBtn.classList.add("active-premium");
      premiumBtn.innerHTML = user.premium.isTrial
        ? `<i class="fas fa-gift"></i> <span>1-Day Free</span>`
        : `<i class="fas fa-crown"></i> <span>Premium</span>`;
    } else {
      premiumBtn.classList.remove("active-premium");
      premiumBtn.innerHTML = `<i class="fas fa-crown"></i> <span>Premium</span>`;
    }
  } else {
    authBtn.className = "signup-btn";
    authBtn.textContent = "Sign Up";
    premiumBtn.classList.remove("active-premium");
    premiumBtn.innerHTML = `<i class="fas fa-crown"></i> <span>Premium</span>`;
  }
}

function handleAuthBtnClick() {
  if (getCurrentUser()) openAccountModal();
  else openAuthModal("signup");
}

function openAuthModal(tab = "signup") {
  switchAuthTab(tab);
  document.getElementById("authModal").classList.add("show");
}

function closeAuthModal() {
  document.getElementById("authModal").classList.remove("show");
}

function switchAuthTab(tab) {
  const isSignup = tab === "signup";
  document.getElementById("tabSignupBtn").classList.toggle("active", isSignup);
  document.getElementById("tabLoginBtn").classList.toggle("active", !isSignup);
  document.getElementById("signupForm").style.display = isSignup ? "flex" : "none";
  document.getElementById("loginForm").style.display = isSignup ? "none" : "flex";
  document.getElementById("authModalTitle").innerHTML = isSignup
    ? `<i class="fab fa-spotify" style="color:var(--green)"></i> Sign Up for Spotify`
    : `<i class="fab fa-spotify" style="color:var(--green)"></i> Log In to Spotify`;
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const phone = normalizePhone(document.getElementById("signupPhone").value);
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;

  if (!name) {
    showToast("Apna poora naam daalein!", "error");
    return false;
  }
  if (!/^\d{10}$/.test(phone)) {
    showToast("Valid 10-digit mobile number daalein!", "error");
    return false;
  }
  if (password.length < 6) {
    showToast("Password kam se kam 6 characters ka hona chahiye!", "error");
    return false;
  }

  const users = getStoredUsers();
  const duplicate = users.find(u => (u.phone && u.phone === phone) || (email && u.email === email));
  if (duplicate) {
    showToast("Yeh mobile number ya email pehle se registered hai — Log In karein!", "info");
    switchAuthTab("login");
    document.getElementById("loginIdentifier").value = phone || email;
    return false;
  }

  const trialPremium = createOneDayTrial();
  const newUser = { name, phone, email, password, trialUsed: true, premium: trialPremium };
  users.push(newUser);
  saveStoredUsers(users);
  setCurrentUser({ name, phone, email, trialUsed: true, premium: trialPremium });
  document.getElementById("signupForm").reset();
  closeAuthModal();
  showToast(`🎁 Welcome ${name}! 1-Day Free Premium Trial (24 hrs) activate ho gaya!`, "success");
  notifyOwner("SIGNUP + 1-Day Free Trial", {
    name,
    phone: formatPhoneDisplay(phone),
    email: email || "Not linked",
    plan: "1-Day Free Trial (24h)",
    amount: "₹0",
    ref: "Auto Trial"
  });
  return false;
}

function handleLogin(e) {
  e.preventDefault();
  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;
  const phoneCand = normalizePhone(identifier);
  const emailCand = identifier.toLowerCase();
  const users = getStoredUsers();

  if (users.length === 0) {
    showToast("Is browser me koi account saved nahi hai — pehle Sign Up karein!", "error");
    return false;
  }

  const account = users.find(u =>
    (phoneCand.length === 10 && u.phone === phoneCand) ||
    (emailCand && u.email === emailCand)
  );
  if (!account) {
    showToast("Yeh Mobile/Email registered nahi hai — pehle Sign Up karein!", "error");
    return false;
  }
  if (account.password !== password) {
    showToast("Password galat hai! Sahi password daalein.", "error");
    return false;
  }

  const matched = account;
  setCurrentUser({
    name: matched.name,
    phone: matched.phone || "",
    email: matched.email || "",
    trialUsed: !!matched.trialUsed,
    premium: matched.premium || null
  });
  document.getElementById("loginForm").reset();
  closeAuthModal();
  showToast(`👋 Welcome back, ${matched.name}!`, "success");
  const planName = matched.premium && matched.premium.active ? matched.premium.plan : "Free Plan";
  notifyOwner("LOGIN", {
    name: matched.name,
    phone: formatPhoneDisplay(matched.phone),
    email: matched.email || "Not linked",
    plan: planName,
    amount: "-",
    ref: "User Login"
  });
  return false;
}

function openAccountModal() {
  const user = getCurrentUser();
  if (!user) { openAuthModal("signup"); return; }
  const initial = (user.name || "U").trim().charAt(0).toUpperCase();
  document.getElementById("accountAvatar").textContent = initial;
  document.getElementById("accountName").textContent = user.name;
  document.getElementById("accountPhone").textContent = formatPhoneDisplay(user.phone);
  document.getElementById("accountEmail").textContent = user.email || "No email linked";
  document.getElementById("accountAuthStatus").textContent = user.phone ? "✅ Mobile Verified" : "Email Account";
  document.getElementById("accountLikedCount").textContent = likedSongs.size + " songs";
  const badge = document.getElementById("accountPlanBadge");
  const detail = document.getElementById("accountPlanDetail");
  const upgBtn = document.getElementById("accountUpgradeBtn");
  if (user.premium && user.premium.active) {
    if (user.premium.isTrial) {
      badge.className = "plan-badge trial";
      badge.textContent = "🎁 1-Day Free Trial";
      detail.textContent = `1-Day Free Trial • ${formatRemainingTrial(user.premium.expiresAt)}`;
      upgBtn.innerHTML = `<i class="fas fa-crown"></i> Upgrade After Trial`;
    } else {
      badge.className = "plan-badge premium";
      badge.textContent = `👑 ${user.premium.plan} Premium`;
      detail.textContent = `${user.premium.plan} (${user.premium.duration}) • Active`;
      upgBtn.innerHTML = `<i class="fas fa-crown"></i> Change / Renew Plan`;
    }
  } else {
    badge.className = "plan-badge";
    badge.textContent = user.premium && user.premium.expired ? "Trial Ended • Free" : "Free Plan";
    detail.textContent = user.premium && user.premium.expired ? "1-Day Trial Expired" : "Free (Basic)";
    upgBtn.innerHTML = `<i class="fas fa-crown"></i> Upgrade to Premium`;
  }
  document.getElementById("accountModal").classList.add("show");
}

function closeAccountModal() {
  document.getElementById("accountModal").classList.remove("show");
}

function logoutUser() {
  setCurrentUser(null);
  closeAccountModal();
  showToast("Logged out successfully.", "info");
}

function updatePremiumTrialBanner() {
  const user = getCurrentUser();
  const box = document.getElementById("premiumTrialBox");
  const desc = document.getElementById("premiumTrialDesc");
  const btn = document.getElementById("premiumTrialBtn");
  if (!box || !desc || !btn) return;

  box.style.display = "flex";
  if (!user) {
    desc.textContent = "Mobile number se Sign Up karein aur 24 ghante ka Premium bilkul free paayein!";
    btn.textContent = "Sign Up Free";
    btn.disabled = false;
  } else if (user.premium && user.premium.active && user.premium.isTrial) {
    desc.textContent = `Aapka 1-Day Free Trial active hai (${formatRemainingTrial(user.premium.expiresAt)})`;
    btn.textContent = "Active Now";
    btn.disabled = true;
  } else if (user.premium && user.premium.active) {
    desc.textContent = `Aapka ${user.premium.plan} Premium active hai!`;
    btn.textContent = "Subscribed";
    btn.disabled = true;
  } else if (!user.trialUsed) {
    desc.textContent = "24 ghante ka 1-Day Free Trial bina payment ke turant chalu karein!";
    btn.textContent = "Claim 1-Day Free";
    btn.disabled = false;
  } else {
    desc.textContent = "1-Day Free Trial use ho chuka hai — neeche se plan chunein.";
    btn.textContent = "Trial Used";
    btn.disabled = true;
  }
}

function handlePremiumTrialClick() {
  const user = getCurrentUser();
  if (!user) {
    closePremiumModal();
    openAuthModal("signup");
    return;
  }
  if (user.trialUsed || (user.premium && user.premium.active)) return;
  const trial = createOneDayTrial();
  user.trialUsed = true;
  user.premium = trial;
  const users = getStoredUsers();
  const idx = findUserIndex(users, user);
  if (idx !== -1) {
    users[idx].trialUsed = true;
    users[idx].premium = trial;
    saveStoredUsers(users);
  }
  setCurrentUser(user);
  updatePremiumTrialBanner();
  closePremiumModal();
  showToast("🎁 1-Day Free Premium Trial (24 hrs) activate ho gaya!", "success");
  notifyOwner("1-Day Free Trial Activated", {
    name: user.name,
    phone: formatPhoneDisplay(user.phone),
    email: user.email || "Not linked",
    plan: "1-Day Free Trial (24h)",
    amount: "₹0",
    ref: "Free Trial"
  });
}

function openPremiumModal() {
  backToPlans();
  updatePremiumTrialBanner();
  document.getElementById("premiumModal").classList.add("show");
}

function closePremiumModal() {
  document.getElementById("premiumModal").classList.remove("show");
}

function backToPlans() {
  document.getElementById("premiumPlansStep").style.display = "block";
  document.getElementById("premiumQrStep").style.display = "none";
}

function selectPlan(name, price, duration) {
  selectedPlan = { name, price, duration };
  document.getElementById("qrPlanTitle").textContent = `${name} (${duration})`;
  document.getElementById("qrPlanAmount").textContent = `₹${price}`;
  document.getElementById("upiIdText").textContent = UPI_ID;
  document.getElementById("upiRefInput").value = "";
  document.getElementById("premiumPlansStep").style.display = "none";
  document.getElementById("premiumQrStep").style.display = "block";
  renderUpiQrCode(price, name);
}

function drawFallbackQrCanvas(seedText) {
  const canvas = document.getElementById("upiQrCanvas");
  const img = document.getElementById("upiQrImg");
  if (!canvas) return;
  img.style.display = "none";
  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  const size = 180;
  const cells = 21;
  const cell = Math.floor(size / cells);
  const offset = Math.floor((size - cells * cell) / 2);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#000000";

  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        if (border || inner) {
          ctx.fillRect(offset + (c0 + c) * cell, offset + (r0 + r) * cell, cell, cell);
        }
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, cells - 7);
  drawFinder(cells - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= cells - 8;
      const inBotLeft = r >= cells - 8 && c < 8;
      if (inTopLeft || inTopRight || inBotLeft) continue;
      hash ^= (r * 31 + c * 17);
      hash = Math.imul(hash, 16777619);
      if ((hash >>> 0) % 2 === 0) {
        ctx.fillRect(offset + c * cell, offset + r * cell, cell, cell);
      }
    }
  }
}

function renderUpiQrCode(price, planName) {
  const upiUri = `upi://pay?pa=${UPI_ID}&pn=SpotifyClone&tn=${encodeURIComponent("Spotify " + planName)}&am=${price}&cu=INR`;
  const img = document.getElementById("upiQrImg");
  const canvas = document.getElementById("upiQrCanvas");
  canvas.style.display = "none";
  img.style.display = "block";
  img.onerror = () => drawFallbackQrCanvas(upiUri);
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUri)}`;
}

function copyUpiId() {
  if (navigator.clipboard) navigator.clipboard.writeText(UPI_ID);
  showToast(`UPI ID copied: ${UPI_ID}`, "info");
}

function confirmQrPayment() {
  const ref = (document.getElementById("upiRefInput").value || "").trim() || ("UPI" + Date.now().toString().slice(-8));
  const premiumData = {
    active: true,
    isTrial: false,
    plan: selectedPlan.name,
    price: selectedPlan.price,
    duration: selectedPlan.duration,
    ref,
    activatedAt: new Date().toISOString()
  };

  let user = getCurrentUser();
  if (!user) {
    user = { name: "Premium Member", phone: "", email: "member@spotifyclone.local", trialUsed: true, premium: premiumData };
  } else {
    user.premium = premiumData;
    const users = getStoredUsers();
    const uIdx = findUserIndex(users, user);
    if (uIdx !== -1) {
      users[uIdx].premium = premiumData;
      saveStoredUsers(users);
    }
  }
  setCurrentUser(user);
  closePremiumModal();
  showToast(`👑 ${selectedPlan.name} Premium Activated! (Ref: ${ref})`, "success");
  notifyOwner("SUBSCRIPTION ACTIVATED", {
    name: user.name,
    phone: formatPhoneDisplay(user.phone),
    email: user.email || "Guest",
    plan: `${selectedPlan.name} (${selectedPlan.duration})`,
    amount: `₹${selectedPlan.price}`,
    ref
  });
}

/* ===========================
   PRIVATE OWNER NOTIFICATION HOOK
   (Credentials stay strictly on server via /api/notify)
=========================== */
function notifyOwner(eventType, details = {}) {
  const payload = {
    event: eventType,
    name: details.name || "Unknown",
    phone: details.phone || "-",
    email: details.email || "-",
    plan: details.plan || "Free Plan",
    amount: details.amount || "-",
    ref: details.ref || "-",
    time: new Date().toLocaleString("en-IN")
  };
  fetch("/api/notify", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).catch(() => {});
}

/* ===========================
   INIT
=========================== */
audio.volume = 0.7;
changeVolume(70);

// First song in player
const first = songs[0];
playerCover.src = first.cover;
playerTitle.textContent = first.title;
playerArtist.textContent = first.artist;
audio.src = first.src;

// Start visualizer (simulated until user clicks play)
simulateVisualizer();

// Initialize YouTube IFrame API, saved key badge & user session
initYouTubeAPI();
updateYtModalUI();
updateAuthUI();

// Render all
renderAll();
updateLyrics();

// When user first clicks play, resume audio context if needed
audio.addEventListener("play", () => {
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}, { once: false });

// Show keyboard shortcut hint
setTimeout(() => showToast("⌨️ Shortcuts: Space=Play, ←→=Skip, L=Like, S=Shuffle", "info"), 1500);