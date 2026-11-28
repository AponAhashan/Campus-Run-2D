const TOTAL_LEVELS = 10;
const BASE_SECONDS = 40; // Level 1 = 40s
const STEP_SECONDS = 20; // +20s per level
const STORY_VIDEO_SRC = 'story.mp4';
const STORY_AUDIO_SRC = 'story-audio.mp3';
const MENU_BGM_SRC = 'menu-bgm.mp3';

// Custom Funny Obstacle Sound Files (Put these in the same folder as index.html)
const OBSTACLE_SFX_FILES = {
  guard: 'guard-mama.mp3',
  boroVai: 'boro-vai.mp3',
  girls: 'girls.mp3',
  dogs: 'dogs.mp3',
  professor: 'professor.mp3',
  singer: 'singer.mp3',
  playboy: 'playboy.mp3'
};

// Camera zoom-out factor (< 1 shows more of the upcoming road and obstacles)
const WORLD_SCALE = 0.82;

// Updated Level Order with matching map coordinates & location-specific obstacles
const LEVELS_CONFIG = [
  {
    level: 1,
    name: '1 number Gate',
    bgImage: 'level-1.jpg',
    mapX: 33.5,
    mapY: 85,
    obstacles: ['Guard mama', 'teacher', 'Announcement', 'Dogs', 'Bashh']
  },
  {
    level: 2,
    name: 'AB4',
    bgImage: 'level-2.jpg',
    mapX: 19,
    mapY: 42,
    obstacles: ['CT exam', 'Professor', 'Assignment', 'Bashh']
  },
  {
    level: 3,
    name: 'Auditorium',
    bgImage: 'level-3.jpg',
    mapX: 30,
    mapY: 31,
    obstacles: ['Cultural Club', 'Dancers', 'Band song', 'Couples', 'Bashh']
  },
  {
    level: 4,
    name: 'Engineering Complex',
    bgImage: 'level-4.jpg',
    mapX: 31.5,
    mapY: 13.5,
    obstacles: ['Engineer', 'Changaw Boro vai', 'Exams', 'Bashh']
  },
  {
    level: 5,
    name: 'Food Court',
    bgImage: 'level-5.jpg',
    mapX: 39.5,
    mapY: 36,
    obstacles: ['Juice', 'Ice-cream', 'Girls', 'Khichuri-dim', 'Couples', 'Bashh']
  },
  {
    level: 6,
    name: 'AB1',
    bgImage: 'level-6.jpg',
    mapX: 45,
    mapY: 45,
    obstacles: ['Guard mama', 'Girls', 'Best friend', 'Project', 'Pharmacist', 'Bashh']
  },
  {
    level: 7,
    name: 'Playground',
    bgImage: 'level-7.jpg',
    mapX: 34,
    mapY: 66,
    obstacles: ['Cricketer', 'Footballer', 'Assignment', 'dudhvaat', 'Bashh']
  },
  {
    level: 8,
    name: 'YKSG Halls',
    bgImage: 'level-8.jpg',
    mapX: 79,
    mapY: 50,
    obstacles: ['Boro vai', 'Guard mama', 'Hall Officers', 'Complain', 'Bashh']
  },
  {
    level: 9,
    name: 'Bonomaya',
    bgImage: 'level-9.jpg',
    mapX: 49.5,
    mapY: 38.5,
    obstacles: ['Guitarist', 'Singer', 'Playboy', 'Bashh']
  },
  {
    level: 10,
    name: 'RASG Halls',
    bgImage: 'level-10.jpg',
    mapX: 50.5,
    mapY: 20,
    obstacles: ['Boro Apu', 'Guard Khala', 'Dogs', 'Couples', 'Bashh']
  }
];

// Pixel Art Hero Palette & Sprite Matrices
const PIXEL_PALETTE = {
  K: '#111111', // Black outline & eyes
  H: '#8f3112', // Reddish-brown hair
  S: '#ebb277', // Skin tone
  B: '#1b6fb8', // Blue shirt
  P: '#3e522a', // Olive pants
  O: '#5c3b1e'  // Brown shoes
};

const HERO_RUN_1 = [
  '....KKKKKK......',
  '...KHHHHHHK.....',
  '..KHHHHHHHHK....',
  '.KHHHHHHHHHHK...',
  '.KHHKSSSSKHHK...',
  '.KHKSSSSSSSK....',
  '.KHKSSKKSSKK....',
  '.KHKSSKKSSKK....',
  '.KHKSSSSSSSSK...',
  '..KKSSKKKKSSK...',
  '...KSSSSSSSSK...',
  '....KKKKKKKK....',
  '..KKBBBBBBBBKK..',
  '.KBBBBBBKBBBBBK.',
  '.KBBKBBBKBBKBBK.',
  '.KBBKBBBKBBKBBK.',
  '.KSSKBBBBBBKSSK.',
  '..KKPPPPPPPPKK..',
  '...KPPPKKPPPK...',
  '..KOOOK..KOOOK..',
  '..KKKK....KKKK..'
];

const HERO_RUN_2 = [
  '....KKKKKK......',
  '...KHHHHHHK.....',
  '..KHHHHHHHHK....',
  '.KHHHHHHHHHHK...',
  '.KHHKSSSSKHHK...',
  '.KHKSSSSSSSK....',
  '.KHKSSKKSSKK....',
  '.KHKSSKKSSKK....',
  '.KHKSSSSSSSSK...',
  '..KKSSKKKKSSK...',
  '...KSSSSSSSSK...',
  '....KKKKKKKK....',
  '...KBBBBBBBBK...',
  '..KBBBBBKBBBBK..',
  '..KBBBBBKBBBBK..',
  '..KBBSSKKBBBBK..',
  '...KKPPPKKPPK...',
  '....KPPPK.KPPK..',
  '....KOOOK..KK...',
  '....KKKK........',
  '................'
];

const HERO_JUMP = [
  '...KKKKKK.......',
  '..KHHHHHHK......',
  '.KHHHHHHHHK.....',
  '.KHHHHHHHHHHK...',
  '.KHHKSSSSKHHK...',
  '.KHKSSSSSSSK....',
  '.KHKSSKKSSKK....',
  '.KHKSSKKSSKK....',
  '.KHKSSSSSSSSK...',
  '..KKSSKKKKSSK...',
  '...KSSSSSSSSK...',
  '....KKKKKKKK....',
  '.KKBBBBBBBBKK...',
  'KBBKBBBBKBBKBBK.',
  'KSSKBBBBKBBKSSK.',
  '.KK.KBBBBBBK.KK.',
  '....KPPPPPPK....',
  '...KPPPKKPPPK...',
  '..KOOOK..KOOOK..',
  '..KKKK....KKKK..',
  '................'
];

const HERO_SLIDE = [
  '............KKKKKK....',
  '...........KHHHHHHK...',
  '..........KHHHHHHHHK..',
  '..........KHKSSKKSSKK.',
  '..........KHKSSKKSSKK.',
  '....KKKKKK.KKSSSSSSSK.',
  '..KKPPPPPPBBBBBBBBKK..',
  '.KOOOPPPPPBBBBBBSSK...',
  'KOOOKPPPPPBBBBBBBBK...',
  'KKKK.KKKKKKKKKKKKK....'
];

// Preload per-level background images safely
const levelBgCache = {};
LEVELS_CONFIG.forEach((cfg) => {
  if (!cfg.bgImage) return;
  const img = new Image();
  img.src = cfg.bgImage;
  levelBgCache[cfg.level] = { img, loaded: false };
  img.addEventListener('load', () => {
    levelBgCache[cfg.level].loaded = true;
  });
  img.addEventListener('error', () => {
    levelBgCache[cfg.level].loaded = false;
  });
});

// Preload custom obstacle SFX safely
const obstacleSfxCache = {};
Object.entries(OBSTACLE_SFX_FILES).forEach(([key, src]) => {
  const audio = new Audio(src);
  audio.preload = 'auto';
  audio.volume = 0.95;
  obstacleSfxCache[key] = { audio, valid: true };
  audio.addEventListener('error', () => {
    obstacleSfxCache[key].valid = false;
  });
});

function getLevelConfig(level) {
  return LEVELS_CONFIG.find((l) => l.level === level) || LEVELS_CONFIG[0];
}

function getLevelDuration(level) {
  return BASE_SECONDS + (level - 1) * STEP_SECONDS;
}

// Reset test unlock so only Level 1 starts unlocked, and load saved progress
if (localStorage.getItem('campus_run_release_reset_v2') !== 'done') {
  localStorage.removeItem('campus_run_unlocked');
  localStorage.removeItem('campus_run_completed');
  localStorage.setItem('campus_run_release_reset_v2', 'done');
}

let unlockedLevel = Math.max(
  1,
  Math.min(TOTAL_LEVELS, parseInt(localStorage.getItem('campus_run_unlocked') || '1', 10) || 1)
);
let completedLevels = [];
try {
  const parsed = JSON.parse(localStorage.getItem('campus_run_completed') || '[]');
  completedLevels = Array.isArray(parsed) ? parsed : [];
} catch (_) {
  completedLevels = [];
}
let focusedLevelOnMap = unlockedLevel;
let hasWatchedStory = localStorage.getItem('campus_run_story_watched') === 'true';

function saveProgress() {
  localStorage.setItem('campus_run_unlocked', String(unlockedLevel));
  localStorage.setItem('campus_run_completed', JSON.stringify(completedLevels));
}

function markStoryWatched() {
  hasWatchedStory = true;
  localStorage.setItem('campus_run_story_watched', 'true');
}

// Screens & Elements
const menuBgmAudio = document.getElementById('menuBgmAudio');
const splashScreen = document.getElementById('splashScreen');
const splashLogo = document.querySelector('.splash-logo');
const storyScreen = document.getElementById('storyScreen');
const storyVideo = document.getElementById('storyVideo');
const storyAudio = document.getElementById('storyAudio');
const centerStoryTrigger = document.getElementById('centerStoryTrigger');
const centerStorySoundBtn = document.getElementById('centerStorySoundBtn');
const centerIconSoundOn = document.getElementById('centerIconSoundOn');
const centerIconSoundOff = document.getElementById('centerIconSoundOff');
const muteToggleBtn = document.getElementById('muteToggleBtn');
const iconSoundOn = document.getElementById('iconSoundOn');
const iconSoundOff = document.getElementById('iconSoundOff');
const skipStoryBtn = document.getElementById('skipStoryBtn');
const storyNoteScreen = document.getElementById('storyNoteScreen');
const storyNoteText = document.getElementById('storyNoteText');
const storyOkBtn = document.getElementById('storyOkBtn');
const homeScreen = document.getElementById('homeScreen');
const creditsScreen = document.getElementById('creditsScreen');
const creditItems = Array.from(document.querySelectorAll('.credit-item'));
const levelScreen = document.getElementById('levelScreen');
const gameScreen = document.getElementById('gameScreen');
const countdownOverlay = document.getElementById('countdownOverlay');
const countdownNumberEl = document.getElementById('countdownNumber');
const gameFinaleScreen = document.getElementById('gameFinaleScreen');
const finaleLine1 = document.getElementById('finaleLine1');
const finaleLine2 = document.getElementById('finaleLine2');
const finaleHomeBtn = document.getElementById('finaleHomeBtn');
const quitScreen = document.getElementById('quitScreen');

const allScreens = [
  splashScreen,
  storyScreen,
  storyNoteScreen,
  homeScreen,
  creditsScreen,
  levelScreen,
  gameScreen,
  gameFinaleScreen,
  quitScreen
];

const mapViewport = document.getElementById('mapViewport');
const mapPinsLayer = document.getElementById('mapPinsLayer');
const mapRouteSvg = document.getElementById('mapRouteSvg');

const hudLevelLabelEl = document.getElementById('hudLevelLabel');
const hudLevelEl = document.getElementById('hudLevel');
const hudTimerEl = document.getElementById('hudTimer');

const levelCompleteModal = document.getElementById('levelCompleteModal');
const gameOverModal = document.getElementById('gameOverModal');
const completeTitleEl = document.getElementById('completeTitle');
const completeInfoEl = document.getElementById('completeInfo');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const failReasonEl = document.getElementById('failReason');
const failTimeInfoEl = document.getElementById('failTimeInfo');

let hasExternalAudio = true;
let isMuted = false;
let storyTransitionTimer = null;
let noteRevealTimer = null;
let creditsTimers = [];
let levelSerialTimers = [];
let finaleTimers = [];
let screenTransitionTimer = null;
let countdownTimers = [];
let isCountingDown = false;

// Sound Effects (Web Audio API)
let audioCtx = null;
let audioUnlocked = false;

function unlockMobileAudio(ctx) {
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (!audioUnlocked) {
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      audioUnlocked = true;
    } catch (_) {}
  }
}

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx) {
    unlockMobileAudio(audioCtx);
  }
  return audioCtx;
}

function runWithUnlockedAudio(playFn) {
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio) return;

  if (ctxAudio.state === 'running') {
    playFn(ctxAudio);
  } else {
    ctxAudio
      .resume()
      .then(() => {
        unlockMobileAudio(ctxAudio);
        playFn(ctxAudio);
      })
      .catch(() => {
        playFn(ctxAudio);
      });
  }
}

function playCountdownBeep(isGo = false) {
  runWithUnlockedAudio((ctxAudio) => {
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isGo ? 660 : 440, now);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  });
}

function playJumpSound() {
  runWithUnlockedAudio((ctxAudio) => {
    const now = ctxAudio.currentTime;

    const osc = ctxAudio.createOscillator();
    const subOsc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.16);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(180, now);
    subOsc.frequency.exponentialRampToValueAtTime(460, now + 0.16);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.55, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(ctxAudio.destination);
