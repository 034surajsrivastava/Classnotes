/* ==========================================================
   Sorry Rashmuuu 💗 — Interactivity
   Vanilla JavaScript only. No frameworks, no external assets.
   ========================================================== */

(() => {
  'use strict';

  /* ---------- Helpers ---------- */
  const $ = (selector) => document.querySelector(selector);
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const fxLayer = $('#fx');
  const teddy = $('#teddy');

  /* ==========================================================
     1. FLOATING BACKGROUND HEARTS
     ========================================================== */
  const heartsBg = $('#hearts-bg');
  const HEART_SYMBOLS = ['💗', '💖', '💕', '🩷', '❤️', '💘'];

  function spawnBackgroundHearts(count = 24) {
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'bg-heart';
      heart.textContent = pick(HEART_SYMBOLS);
      heart.style.left = `${rand(0, 100)}%`;
      heart.style.fontSize = `${rand(12, 34)}px`;
      heart.style.animationDuration = `${rand(9, 18)}s`;
      // Negative delay so hearts are already spread across the screen on load
      heart.style.animationDelay = `${rand(-18, 0)}s`;
      heartsBg.appendChild(heart);
    }
  }

  /* ==========================================================
     2. EMOJI BURST HELPER (used by hug, kiss, celebration)
     Spawns emojis at (x, y) that fly outwards and fade away.
     ========================================================== */
  function burst(x, y, emojis, count = 14, options = {}) {
    const { rise = 0, minDist = 60, maxDist = 160, duration = [900, 1600] } = options;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'burst';
      el.textContent = pick(emojis);
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      fxLayer.appendChild(el);

      const angle = rand(0, Math.PI * 2);
      const dist = rand(minDist, maxDist);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - rise;

      const anim = el.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0.3)', opacity: 1 },
          {
            transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`,
            opacity: 0
          }
        ],
        {
          duration: rand(duration[0], duration[1]),
          easing: 'cubic-bezier(.2,.7,.3,1)',
          fill: 'forwards'
        }
      );
      anim.onfinish = () => el.remove();
    }
  }

  // Centre of any element, in viewport coordinates
  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  /* ==========================================================
     3. TYPING ANIMATION FOR THE LETTER
     Starts once the letter scrolls into view.
     Uses Array.from so emoji are never cut in half mid-typing.
     ========================================================== */
  const LETTER_TEXT = `My Dear Rashmuuu ❤️,

I know sometimes I make mistakes, and I am really sorry if I hurt you.

You are my special person, my happiness and my favourite part of every day.

I don't want my silly mistakes to become a reason for your sadness.

Please forgive me, mera baccha. I promise to try to understand you better and make you smile.

I love you so much! 💖

Forever yours ❤️`;

  const letterEl = $('#letter-text');

  function typeText(el, text, speed = 35) {
    const chars = Array.from(text);
    let i = 0;
    el.classList.add('caret');

    const tick = () => {
      el.textContent = chars.slice(0, i).join('');
      i++;
      if (i <= chars.length) {
        setTimeout(tick, speed);
      } else {
        el.classList.remove('caret');
      }
    };
    tick();
  }

  const letterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        typeText(letterEl, LETTER_TEXT);
        observer.disconnect(); // type only once
      }
    });
  }, { threshold: 0.4 });

  letterObserver.observe(letterEl);

  /* ==========================================================
     4. HUG BUTTON — teddy squish + hug emojis
     ========================================================== */
  const hugBtn = $('#hug-btn');
  const hugMsg = $('#hug-msg');

  hugBtn.addEventListener('click', () => {
    // Restart the teddy squish animation
    teddy.classList.remove('hug');
    void teddy.offsetWidth; // force reflow so the animation replays
    teddy.classList.add('hug');

    const { x, y } = centerOf(hugBtn);
    burst(x, y, ['🤗', '🫂', '💗', '💕', '🧸'], 16, { rise: 40, minDist: 80, maxDist: 180 });

    hugMsg.textContent = 'Sending you the biggest, warmest hug, Rashmuuu! 🫂💗';
  });

  /* ==========================================================
     5. KISS BUTTON — floating kiss emojis rising upward
     ========================================================== */
    /* ==========================================================
     5. PYAAR BUTTON: kiss emojis (existing) + floating hearts (new)
     ========================================================== */

  // NEW: hearts that drift upward and sway from side to side
  function floatingHearts(x, y, count = 20) {
    const hearts = ['💗', '💖', '💕', '🩷', '❤️'];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'burst';
      el.textContent = pick(hearts);
      el.style.left = `${x + rand(-60, 60)}px`;
      el.style.top = `${y + rand(-10, 10)}px`;
      fxLayer.appendChild(el);

      const sway = rand(-40, 40);
      const riseDist = rand(220, 340);

      const anim = el.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 0 },
          { transform: `translate(calc(-50% + ${sway / 2}px), calc(-50% - 60px)) scale(1)`, opacity: 1, offset: 0.3 },
          { transform: `translate(calc(-50% + ${sway}px), calc(-50% - ${riseDist}px)) scale(1.1)`, opacity: 0 }
        ],
        {
          duration: rand(1800, 2800),
          delay: rand(0, 300),
          easing: 'ease-out',
          fill: 'both'
        }
      );
      anim.onfinish = () => el.remove();
    }
  }

  const kissBtn = $('#kiss-btn');

  kissBtn.addEventListener('click', () => {
    const { x, y } = centerOf(kissBtn);

    // Existing kiss emoji burst (unchanged)
    burst(x, y, ['💋', '😘', '💕', '💖'], 18, {
      rise: 140,
      minDist: 30,
      maxDist: 110,
      duration: [1400, 2200]
    });

    // New floating hearts animation
    floatingHearts(x, y, 22);

    hugMsg.textContent = 'Here is some pyaar for you, Rashmuuu! 💗';
  });

  /* ==========================================================
     6. FORGIVE ME? — reveal choices
     ========================================================== */
  const forgiveBtn = $('#forgive-btn');
  const choices = $('#choices');

  forgiveBtn.addEventListener('click', () => {
    choices.classList.remove('hidden');
    forgiveBtn.textContent = 'Pretty please? 🥺👉👈';
    choices.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ==========================================================
     7. STILL ANGRY? — funny apology messages that cycle
     ========================================================== */
  const angryBtn = $('#angry-btn');
  const angryMsg = $('#angry-msg');

  const APOLOGIES = [
    'Okay okay, I will buy you chocolate 🍫 and you can choose the movie 🎬',
    'Please? I will be extra cute all day 🥺💗',
    'I promise to do the dishes for one whole week 🧽🥹',
    'Ek chance aur do na? I will stop being a silly baccha 🙈💖',
    'If you forgive me, I will send you cat videos every day 🐱💕',
    'Still angry? Okay... I will wait here, forever if I must 🥺💗',
    'Last try: I am really, truly, deeply sorry, mera baccha 😭❤️'
  ];

  let apologyIndex = 0;

  angryBtn.addEventListener('click', () => {
    angryMsg.textContent = APOLOGIES[apologyIndex];
    apologyIndex = (apologyIndex + 1) % APOLOGIES.length;

    // Tiny pop to show the message changed
    angryMsg.animate(
      [{ transform: 'scale(0.9)', opacity: 0.4 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 300, easing: 'ease-out' }
    );
  });

  /* ==========================================================
     8. YES, I FORGIVE YOU — full-screen celebration
     ========================================================== */
  const yesBtn = $('#yes-btn');
  const celebration = $('#celebration');
  const confettiLayer = $('#confetti');
  const closeBtn = $('#close-btn');

  const CONFETTI_COLORS = ['#ff4d6d', '#ff7eb3', '#ffd6e7', '#ffffff', '#ffb3cf', '#c9184a'];

  function launchConfetti(count = 120) {
    confettiLayer.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.background = pick(CONFETTI_COLORS);
      piece.style.left = `${rand(0, 100)}%`;
      confettiLayer.appendChild(piece);

      const drift = rand(-120, 120);
      const spin = rand(360, 900);

      piece.animate(
        [
          { transform: 'translate3d(0, -10vh, 0) rotate(0deg)' },
          { transform: `translate3d(${drift}px, 110vh, 0) rotate(${spin}deg)` }
        ],
        {
          duration: rand(2600, 4600),
          delay: rand(0, 900),
          easing: 'cubic-bezier(.3,.1,.6,1)',
          fill: 'forwards'
        }
      );
    }
  }

  function showCelebration() {
    celebration.classList.add('active');
    launchConfetti(120);

    // Burst hearts from the centre of the screen
    burst(window.innerWidth / 2, window.innerHeight / 2,
      ['💖', '💗', '🥹', '❤️', '💕', '✨'], 40,
      { minDist: 120, maxDist: Math.max(260, window.innerWidth * 0.5), duration: [1200, 2200] });
  }

  yesBtn.addEventListener('click', showCelebration);

  closeBtn.addEventListener('click', () => {
    celebration.classList.remove('active');
    confettiLayer.innerHTML = '';
  });

  // Click outside the box to close
  celebration.addEventListener('click', (e) => {
    if (e.target === celebration) closeBtn.click();
  });

  // Escape key closes the celebration
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && celebration.classList.contains('active')) closeBtn.click();
  });

  /* ==========================================================
     9. REASON CARDS — staggered reveal on scroll
     ========================================================== */
  const reasonCards = document.querySelectorAll('.reason-card');

  const reasonObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = [...reasonCards].indexOf(entry.target);
        entry.target.style.transitionDelay = `${index * 120}ms`;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  reasonCards.forEach((card) => reasonObserver.observe(card));

  /* ==========================================================
     10. MUSIC — optional, generated softly with Web Audio.
     No audio file needed, no autoplay. Starts only on click.
     ========================================================== */
  const musicBtn = $('#music-btn');
  const NOTES = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 783.99, 880.0];

  let audioCtx = null;
  let musicTimer = null;
  let noteStep = 0;
  let isPlaying = false;

  function playNote(freq) {
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 1.25);
  }

  function toggleMusic() {
    try {
      if (!isPlaying) {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        audioCtx.resume();

        playNote(NOTES[noteStep % NOTES.length]);
        noteStep++;

        musicTimer = setInterval(() => {
          playNote(NOTES[noteStep % NOTES.length]);
          noteStep++;
        }, 550);

        isPlaying = true;
        musicBtn.textContent = '⏸ Pause music';
      } else {
        clearInterval(musicTimer);
        audioCtx.suspend();
        isPlaying = false;
        musicBtn.textContent = '🎵 Play music';
      }
    } catch (err) {
      // Browser doesn't support Web Audio: hide the button gracefully
      musicBtn.style.display = 'none';
      console.warn('Music not supported in this browser.', err);
    }
  }

  musicBtn.addEventListener('click', toggleMusic);

  /* ==========================================================
     11. FINAL BUTTON — heart explosion
     ========================================================== */
  const loveBtn = $('#love-btn');

  loveBtn.addEventListener('click', () => {
    const { x, y } = centerOf(loveBtn);
    const hearts = ['💖', '❤️', '💗', '💕', '🩷', '💘'];

    // Three waves for a big, layered explosion
    burst(x, y, hearts, 40, { minDist: 90, maxDist: 260, duration: [1100, 2000] });
    setTimeout(() => burst(x, y, hearts, 30, { minDist: 60, maxDist: 200 }), 220);
    setTimeout(() => burst(x, y, ['🥹', '💞', '✨'], 18, { minDist: 40, maxDist: 160 }), 480);
  });

  /* ==========================================================
     12. HEART CURSOR TRAIL (mouse only, not on touch screens)
     ========================================================== */
  if (window.matchMedia('(pointer: fine)').matches) {
    let lastTrail = 0;

    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastTrail < 70) return; // throttle for performance
      lastTrail = now;

      const heart = document.createElement('span');
      heart.className = 'cursor-heart';
      heart.textContent = pick(['💗', '💖', '🩷']);
      heart.style.left = `${e.clientX}px`;
      heart.style.top = `${e.clientY}px`;
      fxLayer.appendChild(heart);

      heart.animate(
        [
          { opacity: 0.9, transform: 'translate(-50%, -50%) scale(1)' },
          { opacity: 0, transform: 'translate(-50%, -140%) scale(0.4)' }
        ],
        { duration: 900, easing: 'ease-out' }
      ).onfinish = () => heart.remove();
    });
  }

  /* ==========================================================
     INIT
     ========================================================== */
  spawnBackgroundHearts(24);

})();
