/**
 * CUTE INTERACTIVE BIRTHDAY INVITATION SCRIPT
 * Fully-featured, responsive, accessible Vanilla JS
 */

/* ==========================================================================
   1. INVITATION CONFIGURATION
   Customize all event details here in seconds!
   ========================================================================== */
const CONFIG = {
  // Birthday person details
  personName: "Sophia",
  signatureName: "Sophia 💕",
  
  // Date & Time configuration
  // Format for countdown target: YYYY-MM-DDTHH:mm:ss
  // Default: Set to 14 days in the future for an active live countdown demo!
  targetDate: (() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    d.setHours(18, 0, 0, 0);
    return d.toISOString();
  })(),

  // Display strings for cards
  eventDateDisplay: "Saturday, Dec 12, 2026",
  eventTimeDisplay: "5:30 PM Onwards",
  venueName: "The Secret Blossom Garden Cafe",
  venueAddress: "124 Cherry Blossom Lane, Downtown",

  // Personal message from birthday star
  personalMessage: "I'm turning another year bolder, brighter, and happier! The greatest gift I could ask for is having all my favorite people in one room sharing laughs, sweet treats, and creating warm memories together. Can't wait to see your radiant smile! 💖",

  // Host Admin PIN (Default: 1234)
  adminPIN: "1234",

  // Calendar Event parameters (for Google Calendar link)
  calendarTitle: "Sophia's Birthday Celebration! 🎂✨",
  calendarDescription: "Celebrating Sophia's birthday with cake, delicious food, music, and love at The Secret Blossom Garden Cafe!",
  calendarLocation: "The Secret Blossom Garden Cafe, 124 Cherry Blossom Lane, Downtown"
};

/* ==========================================================================
   2. DOM ELEMENT REFERENCES
   ========================================================================== */
const DOM = {
  // Canvas
  confettiCanvas: document.getElementById('confetti-canvas'),
  ambientBg: document.getElementById('ambient-bg'),

  // Screens
  giftScreen: document.getElementById('gift-screen'),
  mainContent: document.getElementById('main-content'),

  // Gift Elements
  giftBoxWrapper: document.getElementById('gift-box-wrapper'),
  giftBox: document.getElementById('gift-box'),
  openGiftBtn: document.getElementById('open-gift-btn'),

  // Displays
  displayPersonName: document.getElementById('display-person-name'),
  displayEventDate: document.getElementById('display-event-date'),
  displayEventTime: document.getElementById('display-event-time'),
  displayVenueName: document.getElementById('display-venue-name'),
  displayVenueAddress: document.getElementById('display-venue-address'),
  displayPersonalMessage: document.getElementById('display-personal-message'),
  displaySignatureName: document.getElementById('display-signature-name'),
  calendarBtn: document.getElementById('calendar-btn'),

  // Cake & Candles
  cakeContainer: document.getElementById('cake-container'),
  candlesRow: document.getElementById('candles-row'),
  wishToast: document.getElementById('wish-toast'),

  // Countdown Elements
  cdDays: document.getElementById('cd-days'),
  cdHours: document.getElementById('cd-hours'),
  cdMinutes: document.getElementById('cd-minutes'),
  cdSeconds: document.getElementById('cd-seconds'),
  celebrationBanner: document.getElementById('celebration-banner'),
  countdownWrapper: document.getElementById('countdown-wrapper'),

  // RSVP Elements
  rsvpButtons: document.getElementById('rsvp-buttons'),
  rsvpYesBtn: document.getElementById('rsvp-yes-btn'),
  rsvpNoBtn: document.getElementById('rsvp-no-btn'),
  rsvpFeedbackCard: document.getElementById('rsvp-feedback-card'),
  rsvpFeedbackContent: document.getElementById('rsvp-feedback-content'),
  btnChangeRsvp: document.getElementById('btn-change-rsvp'),

  // Feedback Form Elements
  feedbackForm: document.getElementById('feedback-form'),
  fbName: document.getElementById('fb-name'),
  fbMessage: document.getElementById('fb-message'),
  fbWishes: document.getElementById('fb-wishes'),
  starRatingWidget: document.getElementById('star-rating-widget'),
  ratingDescriptor: document.getElementById('rating-descriptor'),
  submitFeedbackBtn: document.getElementById('submit-feedback-btn'),
  feedbackSuccessCard: document.getElementById('feedback-success-card'),
  btnSubmitAnother: document.getElementById('btn-submit-another'),
  nameError: document.getElementById('name-error'),
  ratingError: document.getElementById('rating-error'),
  feedbackError: document.getElementById('feedback-error'),

  // Music Controller
  musicBtn: document.getElementById('music-btn'),
  musicIcon: document.getElementById('music-icon'),
  musicLabel: document.getElementById('music-label'),

  // Admin Modal Elements
  openAdminBtn: document.getElementById('open-admin-btn'),
  closeAdminBtn: document.getElementById('close-admin-btn'),
  adminModalBackdrop: document.getElementById('admin-modal-backdrop'),
  adminPassBox: document.getElementById('admin-pass-box'),
  adminMainPanel: document.getElementById('admin-main-panel'),
  adminPinInput: document.getElementById('admin-pin-input'),
  adminPinSubmit: document.getElementById('admin-pin-submit'),
  pinError: document.getElementById('pin-error'),
  statTotalNotes: document.getElementById('stat-total-notes'),
  statAvgRating: document.getElementById('stat-avg-rating'),
  statRsvpStatus: document.getElementById('stat-rsvp-status'),
  adminEntriesContainer: document.getElementById('admin-entries-container'),
  adminEntryCount: document.getElementById('admin-entry-count'),
  btnExportCsv: document.getElementById('btn-export-csv'),
  btnExportJson: document.getElementById('btn-export-json'),
  btnClearAll: document.getElementById('btn-clear-all')
};

/* ==========================================================================
   3. WEB AUDIO API SYNTHESIZER (MUSIC BOX & SOUND EFFECTS)
   Zero external audio files required! 100% reliable, offline, and adorable.
   ========================================================================== */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlayingMusic = false;
    this.musicTimeout = null;
    this.melodyIndex = 0;
    this.gainNode = null;

    // Sweet Music Box / Celesta Notes for "Happy Birthday" melody (frequencies in Hz)
    // C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88, C5=523.25
    this.melody = [
      { f: 261.63, d: 350 }, { f: 261.63, d: 150 }, { f: 293.66, d: 500 }, { f: 261.63, d: 500 }, { f: 349.23, d: 500 }, { f: 329.63, d: 900 },
      { f: 261.63, d: 350 }, { f: 261.63, d: 150 }, { f: 293.66, d: 500 }, { f: 261.63, d: 500 }, { f: 392.00, d: 500 }, { f: 349.23, d: 900 },
      { f: 261.63, d: 350 }, { f: 261.63, d: 150 }, { f: 523.25, d: 500 }, { f: 440.00, d: 500 }, { f: 349.23, d: 500 }, { f: 329.63, d: 500 }, { f: 293.66, d: 700 },
      { f: 466.16, d: 350 }, { f: 466.16, d: 150 }, { f: 440.00, d: 500 }, { f: 349.23, d: 500 }, { f: 392.00, d: 500 }, { f: 349.23, d: 1100 }
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.18, this.ctx.currentTime);
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a soft bell/chime note (like a toy celesta / music box)
  playChimeTone(freq, durationMs = 400, volume = 0.2) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      
      // Warm sine wave with subtle triangle overtone for chime richness
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + (durationMs / 1000));

      osc.connect(noteGain);
      noteGain.connect(this.gainNode || this.ctx.destination);

      osc.start(now);
      osc.stop(now + (durationMs / 1000) + 0.05);
    } catch (e) {
      // Audio fallback silent fail
    }
  }

  // Sound Effect: Magical Harp Arpeggio for Gift Opening
  playHarpArpeggio() {
    this.init();
    const chords = [329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    chords.forEach((freq, idx) => {
      setTimeout(() => {
        this.playChimeTone(freq, 600, 0.25);
      }, idx * 80);
    });
  }

  // Sound Effect: Candle blow puff & chime
  playCandleBlow() {
    this.init();
    this.playChimeTone(880, 500, 0.15);
    setTimeout(() => this.playChimeTone(1174.66, 600, 0.18), 120);
  }

  // Sound Effect: Ascending star rating chime
  playStarChime(starNumber) {
    this.init();
    const freqs = [392.00, 440.00, 523.25, 659.25, 783.99];
    const targetFreq = freqs[starNumber - 1] || 523.25;
    this.playChimeTone(targetFreq, 450, 0.2);
  }

  // Sound Effect: RSVP celebration fanfare
  playCelebrationFanfare() {
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playChimeTone(freq, 400, 0.22), i * 90);
    });
  }

  // Sound Effect: Gentle button click pop
  playPop() {
    this.init();
    this.playChimeTone(440, 150, 0.1);
  }

  // Background Music Box Loop
  startMusic() {
    this.init();
    if (this.isPlayingMusic) return;
    this.isPlayingMusic = true;
    this.updateMusicUI(true);
    this.playNextMelodyNote();
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimeout) {
      clearTimeout(this.musicTimeout);
      this.musicTimeout = null;
    }
    this.updateMusicUI(false);
  }

  toggleMusic() {
    if (this.isPlayingMusic) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
  }

  playNextMelodyNote() {
    if (!this.isPlayingMusic) return;

    const note = this.melody[this.melodyIndex];
    this.playChimeTone(note.f, note.d * 1.2, 0.16);

    this.melodyIndex = (this.melodyIndex + 1) % this.melody.length;

    // Small breathe gap at end of melody
    const delay = (this.melodyIndex === 0) ? note.d + 1200 : note.d + 100;
    this.musicTimeout = setTimeout(() => {
      this.playNextMelodyNote();
    }, delay);
  }

  updateMusicUI(isPlaying) {
    if (!DOM.musicBtn) return;
    if (isPlaying) {
      DOM.musicBtn.classList.add('playing');
      DOM.musicIcon.textContent = '🎶';
      DOM.musicLabel.textContent = 'Music: On';
    } else {
      DOM.musicBtn.classList.remove('playing');
      DOM.musicIcon.textContent = '🎵';
      DOM.musicLabel.textContent = 'Music: Paused';
    }
  }
}

const audio = new AudioEngine();

/* ==========================================================================
   4. CANVASES & AMBIENT FLOATING HEARTS
   Lightweight 60fps confetti cannon & drifting sparkles
   ========================================================================== */
class ConfettiEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.animationFrame = null;
    this.colors = ['#FF4D6D', '#FF758F', '#FFB3C1', '#C084FC', '#9333EA', '#FBBF24', '#38BDF8', '#34D399'];
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  burst(x = this.width / 2, y = this.height / 2, count = 100) {
    const shapes = ['circle', 'ribbon', 'heart', 'star'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 4;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 4 + 2),
        size: Math.random() * 8 + 6,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        alpha: 1,
        gravity: 0.22,
        drag: 0.96
      });
    }

    if (!this.animationFrame) {
      this.animate();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rotation += p.rotationSpeed;
      p.alpha -= 0.007;

      if (p.alpha <= 0 || p.y > this.height + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.alpha);
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (p.shape === 'ribbon') {
        this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else if (p.shape === 'heart') {
        this.drawHeart(0, 0, p.size);
      } else if (p.shape === 'star') {
        this.drawStar(0, 0, 5, p.size, p.size / 2);
      }

      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animationFrame = requestAnimationFrame(() => this.animate());
    } else {
      this.animationFrame = null;
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  drawHeart(x, y, size) {
    const s = size / 2.2;
    this.ctx.beginPath();
    this.ctx.moveTo(x, y + s / 4);
    this.ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s / 2);
    this.ctx.bezierCurveTo(x - s, y + s, x, y + s * 1.4, x, y + s * 1.8);
    this.ctx.bezierCurveTo(x, y + s * 1.4, x + s, y + s, x + s, y + s / 2);
    this.ctx.bezierCurveTo(x + s, y, x, y, x, y + s / 4);
    this.ctx.fill();
  }

  drawStar(cx, cy, spikes, outerRadius, innerRadius) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    this.ctx.beginPath();
    this.ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      this.ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      this.ctx.lineTo(x, y);
      rot += step;
    }
    this.ctx.lineTo(cx, cy - outerRadius);
    this.ctx.closePath();
    this.ctx.fill();
  }
}

const confetti = new ConfettiEngine(DOM.confettiCanvas);

// Generate Ambient Floating Elements
function initAmbientBackground() {
  const icons = ['🌸', '💖', '✨', '🎈', '🧁', '⭐', '💌', '🍬'];
  const count = 18;
  DOM.ambientBg.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'ambient-item';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${Math.random() * 95}vw`;
    el.style.animationDuration = `${8 + Math.random() * 10}s`;
    el.style.animationDelay = `${Math.random() * 8}s`;
    el.style.fontSize = `${1.2 + Math.random() * 1.6}rem`;
    DOM.ambientBg.appendChild(el);
  }
}

/* ==========================================================================
   5. WELCOME SCREEN – GIFT OPENING LOGIC
   ========================================================================== */
function setupGiftOpening() {
  let isOpened = false;

  const triggerOpen = () => {
    if (isOpened) return;
    isOpened = true;

    // 1. Play Harp Chime
    audio.playHarpArpeggio();

    // 2. Animate Gift Box
    DOM.giftBox.classList.add('opened');

    // 3. Burst Confetti
    const rect = DOM.giftBox.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    confetti.burst(centerX, centerY, 130);
    setTimeout(() => confetti.burst(centerX - 100, centerY - 60, 60), 250);
    setTimeout(() => confetti.burst(centerX + 100, centerY - 60, 60), 400);

    // 4. Start background sweet music box
    setTimeout(() => {
      audio.startMusic();
    }, 700);

    // 5. Smooth Transition to Main Content
    setTimeout(() => {
      DOM.giftScreen.classList.add('fading-out');

      setTimeout(() => {
        DOM.giftScreen.classList.add('hidden');
        DOM.mainContent.classList.remove('hidden');
        // Trigger CSS transition
        requestAnimationFrame(() => {
          DOM.mainContent.classList.add('visible');
          DOM.mainContent.scrollIntoView({ behavior: 'smooth' });
        });
      }, 700);
    }, 900);
  };

  DOM.openGiftBtn.addEventListener('click', triggerOpen);
  DOM.giftBoxWrapper.addEventListener('click', triggerOpen);
  DOM.giftBoxWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  });
}

/* ==========================================================================
   6. INTERACTIVE BIRTHDAY CAKE & MAKE A WISH
   ========================================================================== */
function setupInteractiveCake() {
  let isBlownOut = false;

  DOM.cakeContainer.addEventListener('click', () => {
    const candles = DOM.candlesRow.querySelectorAll('.candle');

    if (!isBlownOut) {
      // Blow out candles
      audio.playCandleBlow();
      candles.forEach(candle => candle.classList.add('blown'));
      isBlownOut = true;

      // Sparkles & Wish Toast
      const rect = DOM.cakeContainer.getBoundingClientRect();
      confetti.burst(rect.left + rect.width / 2, rect.top + 60, 45);

      DOM.wishToast.classList.remove('hidden');
      DOM.wishToast.textContent = '🌟 Wish Made! May all your sweetest dreams come true! 💖';
    } else {
      // Relight candles
      audio.playPop();
      candles.forEach(candle => candle.classList.remove('blown'));
      isBlownOut = false;
      DOM.wishToast.textContent = '✨ Candles relit! You can make another wish! ✨';
    }
  });
}

/* ==========================================================================
   7. LIVE COUNTDOWN TIMER
   ========================================================================== */
function startCountdown() {
  const targetTime = new Date(CONFIG.targetDate).getTime();

  function update() {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance <= 0) {
      // Target reached!
      DOM.cdDays.textContent = '00';
      DOM.cdHours.textContent = '00';
      DOM.cdMinutes.textContent = '00';
      DOM.cdSeconds.textContent = '00';

      DOM.countdownWrapper.classList.add('hidden');
      DOM.celebrationBanner.classList.remove('hidden');
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    DOM.cdDays.textContent = String(days).padStart(2, '0');
    DOM.cdHours.textContent = String(hours).padStart(2, '0');
    DOM.cdMinutes.textContent = String(minutes).padStart(2, '0');
    DOM.cdSeconds.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   8. RSVP LOGIC WITH LOCALSTORAGE
   ========================================================================== */
const RSVP_STORAGE_KEY = 'birthday_invite_rsvp_choice';

function setupRSVP() {
  function renderRSVPState(choice) {
    if (!choice) {
      DOM.rsvpButtons.classList.remove('hidden');
      DOM.rsvpFeedbackCard.classList.add('hidden');
      return;
    }

    DOM.rsvpButtons.classList.add('hidden');
    DOM.rsvpFeedbackCard.classList.remove('hidden');

    if (choice === 'yes') {
      DOM.rsvpFeedbackContent.innerHTML = `
        <span class="rsvp-status-badge rsvp-status-yes">Status: Attending 🎉</span>
        <p>Yay! We're so excited to celebrate with you! 🥳💖</p>
      `;
    } else {
      DOM.rsvpFeedbackContent.innerHTML = `
        <span class="rsvp-status-badge rsvp-status-no">Status: Not Attending 🥺</span>
        <p>We'll miss you! Sending lots of love ❤️ You will be with us in spirit!</p>
      `;
    }
  }

  // Initial load
  const savedChoice = localStorage.getItem(RSVP_STORAGE_KEY);
  if (savedChoice) {
    renderRSVPState(savedChoice);
  }

  // Yes Button Click
  DOM.rsvpYesBtn.addEventListener('click', () => {
    audio.playCelebrationFanfare();
    confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 110);
    localStorage.setItem(RSVP_STORAGE_KEY, 'yes');
    renderRSVPState('yes');
  });

  // No Button Click
  DOM.rsvpNoBtn.addEventListener('click', () => {
    audio.playPop();
    localStorage.setItem(RSVP_STORAGE_KEY, 'no');
    renderRSVPState('no');
  });

  // Change Response Button
  DOM.btnChangeRsvp.addEventListener('click', () => {
    audio.playPop();
    localStorage.removeItem(RSVP_STORAGE_KEY);
    renderRSVPState(null);
  });
}

/* ==========================================================================
   9. INTERACTIVE STAR RATING & FEEDBACK FORM
   ========================================================================== */
const FEEDBACK_STORAGE_KEY = 'birthday_invitation_feedback';

function setupFeedbackForm() {
  let selectedRating = 0;
  const starButtons = DOM.starRatingWidget.querySelectorAll('.star-btn');
  const starLabels = [
    '⭐ Cute!',
    '⭐⭐ Lovely!',
    '⭐⭐⭐ Adorable!',
    '⭐⭐⭐⭐ Magical!',
    '⭐⭐⭐⭐⭐ Pure Perfection! ✨'
  ];

  // Star widget hover & click events
  starButtons.forEach(btn => {
    const val = parseInt(btn.dataset.value, 10);

    // Hover effect
    btn.addEventListener('mouseenter', () => {
      highlightStars(val);
      DOM.ratingDescriptor.textContent = starLabels[val - 1];
    });

    btn.addEventListener('mouseleave', () => {
      highlightStars(selectedRating);
      DOM.ratingDescriptor.textContent = selectedRating > 0 ? starLabels[selectedRating - 1] : 'Tap a star to rate! ⭐';
    });

    // Click effect
    btn.addEventListener('click', () => {
      selectedRating = val;
      highlightStars(selectedRating);
      DOM.ratingDescriptor.textContent = starLabels[val - 1];
      DOM.ratingError.classList.remove('show');
      audio.playStarChime(val);
    });
  });

  function highlightStars(val) {
    starButtons.forEach(btn => {
      const bVal = parseInt(btn.dataset.value, 10);
      if (bVal <= val) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Clear Form Validation on Input
  DOM.fbName.addEventListener('input', () => DOM.nameError.classList.remove('show'));
  DOM.fbMessage.addEventListener('input', () => DOM.feedbackError.classList.remove('show'));

  // Form Submit
  DOM.feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = DOM.fbName.value.trim();
    const feedback = DOM.fbMessage.value.trim();
    const wishes = DOM.fbWishes.value.trim();

    let hasError = false;

    // Validation
    if (!name) {
      DOM.nameError.classList.add('show');
      hasError = true;
    }
    if (selectedRating === 0) {
      DOM.ratingError.classList.add('show');
      hasError = true;
    }
    if (!feedback) {
      DOM.feedbackError.classList.add('show');
      hasError = true;
    }

    if (hasError) {
      audio.playPop();
      return;
    }

    // Prepare Feedback Object
    const entry = {
      id: 'fb_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: name,
      rating: selectedRating,
      feedback: feedback,
      wishes: wishes || 'None',
      timestamp: new Date().toISOString(),
      displayDate: new Date().toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    };

    // Save to localStorage
    const existingList = getStoredFeedback();
    existingList.unshift(entry);
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(existingList));

    // Audio & Confetti burst
    audio.playCelebrationFanfare();
    confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 120);

    // Show Cute Success Card
    DOM.feedbackForm.classList.add('hidden');
    DOM.feedbackSuccessCard.classList.remove('hidden');
  });

  // Submit Another Note Button
  DOM.btnSubmitAnother.addEventListener('click', () => {
    audio.playPop();
    DOM.fbName.value = '';
    DOM.fbMessage.value = '';
    DOM.fbWishes.value = '';
    selectedRating = 0;
    highlightStars(0);
    DOM.ratingDescriptor.textContent = 'Tap a star to rate! ⭐';

    DOM.feedbackSuccessCard.classList.add('hidden');
    DOM.feedbackForm.classList.remove('hidden');
  });
}

function getStoredFeedback() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/* ==========================================================================
   10. ADMIN MODAL & LOCALSTORAGE DASHBOARD
   ========================================================================== */
function setupAdminView() {
  let isUnlocked = false;

  const openAdmin = () => {
    audio.playPop();
    DOM.adminModalBackdrop.classList.remove('hidden');
    if (isUnlocked) {
      renderAdminDashboard();
    } else {
      DOM.adminPassBox.classList.remove('hidden');
      DOM.adminMainPanel.classList.add('hidden');
      DOM.adminPinInput.value = '';
      DOM.pinError.classList.remove('show');
      setTimeout(() => DOM.adminPinInput.focus(), 100);
    }
  };

  const closeAdmin = () => {
    audio.playPop();
    DOM.adminModalBackdrop.classList.add('hidden');
  };

  DOM.openAdminBtn.addEventListener('click', openAdmin);
  DOM.closeAdminBtn.addEventListener('click', closeAdmin);

  // Close on backdrop click or ESC
  DOM.adminModalBackdrop.addEventListener('click', (e) => {
    if (e.target === DOM.adminModalBackdrop) closeAdmin();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !DOM.adminModalBackdrop.classList.contains('hidden')) {
      closeAdmin();
    }
  });

  // Check URL hash for direct admin link (#admin)
  if (window.location.hash.toLowerCase() === '#admin') {
    openAdmin();
  }

  // Admin PIN verification
  const verifyPin = () => {
    const pin = DOM.adminPinInput.value.trim();
    if (pin === CONFIG.adminPIN) {
      audio.playCelebrationFanfare();
      isUnlocked = true;
      DOM.pinError.classList.remove('show');
      DOM.adminPassBox.classList.add('hidden');
      DOM.adminMainPanel.classList.remove('hidden');
      renderAdminDashboard();
    } else {
      audio.playPop();
      DOM.pinError.classList.add('show');
      DOM.adminPinInput.value = '';
      DOM.adminPinInput.focus();
    }
  };

  DOM.adminPinSubmit.addEventListener('click', verifyPin);
  DOM.adminPinInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verifyPin();
  });

  // Render entries and stats
  function renderAdminDashboard() {
    const entries = getStoredFeedback();
    const rsvpStatus = localStorage.getItem(RSVP_STORAGE_KEY) || 'None';

    // Stats
    DOM.statTotalNotes.textContent = entries.length;
    DOM.adminEntryCount.textContent = entries.length;

    if (entries.length > 0) {
      const avg = entries.reduce((acc, curr) => acc + curr.rating, 0) / entries.length;
      DOM.statAvgRating.textContent = avg.toFixed(1);
    } else {
      DOM.statAvgRating.textContent = '0.0';
    }

    DOM.statRsvpStatus.textContent = rsvpStatus === 'yes' ? 'Attending ❤️' : rsvpStatus === 'no' ? 'Declined 🥺' : 'No RSVP';

    // Render entries
    if (entries.length === 0) {
      DOM.adminEntriesContainer.innerHTML = `
        <div class="admin-empty-state">
          <span class="empty-icon">💌</span>
          <p>No feedback entries yet! They will appear here once visitors submit them.</p>
        </div>
      `;
      return;
    }

    DOM.adminEntriesContainer.innerHTML = entries.map(entry => `
      <div class="entry-card" data-id="${entry.id}">
        <div class="entry-top">
          <div>
            <span class="entry-name">${escapeHTML(entry.name)}</span>
            <span class="entry-stars">${'⭐'.repeat(entry.rating)}</span>
          </div>
          <span class="entry-time">${entry.displayDate || entry.timestamp}</span>
        </div>
        <div class="entry-body">
          ${escapeHTML(entry.feedback)}
        </div>
        ${entry.wishes && entry.wishes !== 'None' ? `
          <div class="entry-wishes">
            <strong>Birthday Wish:</strong> “${escapeHTML(entry.wishes)}”
          </div>
        ` : ''}
        <div class="entry-actions">
          <button class="btn-delete-entry" data-id="${entry.id}">🗑️ Delete</button>
        </div>
      </div>
    `).join('');

    // Attach delete handlers
    DOM.adminEntriesContainer.querySelectorAll('.btn-delete-entry').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (confirm('Are you sure you want to delete this note?')) {
          deleteFeedbackEntry(id);
        }
      });
    });
  }

  function deleteFeedbackEntry(id) {
    let entries = getStoredFeedback();
    entries = entries.filter(e => e.id !== id);
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(entries));
    audio.playPop();
    renderAdminDashboard();
  }

  // Clear All
  DOM.btnClearAll.addEventListener('click', () => {
    const entries = getStoredFeedback();
    if (entries.length === 0) {
      alert('No entries to clear!');
      return;
    }
    if (confirm('Clear all feedback responses from this browser? This cannot be undone.')) {
      localStorage.removeItem(FEEDBACK_STORAGE_KEY);
      audio.playPop();
      renderAdminDashboard();
    }
  });

  // Export CSV
  DOM.btnExportCsv.addEventListener('click', () => {
    const entries = getStoredFeedback();
    if (entries.length === 0) {
      alert('No feedback entries to export yet!');
      return;
    }
    audio.playPop();
    const headers = ['Name', 'Rating', 'Feedback', 'Birthday Wishes', 'Timestamp'];
    const rows = entries.map(e => [
      `"${(e.name || '').replace(/"/g, '""')}"`,
      e.rating,
      `"${(e.feedback || '').replace(/"/g, '""')}"`,
      `"${(e.wishes || '').replace(/"/g, '""')}"`,
      `"${e.displayDate || e.timestamp}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    downloadFile(csvContent, `Sophia_Birthday_Feedback_${Date.now()}.csv`);
  });

  // Export JSON
  DOM.btnExportJson.addEventListener('click', () => {
    const entries = getStoredFeedback();
    if (entries.length === 0) {
      alert('No feedback entries to export yet!');
      return;
    }
    audio.playPop();
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(entries, null, 2));
    downloadFile(jsonStr, `Sophia_Birthday_Feedback_${Date.now()}.json`);
  });

  function downloadFile(content, fileName) {
    const link = document.createElement('a');
    link.setAttribute('href', content);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ==========================================================================
   11. ADD TO GOOGLE CALENDAR
   ========================================================================== */
function setupCalendarIntegration() {
  DOM.calendarBtn.addEventListener('click', () => {
    audio.playPop();

    const start = new Date(CONFIG.targetDate);
    const end = new Date(start.getTime() + (4 * 60 * 60 * 1000)); // 4 hours event

    const formatGCal = (date) => date.toISOString().replace(/-|:|\.\d\d\d/g, '');

    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.set('action', 'TEMPLATE');
    url.searchParams.set('text', CONFIG.calendarTitle);
    url.searchParams.set('dates', `${formatGCal(start)}/${formatGCal(end)}`);
    url.searchParams.set('details', CONFIG.calendarDescription);
    url.searchParams.set('location', CONFIG.calendarLocation);

    window.open(url.toString(), '_blank');
  });
}

/* ==========================================================================
   12. INITIALIZATION
   ========================================================================== */
function init() {
  // Inject Config details into DOM
  DOM.displayPersonName.textContent = CONFIG.personName;
  DOM.displayEventDate.textContent = CONFIG.eventDateDisplay;
  DOM.displayEventTime.textContent = CONFIG.eventTimeDisplay;
  DOM.displayVenueName.textContent = CONFIG.venueName;
  DOM.displayVenueAddress.textContent = CONFIG.venueAddress;
  DOM.displayPersonalMessage.textContent = CONFIG.personalMessage;
  DOM.displaySignatureName.textContent = CONFIG.signatureName;

  // Music Pill Toggle Listener
  DOM.musicBtn.addEventListener('click', () => {
    audio.toggleMusic();
  });

  // Setup modules
  initAmbientBackground();
  setupGiftOpening();
  setupInteractiveCake();
  startCountdown();
  setupRSVP();
  setupFeedbackForm();
  setupAdminView();
  setupCalendarIntegration();
}

// Start application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
