// ============================================================================
//  MAIN.JS — High-Tech Door Splash, 3D WebGL Vortex, Lazy Video & Felt Piano
// ============================================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenisInstance = null;

// ─── WEB AUDIO ENGINE (Permanent Felt Piano + Door Unlock + Whoosh + Clicker) ──
const SoundFX = (() => {
  let ctx = null;
  let enabled = false;
  let padMaster = null;
  let arpTimer = null;
  let customAudioEl = null;
  let lastWhooshAt = 0;

  // Expressive E-minor neoclassical progression (unchanged Felt Piano soundtrack)
  const CHORDS = [
    [164.81, 246.94, 293.66, 369.99, 392.00, 369.99],
    [130.81, 196.00, 246.94, 329.63, 392.00, 329.63],
    [196.00, 293.66, 369.99, 493.88, 369.99, 293.66],
    [185.00, 220.00, 293.66, 369.99, 440.00, 369.99]
  ];
  const STEP_MS = 520;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function triggerPianoNote(audio, dest, freq, isBass) {
    const now = audio.currentTime;
    const osc1 = audio.createOscillator();
    const osc2 = audio.createOscillator();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = audio.createGain();
    osc2Gain.gain.setValueAtTime(0.14, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isBass ? 620 : 1050, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + 1.8);

    const peak = isBass ? 0.055 : 0.038;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.4);
    osc2.stop(now + 2.4);
  }

  function startCustomTrack() {
    const src = typeof PROFILE !== 'undefined' && PROFILE.bgAudio ? PROFILE.bgAudio.trim() : '';
    if (!src) return false;

    if (!customAudioEl) {
      customAudioEl = new Audio(src);
      customAudioEl.loop = true;
      customAudioEl.volume = 0.25;
      customAudioEl.addEventListener('error', () => {
        customAudioEl = null;
        if (enabled) startAmbientPad(true);
      }, { once: true });
    }
    customAudioEl.play().catch(() => {});
    return true;
  }

  function stopCustomTrack() {
    if (!customAudioEl) return;
    customAudioEl.pause();
  }

  function startAmbientPad(skipCustom = false) {
    if (!skipCustom && startCustomTrack()) return;

    const audio = ensureContext();
    if (!audio || padMaster) return;

    padMaster = audio.createGain();
    padMaster.gain.setValueAtTime(0.85, audio.currentTime);

    const delay = audio.createDelay();
    delay.delayTime.setValueAtTime(0.32, audio.currentTime);
    const fb = audio.createGain();
    fb.gain.setValueAtTime(0.28, audio.currentTime);
    const damp = audio.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.setValueAtTime(750, audio.currentTime);

    padMaster.connect(audio.destination);
    padMaster.connect(delay);
    delay.connect(damp);
    damp.connect(fb);
    fb.connect(delay);
    damp.connect(audio.destination);

    let step = 0;
    const playNext = () => {
      if (!enabled || !padMaster) return;
      const chordIdx = Math.floor(step / 6) % CHORDS.length;
      const noteIdx = step % 6;
      triggerPianoNote(audio, padMaster, CHORDS[chordIdx][noteIdx], noteIdx === 0);
      step++;
    };
    playNext();
    arpTimer = setInterval(playNext, STEP_MS);
  }

  function stopAmbientPad() {
    stopCustomTrack();
    if (arpTimer) {
      clearInterval(arpTimer);
      arpTimer = null;
    }
    if (!ctx || !padMaster) return;
    const node = padMaster;
    padMaster = null;
    try {
      node.gain.setValueAtTime(Math.max(node.gain.value, 0.0001), ctx.currentTime);
      node.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      setTimeout(() => node.disconnect(), 280);
    } catch (_) {}
  }

  // High-tech latch release + pneumatic airlock glide when door opens
  function playDoorUnlock() {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;

    // 1. Metallic latch chime
    const chime = audio.createOscillator();
    const chimeGain = audio.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(520, now);
    chime.frequency.exponentialRampToValueAtTime(1040, now + 0.09);
    chimeGain.gain.setValueAtTime(0.07, now);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    chime.connect(chimeGain);
    chimeGain.connect(audio.destination);
    chime.start(now);
    chime.stop(now + 0.24);

    // 2. Pneumatic airlock door sweep
    const dur = 0.48;
    const bufferSize = Math.floor(audio.sampleRate * dur);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = audio.createBufferSource();
    noise.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(3.0, now);
    filter.frequency.setValueAtTime(920, now + 0.05);
    filter.frequency.exponentialRampToValueAtTime(160, now + dur);

    const nGain = audio.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.exponentialRampToValueAtTime(0.07, now + 0.08);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(audio.destination);
    noise.start(now + 0.04);
  }

  function playClick() {
    if (!enabled) return;
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;

    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.026);

    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.038);
  }

  function playWhoosh(intensity = 0.6) {
    if (!enabled || prefersReducedMotion) return;
    const nowMs = performance.now();
    if (nowMs - lastWhooshAt < 520) return;
    lastWhooshAt = nowMs;

    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const duration = 0.26;
    const bufferSize = Math.floor(audio.sampleRate * duration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = audio.createBufferSource();
    noise.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.4, now);
    filter.frequency.setValueAtTime(180, now);
    filter.frequency.exponentialRampToValueAtTime(640, now + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(210, now + duration);

    const gain = audio.createGain();
    const peak = Math.min(0.06, 0.025 + intensity * 0.035);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    noise.start(now);
  }

  function setEnabled(nextState, { delayMusicMs = 0, playDefaultClick = true } = {}) {
    enabled = nextState;
    const toggleBtn = document.getElementById('sound-toggle');
    const toggleLbl = document.getElementById('sound-label');
    const heroBtn = document.getElementById('hero-sound-nudge-text');

    if (toggleBtn) {
      toggleBtn.classList.toggle('is-on', enabled);
      toggleBtn.setAttribute('aria-pressed', String(enabled));
    }
    if (toggleLbl) toggleLbl.textContent = enabled ? 'Audio On' : 'Audio Off';
    if (heroBtn) heroBtn.textContent = enabled ? 'Felt Piano Active' : 'Enable Felt Piano';

    if (enabled) {
      if (playDefaultClick) playClick();
      if (delayMusicMs > 0) {
        setTimeout(() => { if (enabled) startAmbientPad(); }, delayMusicMs);
      } else {
        startAmbientPad();
      }
    } else {
      stopAmbientPad();
    }
  }

  function isEnabled() {
    return enabled;
  }

  return { setEnabled, isEnabled, playClick, playWhoosh, playDoorUnlock };
})();

// ─── BOOTSTRAP ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  injectProfile();
  renderImpactCounters();
  renderProjects();
  renderServices();
  renderExperience();
  renderSkills();

  initSplashGate();
  initSoundControls();
  initProjectSearchAndFilters();
  initModal();
  initCopyEmail();
  initMobileMenu();
  initTypingEffect();
  initCustomCursor();
  initMagneticButtons();
  initHeroWebGL();
  initScrollAndMotion();
  initLazyVideos();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// ─── THEME TOGGLE ──────────────────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('portfolio_theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  }
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio_theme', next);
  });
}

// ─── PROFILE DATA INJECTION ────────────────────────────────────────────────
function injectProfile() {
  document.title = `${PROFILE.name} · ${PROFILE.role}`;
  setTextAll('[data-profile="name"]', PROFILE.name);
  setTextAll('[data-profile="role"]', PROFILE.role);
  setTextAll('[data-profile="location"]', PROFILE.location);
  setTextAll('[data-profile="availability"]', PROFILE.availability);
  setTextAll('[data-profile="replyTime"]', PROFILE.replyTime);
  setTextAll('[data-profile="bio"]', PROFILE.bio);
  setTextAll('[data-profile="backgroundNote"]', PROFILE.backgroundNote);
  setTextAll('[data-profile="email-text"]', PROFILE.email);

  setHrefAll('[data-profile="github"]', PROFILE.github);
  setHrefAll('[data-profile="linkedin"]', PROFILE.linkedin);
  setHrefAll('[data-profile="resume"]', PROFILE.resume);
  setHrefAll('[data-profile="email"]', `mailto:${PROFILE.email}`);
}

function setTextAll(sel, val) {
  document.querySelectorAll(sel).forEach(el => { el.textContent = val; });
}
function setHrefAll(sel, val) {
  document.querySelectorAll(sel).forEach(el => { el.href = val; });
}

// ─── HIGH-TECH DOOR SPLASH GATE ────────────────────────────────────────────
function initSplashGate() {
  const gate = document.getElementById('splash-gate');
  const lockTrigger = document.getElementById('splash-lock-trigger');
  const enterSound = document.getElementById('splash-enter-sound');
  const enterSilent = document.getElementById('splash-enter-silent');
  if (!gate) {
    document.body.classList.remove('splash-locked');
    return;
  }

  function unlockAndEnter(withSound) {
    if (gate.classList.contains('is-opening')) return;
    if (withSound) {
      SoundFX.playDoorUnlock();
      SoundFX.setEnabled(true, { delayMusicMs: 260, playDefaultClick: false });
    }
    gate.classList.add('is-opening');
    document.body.classList.remove('splash-locked');
    if (lenisInstance) lenisInstance.start();

    setTimeout(() => {
      gate.hidden = true;
    }, prefersReducedMotion ? 10 : 880);
  }

  if (lockTrigger) lockTrigger.addEventListener('click', () => unlockAndEnter(true));
  if (enterSound) enterSound.addEventListener('click', () => unlockAndEnter(true));
  if (enterSilent) enterSilent.addEventListener('click', () => unlockAndEnter(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !gate.hidden && !gate.classList.contains('is-opening')) {
      unlockAndEnter(false);
    }
  });
}

// ─── SOUND CONTROLS ────────────────────────────────────────────────────────
function initSoundControls() {
  const toggleBtn = document.getElementById('sound-toggle');
  const heroNudge = document.getElementById('hero-sound-nudge');

  const toggleHandler = () => SoundFX.setEnabled(!SoundFX.isEnabled());
  if (toggleBtn) toggleBtn.addEventListener('click', toggleHandler);
  if (heroNudge) heroNudge.addEventListener('click', toggleHandler);

  document.addEventListener('click', (e) => {
    const target = e.target.closest('a, button, .project-card, [data-sfx="click"]');
    if (!target || ['sound-toggle', 'hero-sound-nudge', 'splash-enter-sound', 'splash-enter-silent', 'splash-lock-trigger'].includes(target.id)) return;
    SoundFX.playClick();
  });
}

// ─── RENDER IMPACT COUNTERS ────────────────────────────────────────────────
function renderImpactCounters() {
  const root = document.getElementById('impact-counters');
  if (!root || !Array.isArray(IMPACT_COUNTERS)) return;

  root.innerHTML = IMPACT_COUNTERS.map(item => {
    let initialDisplay = '';
    if (item.type === 'range') {
      initialDisplay = `<span class="counter-from">${item.from}${item.suffix}</span> → <span class="accent-num counter-to">${item.to}${item.suffix}</span>`;
    } else if (item.type === 'decimal') {
      initialDisplay = `<span class="accent-num counter-single">${item.value.toFixed(item.decimals)}</span>`;
    } else {
      initialDisplay = `<span class="accent-num counter-single">${item.value.toLocaleString()}${item.suffix}</span>`;
    }

    return `
      <article class="impact-card" data-counter-id="${item.id}">
        <div class="impact-card__val">${initialDisplay}</div>
        <div class="impact-card__label">${item.label}</div>
        <div class="impact-card__detail">${item.detail}</div>
      </article>`;
  }).join('');
}

// ─── RENDER PROJECTS ───────────────────────────────────────────────────────
function renderProjects() {
  const jarvisSlot = document.getElementById('jarvis-showcase');
  const featuredGrid = document.getElementById('featured-projects');
  const regularGrid = document.getElementById('regular-projects');
  const countEl = document.getElementById('project-count');
  if (!featuredGrid || !regularGrid) return;

  const showcase = PROJECTS.find(p => p.showcase);
  const featured = PROJECTS.filter(p => p.featured && !p.showcase);
  const regular = PROJECTS.filter(p => !p.featured && !p.showcase);

  if (jarvisSlot && showcase) {
    jarvisSlot.innerHTML = jarvisShowcaseHTML(showcase);
  }
  featuredGrid.innerHTML = featured.map(projectCardHTML).join('');
  regularGrid.innerHTML = regular.map(projectCardHTML).join('');

  if (countEl) countEl.textContent = PROJECTS.length;

  bindCardMediaFallbacks();
  initCardTilt();
}

function jarvisShowcaseHTML(p) {
  const media = p.video
    ? `<video class="lazy-video" muted loop playsinline preload="none" ${p.poster ? `poster="${p.poster}"` : ''} data-src="${p.video}" aria-label="${p.title} demo video"></video>`
    : p.poster || p.image
      ? `<img src="${p.poster || p.image}" alt="${p.title} preview" loading="lazy" />`
      : jarvisHudStandbyHTML(p);

  const linkHtml = p.github
    ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn--primary btn--sm" data-stop-modal>GitHub ↗</a>`
    : `<span class="badge badge--accent">${p.githubLabel || 'Private repo · Demo video placeholder'}</span>`;

  return `
    <article class="jarvis-hud project-card" data-id="${p.id}" data-category="${p.category}" data-search="${escapeAttr(searchBlob(p))}" tabindex="0" role="button" aria-label="Open case study for ${escapeAttr(p.title)}">
      <div class="jarvis-hud__hex" aria-hidden="true"></div>
      <div class="jarvis-media" data-media-wrap>
        ${media}
      </div>

      <div class="jarvis-body">
        <div class="jarvis-hud__top">
          <span class="badge badge--accent">// THE LAB · ${p.year}</span>
          <span class="badge badge--live">${p.category}</span>
          <span class="badge">${p.highlight}</span>
        </div>

        <h3 class="jarvis-title">${p.title}</h3>
        <p class="jarvis-desc">${p.solution}</p>

        <div class="jarvis-specs">
          <div class="jarvis-spec"><strong>VOICE &amp; WAKE</strong>"Hey Jarvis" + faster-whisper + speaker auth</div>
          <div class="jarvis-spec"><strong>CV GESTURES</strong>MediaPipe window throw, volume knob &amp; mouse</div>
          <div class="jarvis-spec"><strong>HYBRID BRAIN</strong>Claude cloud + Ollama offline fallback</div>
          <div class="jarvis-spec"><strong>INTEGRATIONS</strong>Gmail, Calendar, LinkedIn &amp; local player</div>
        </div>

        <div class="tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>

        <div class="card__footer">
          <div class="card__links">${linkHtml}</div>
          <span class="card__inspect">Inspect architecture →</span>
        </div>
      </div>
    </article>`;
}

function jarvisHudStandbyHTML(p) {
  return `
    <div class="hud-standby">
      <div class="hud-reactor" aria-hidden="true">
        <div class="hud-ring"></div>
        <div class="hud-ring hud-ring--inner"></div>
        <div class="hud-core">J.A.R.V.I.S</div>
      </div>
      <div class="hud-caption">
        <span>HUD TELEMETRY STANDBY</span>
        <span>Drop clip: assets/videos/${p.id}.mp4</span>
      </div>
    </div>`;
}

function projectCardHTML(p) {
  const statusBadge = p.status
    ? `<span class="badge badge--warn">${p.status}</span>`
    : '';

  const mediaHTML = p.video
    ? `<video class="lazy-video" muted loop playsinline preload="none" ${p.poster ? `poster="${p.poster}"` : ''} data-src="${p.video}" aria-label="${p.title} demo video"></video>`
    : p.poster || p.image
      ? `<img src="${p.poster || p.image}" alt="${p.title} preview" loading="lazy" />`
      : projectFallbackHTML(p);

  const githubHTML = p.github
    ? `<a href="${p.github}" target="_blank" rel="noopener" class="card__link" data-stop-modal>GitHub ↗</a>`
    : `<span class="card__muted-status">${p.githubLabel || 'In progress'}</span>`;

  const demoHTML = p.demo
    ? `<a href="${p.demo}" target="_blank" rel="noopener" class="card__link" data-stop-modal>Live Demo ↗</a>`
    : '';

  return `
    <article class="project-card"
             data-id="${p.id}"
             data-category="${p.category}"
             data-search="${escapeAttr(searchBlob(p))}"
             role="listitem"
             tabindex="0">
      <div class="card__media" data-media-wrap>
        ${mediaHTML}
        ${p.highlight ? `<span class="card__highlight-chip">${p.highlight}</span>` : ''}
      </div>
      <div class="card__body">
        <div class="card__meta">
          <span>${p.category}</span>
          <span>${statusBadge || p.year}</span>
        </div>
        <h3 class="card__title">${p.title}</h3>
        <p class="card__summary">${p.problem}</p>
        <p class="card__outcome">${p.outcome}</p>
        <div class="tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="card__footer">
          <div class="card__links">
            ${githubHTML}
            ${demoHTML}
          </div>
          <span class="card__inspect">Case study →</span>
        </div>
      </div>
    </article>`;
}

function projectFallbackHTML(p) {
  const bars = [38, 62, 50, 84, 68, 95, 72].map((h, i) =>
    `<span style="height:${((h + i * 7) % 85) + 15}%"></span>`
  ).join('');

  return `
    <div class="card__fallback" aria-hidden="true">
      <div class="card__fallback-top">
        <span>${p.category.toUpperCase()}</span>
        <span>${p.year}</span>
      </div>
      <div class="card__fallback-bars">${bars}</div>
    </div>`;
}

function bindCardMediaFallbacks() {
  document.querySelectorAll('[data-media-wrap] img, [data-media-wrap] video').forEach(el => {
    el.addEventListener('error', () => {
      const card = el.closest('[data-id]');
      const proj = PROJECTS.find(p => String(p.id) === card?.dataset.id);
      const wrap = el.closest('[data-media-wrap]');
      if (wrap && proj) {
        wrap.innerHTML = proj.showcase ? jarvisHudStandbyHTML(proj) : projectFallbackHTML(proj);
      }
    }, { once: true });
  });
}

// ─── LAZY VIDEO PLAYBACK WHILE VISIBLE ─────────────────────────────────────
function initLazyVideos() {
  const videos = document.querySelectorAll('video.lazy-video');
  if (!videos.length || !('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const vid = entry.target;
      if (entry.isIntersecting) {
        if (!vid.src && vid.dataset.src) {
          vid.src = vid.dataset.src;
        }
        if (!prefersReducedMotion) {
          vid.play().catch(() => {});
        }
      } else {
        vid.pause();
      }
    });
  }, { threshold: 0.25 });

  videos.forEach(v => obs.observe(v));
}

// ─── REEL-STYLE FILTERS & SEARCH ───────────────────────────────────────────
function initProjectSearchAndFilters() {
  const filterBar = document.getElementById('filter-bar');
  const searchInput = document.getElementById('project-search');
  const emptyState = document.getElementById('projects-empty');
  if (!filterBar) return;

  const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];
  let activeCategory = 'All';
  let query = '';

  filterBar.innerHTML = categories.map((cat, idx) =>
    `<button class="filter-btn ${idx === 0 ? 'is-active' : ''}" type="button" role="tab" aria-selected="${idx === 0}" data-filter="${cat}" data-sfx="click">-&gt; ${cat.toUpperCase()}</button>`
  ).join('');

  function applyFilter() {
    const cards = document.querySelectorAll('.project-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const catMatch = activeCategory === 'All' || card.dataset.category === activeCategory;
      const qMatch = !query || (card.dataset.search || '').includes(query);
      const show = catMatch && qMatch;
      card.style.display = show ? '' : 'none';
      if (show) visibleCount++;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeCategory = btn.dataset.filter;
    filterBar.querySelectorAll('.filter-btn').forEach(b => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    applyFilter();
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      applyFilter();
    });
  }
}

// ─── NATIVE <dialog> CASE STUDY MODAL ──────────────────────────────────────
function initModal() {
  const dialog = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  if (!dialog || !content) return;

  function openProject(id) {
    const p = PROJECTS.find(item => String(item.id) === String(id));
    if (!p) return;

    const links = [
      p.github
        ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn--primary btn--sm" data-sfx="click">View on GitHub ↗</a>`
        : `<span class="badge badge--accent">${p.githubLabel || 'In progress'}</span>`,
      p.demo
        ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn--ghost btn--sm" data-sfx="click">Open Live Demo ↗</a>`
        : ''
    ].join('');

    const modalMedia = p.video
      ? `<div class="jarvis-media" style="margin:14px 0"><video autoplay muted loop playsinline ${p.poster ? `poster="${p.poster}"` : ''} src="${p.video}" aria-label="${p.title} demo video"></video></div>`
      : p.showcase
        ? `<div class="jarvis-media" style="margin:14px 0">${jarvisHudStandbyHTML(p)}</div>`
        : '';

    content.innerHTML = `
      <div class="jarvis-hud__top" style="margin-bottom:10px">
        <span class="badge badge--accent">${p.category}</span>
        <span class="badge">${p.year}</span>
        ${p.highlight ? `<span class="badge badge--live">${p.highlight}</span>` : ''}
      </div>
      <h2 id="modal-title" style="margin:0 0 8px;font-family:var(--font-display)">${p.title}</h2>
      ${modalMedia}
      <div class="modal__grid">
        <div class="modal__block"><h4>Problem</h4><p>${p.problem}</p></div>
        <div class="modal__block"><h4>Solution</h4><p>${p.solution}</p></div>
        <div class="modal__block"><h4>Outcome</h4><p>${p.outcome}</p></div>
      </div>
      <div class="tags" style="margin:16px 0">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">${links}</div>
    `;

    const panel = dialog.querySelector('.case-dialog__panel');
    if (panel) panel.scrollTop = 0;

    if (lenisInstance) lenisInstance.stop();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  dialog.addEventListener('close', () => {
    if (lenisInstance) lenisInstance.start();
  });

  // Light-dismiss fallback for browsers without native closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-stop-modal]')) return;
    const card = e.target.closest('.project-card');
    if (card && !dialog.contains(card)) {
      openProject(card.dataset.id);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('project-card')) {
      e.preventDefault();
      openProject(e.target.dataset.id);
    }
  });
}

// ─── RENDER SERVICES, EXPERIENCE & SKILLS ──────────────────────────────────
function renderServices() {
  const root = document.getElementById('services-grid');
  if (!root || !Array.isArray(SERVICES)) return;
  root.innerHTML = SERVICES.map(s => `
    <article class="service-card">
      <span class="service-card__num">${s.number}</span>
      <h3>${s.title}</h3>
      <span class="service-card__tools">${s.tools}</span>
      <p>${s.description}</p>
      <ul>${s.deliverables.map(d => `<li>${d}</li>`).join('')}</ul>
    </article>`).join('');
}

function renderExperience() {
  const root = document.getElementById('experience-timeline');
  if (!root || !Array.isArray(EXPERIENCE)) return;
  root.innerHTML = EXPERIENCE.map(exp => `
    <article class="exp-card">
      <div>
        <h3 class="exp-card__company">${exp.company}</h3>
        <div class="exp-card__role">${exp.role}</div>
        <div class="exp-card__period">${exp.period} · ${exp.highlight}</div>
      </div>
      <div>
        <p class="exp-card__summary">${exp.summary}</p>
        <ul class="exp-card__bullets">
          ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    </article>`).join('');
}

function renderSkills() {
  const root = document.getElementById('skills-container');
  if (!root || typeof SKILLS !== 'object') return;
  root.innerHTML = Object.entries(SKILLS).map(([group, list]) => `
    <article class="skill-group">
      <h3 class="skill-group__title">${group}</h3>
      <div class="skill-group__tags">
        ${list.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
    </article>`).join('');
}

// ─── COPY EMAIL & MOBILE MENU ──────────────────────────────────────────────
function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  const lbl = document.getElementById('copy-email-label');
  if (!btn || !lbl) return;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      lbl.textContent = 'Copied!';
      setTimeout(() => { lbl.textContent = 'Copy Email'; }, 1800);
    } catch (_) {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  function setOpen(open) {
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => setOpen(drawer.hidden));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

// ─── SMOOTH ROLE ROTATOR ───────────────────────────────────────────────────
function initTypingEffect() {
  const el = document.getElementById('typed-role');
  if (!el || prefersReducedMotion) return;
  const phrases = PROFILE.rolesTicker || [PROFILE.role];
  if (phrases.length < 2) return;
  let pIdx = 0;

  setInterval(() => {
    el.style.opacity = '0';
    setTimeout(() => {
      pIdx = (pIdx + 1) % phrases.length;
      el.textContent = phrases[pIdx];
      el.style.opacity = '1';
    }, 240);
  }, 3200);
}

// ─── CUSTOM CURSOR, 3D CARD TILT & MAGNETIC BUTTONS ────────────────────────
function initCustomCursor() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
  const ring = document.getElementById('cursor-ring');
  const dot = document.getElementById('cursor-dot');
  if (!ring || !dot) return;

  let mx = -100, my = -100, rx = -100, ry = -100;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    document.body.classList.add('cursor-active');
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  }, { passive: true });

  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, .project-card, input');
    document.body.classList.toggle('cursor-hover', Boolean(interactive));
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function initCardTilt() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initMagneticButtons() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.2;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ─── 3D WEBGL HERO VORTEX & REFRACTIVE ORBITAL RIBBONS (Three.js) ──────────
function initHeroWebGL() {
  const canvas = document.getElementById('hero-webgl');
  if (!canvas || prefersReducedMotion || typeof THREE === 'undefined') return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (_) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
  camera.position.z = 11.5;

  function setSize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }
  setSize();

  // Soft radial glow sprite generated locally
  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = 64;
  spriteCanvas.height = 64;
  const sCtx = spriteCanvas.getContext('2d');
  const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 64, 64);
  const spriteTex = new THREE.CanvasTexture(spriteCanvas);

  // Swirling Particle Vortex (Gold/Amber + Cyan + Iridescent Violet)
  const isMobile = window.innerWidth < 768;
  const count = isMobile ? 1200 : 2400;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color('#f59e0b'),
    new THREE.Color('#38bdf8'),
    new THREE.Color('#a855f7'),
    new THREE.Color('#fef3c7')
  ];

  for (let i = 0; i < count; i++) {
    const radius = 2.0 + Math.random() * 8.5;
    const angle = Math.random() * Math.PI * 2;
    const spreadY = (Math.random() - 0.5) * 6.5;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = spreadY;
    positions[i * 3 + 2] = Math.sin(angle) * radius - 2.0;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const pGeom = new THREE.BufferGeometry();
  pGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const pMat = new THREE.PointsMaterial({
    size: isMobile ? 0.14 : 0.12,
    map: spriteTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const vortex = new THREE.Points(pGeom, pMat);
  scene.add(vortex);

  // Crossing Refractive Orbital Ribbons + Central Torus Ring
  const sculpture = new THREE.Group();
  sculpture.position.set(1.8, 0.3, -1.2);

  const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.22 });
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xf59e0b, wireframe: true, transparent: true, opacity: 0.2 });

  const torusA = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 16, 84), ringMat1);
  torusA.rotation.x = Math.PI * 0.35;
  const torusB = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.05, 12, 84), ringMat2);
  torusB.rotation.y = Math.PI * 0.4;
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.15, 0.28, 90, 18),
    new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.16 })
  );

  sculpture.add(torusA, torusB, knot);
  scene.add(sculpture);

  let targetX = 0, targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 1.4;
    targetY = (e.clientY / window.innerHeight - 0.5) * -1.0;
  }, { passive: true });

  window.addEventListener('resize', setSize);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (document.hidden || window.scrollY > window.innerHeight * 1.35) return;

    const t = clock.getElapsedTime();
    vortex.rotation.y = t * 0.065;
    vortex.rotation.x = Math.sin(t * 0.15) * 0.08;

    sculpture.rotation.y += (targetX - sculpture.rotation.y) * 0.04;
    sculpture.rotation.x += (targetY - sculpture.rotation.x) * 0.04;
    torusA.rotation.z = t * 0.18;
    torusB.rotation.z = -t * 0.14;
    knot.rotation.x = t * 0.22;
    knot.rotation.y = t * 0.16;

    renderer.render(scene, camera);
  }
  animate();
}

// ─── LENIS + GSAP SCROLL CHOREOGRAPHY + COUNTERS ───────────────────────────
function initScrollAndMotion() {
  const header = document.getElementById('site-header');
  const railFill = document.getElementById('scroll-rail-fill');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('main section[id]');

  function updateChrome(scrollY) {
    if (header) header.classList.toggle('is-scrolled', scrollY > 36);
    if (railFill) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
      railFill.style.height = `${pct}%`;
    }
  }

  let activeSectionId = 'hero';
  if ('IntersectionObserver' in window) {
    const secObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        if (id !== activeSectionId) {
          activeSectionId = id;
          SoundFX.playWhoosh(0.55);
          navLinks.forEach(link => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.28 });
    sections.forEach(s => secObs.observe(s));
  }

  if (prefersReducedMotion) {
    window.addEventListener('scroll', () => updateChrome(window.scrollY), { passive: true });
    return;
  }

  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      prevent: (node) => Boolean(node.closest?.('#project-modal, #splash-gate'))
    });
    lenisInstance = lenis;
    if (document.body.classList.contains('splash-locked')) {
      lenis.stop();
    }
    lenis.on('scroll', ({ scroll, velocity }) => {
      updateChrome(scroll);
      if (Math.abs(velocity) > 18) SoundFX.playWhoosh(Math.min(1, Math.abs(velocity) / 45));
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -64 });
        }
      });
    });
  } else {
    window.addEventListener('scroll', () => updateChrome(window.scrollY), { passive: true });
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.impact-card, .jarvis-hud, .project-card, .service-card, .exp-card, .skill-group, .contact-card').forEach(el => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.62,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    animateCounters();
  }
}

function animateCounters() {
  const cards = document.querySelectorAll('.impact-card');
  cards.forEach(card => {
    const item = IMPACT_COUNTERS.find(c => c.id === card.dataset.counterId);
    if (!item) return;

    ScrollTrigger.create({
      trigger: card,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        if (item.type === 'range') {
          const fromEl = card.querySelector('.counter-from');
          const toEl = card.querySelector('.counter-to');
          const state = { a: 0, b: item.from };
          gsap.to(state, {
            a: item.from,
            b: item.to,
            duration: 1.3,
            ease: 'power2.out',
            onUpdate: () => {
              if (fromEl) fromEl.textContent = `${Math.round(state.a)}${item.suffix}`;
              if (toEl) toEl.textContent = `${Math.round(state.b)}${item.suffix}`;
            }
          });
        } else if (item.type === 'decimal') {
          const el = card.querySelector('.counter-single');
          const state = { v: 0 };
          gsap.to(state, {
            v: item.value,
            duration: 1.2,
            ease: 'power2.out',
            onUpdate: () => {
              if (el) el.textContent = state.v.toFixed(item.decimals);
            }
          });
        } else {
          const el = card.querySelector('.counter-single');
          const state = { v: 0 };
          gsap.to(state, {
            v: item.value,
            duration: 1.3,
            ease: 'power2.out',
            onUpdate: () => {
              if (el) el.textContent = `${Math.round(state.v).toLocaleString()}${item.suffix}`;
            }
          });
        }
      }
    });
  });
}

// ─── HELPERS ───────────────────────────────────────────────────────────────
function searchBlob(p) {
  return [p.title, p.category, p.problem, p.solution, p.outcome, ...(p.tags || [])].join(' ').toLowerCase();
}

function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}
