// ============================================================================
//  MAIN.JS — Rendering, Motion Graphics, Lazy Video & Web Audio Engine
// ============================================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ─── WEB AUDIO SYNTHESIS ENGINE (Neoclassical Felt Piano + 3 Synth Packs + Custom MP3) ──
const SoundFX = (() => {
  let ctx = null;
  let enabled = false;
  let padMaster = null;
  let padOscs = [];
  let arpTimer = null;
  let customAudioEl = null;
  let lastWhooshAt = 0;
  let profile = localStorage.getItem('portfolio_sound_pack') || 'neoclassical';

  const PACKS = {
    neoclassical: {
      label: 'Felt Piano',
      mode: 'piano',
      // Expressive E-minor neoclassical progression (Em9 -> Cmaj7 -> Gmaj7 -> Dadd9/F#)
      chords: [
        [164.81, 246.94, 293.66, 369.99, 392.00, 369.99],
        [130.81, 196.00, 246.94, 329.63, 392.00, 329.63],
        [196.00, 293.66, 369.99, 493.88, 369.99, 293.66],
        [185.00, 220.00, 293.66, 369.99, 440.00, 369.99]
      ],
      stepMs: 520,
      clickFrom: 680,
      clickTo: 290,
      clickWave: 'sine',
      clickMs: 0.026,
      whooshFrom: 180,
      whooshPeak: 640,
      whooshTo: 210
    },
    telemetry: {
      label: 'Telemetry',
      mode: 'pad',
      freqs: [130.81, 196.0, 293.66],
      wave: 'sine',
      filterHz: 380,
      lfoHz: 0.16,
      lfoDepth: 95,
      padGain: 0.028,
      clickFrom: 1180,
      clickTo: 480,
      clickWave: 'triangle',
      clickMs: 0.024,
      whooshFrom: 260,
      whooshPeak: 860,
      whooshTo: 290
    },
    jarvis: {
      label: 'Jarvis HUD',
      mode: 'pad',
      freqs: [98.0, 146.83, 220.0],
      wave: 'sawtooth',
      filterHz: 290,
      lfoHz: 0.28,
      lfoDepth: 160,
      padGain: 0.022,
      clickFrom: 1620,
      clickTo: 780,
      clickWave: 'sine',
      clickMs: 0.032,
      whooshFrom: 180,
      whooshPeak: 1480,
      whooshTo: 210
    },
    lofi: {
      label: 'Lo-Fi',
      mode: 'pad',
      freqs: [174.61, 220.0, 261.63, 329.63],
      wave: 'triangle',
      filterHz: 310,
      lfoHz: 0.1,
      lfoDepth: 70,
      padGain: 0.026,
      clickFrom: 420,
      clickTo: 150,
      clickWave: 'sine',
      clickMs: 0.036,
      whooshFrom: 140,
      whooshPeak: 520,
      whooshTo: 170
    }
  };

  function getPack() {
    return PACKS[profile] || PACKS.neoclassical;
  }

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

    // Soft felt-hammer piano blend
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
    const pack = getPack();

    if (pack.mode === 'piano') {
      padMaster = audio.createGain();
      padMaster.gain.setValueAtTime(0.85, audio.currentTime);

      // Subtle warm stereo-like echo feedback for felt-piano room decay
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
        const chordIdx = Math.floor(step / 6) % pack.chords.length;
        const noteIdx = step % 6;
        triggerPianoNote(audio, padMaster, pack.chords[chordIdx][noteIdx], noteIdx === 0);
        step++;
      };
      playNext();
      arpTimer = setInterval(playNext, pack.stepMs);
      return;
    }

    padMaster = audio.createGain();
    padMaster.gain.setValueAtTime(0.0001, audio.currentTime);
    padMaster.gain.exponentialRampToValueAtTime(pack.padGain, audio.currentTime + 1.1);

    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(pack.filterHz, audio.currentTime);

    padOscs = [];
    pack.freqs.forEach((freq, idx) => {
      const osc = audio.createOscillator();
      osc.type = idx === 0 ? 'sine' : pack.wave;
      osc.frequency.setValueAtTime(freq, audio.currentTime);
      osc.detune.setValueAtTime((idx - 1) * 4, audio.currentTime);
      osc.connect(filter);
      osc.start();
      padOscs.push(osc);
    });

    const lfo = audio.createOscillator();
    const lfoGain = audio.createGain();
    lfo.frequency.setValueAtTime(pack.lfoHz, audio.currentTime);
    lfoGain.gain.setValueAtTime(pack.lfoDepth, audio.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    padOscs.push(lfo);

    filter.connect(padMaster);
    padMaster.connect(audio.destination);
  }

  function stopAmbientPad() {
    stopCustomTrack();
    if (arpTimer) {
      clearInterval(arpTimer);
      arpTimer = null;
    }
    if (!ctx || !padMaster) return;
    const node = padMaster;
    const oscs = padOscs;
    padMaster = null;
    padOscs = [];
    try {
      node.gain.setValueAtTime(Math.max(node.gain.value, 0.0001), ctx.currentTime);
      node.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      setTimeout(() => {
        oscs.forEach(o => { try { o.stop(); } catch (_) {} });
        node.disconnect();
      }, 280);
    } catch (_) {}
  }

  function playClick() {
    if (!enabled) return;
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const pack = getPack();

    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = pack.clickWave;
    osc.frequency.setValueAtTime(pack.clickFrom, now);
    osc.frequency.exponentialRampToValueAtTime(pack.clickTo, now + pack.clickMs);

    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + pack.clickMs + 0.008);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + pack.clickMs + 0.012);
  }

  function playWhoosh(intensity = 0.6) {
    if (!enabled || prefersReducedMotion) return;
    const nowMs = performance.now();
    if (nowMs - lastWhooshAt < 520) return;
    lastWhooshAt = nowMs;

    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const pack = getPack();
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
    filter.frequency.setValueAtTime(pack.whooshFrom, now);
    filter.frequency.exponentialRampToValueAtTime(pack.whooshPeak, now + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(pack.whooshTo, now + duration);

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

  function setProfile(nextPack) {
    if (!PACKS[nextPack]) return;
    profile = nextPack;
    localStorage.setItem('portfolio_sound_pack', profile);
    const selectEl = document.getElementById('sound-pack');
    if (selectEl) selectEl.value = profile;
    if (enabled) {
      stopAmbientPad();
      setTimeout(() => {
        if (enabled) startAmbientPad();
      }, 300);
      playClick();
    }
  }

  function setEnabled(nextState) {
    enabled = nextState;
    const toggleBtn = document.getElementById('sound-toggle');
    const toggleLbl = document.getElementById('sound-label');
    const heroBtn = document.getElementById('hero-sound-nudge-text');

    if (toggleBtn) {
      toggleBtn.classList.toggle('is-on', enabled);
      toggleBtn.setAttribute('aria-pressed', String(enabled));
    }
    if (toggleLbl) toggleLbl.textContent = enabled ? 'Audio On' : 'Audio Off';
    if (heroBtn) heroBtn.textContent = enabled ? 'Interactive Audio Active' : 'Enable Interactive Audio';

    if (enabled) {
      startAmbientPad();
      playClick();
    } else {
      stopAmbientPad();
    }
  }

  function isEnabled() {
    return enabled;
  }

  function getProfile() {
    return profile;
  }

  return { setEnabled, isEnabled, setProfile, getProfile, playClick, playWhoosh };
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

  initSoundControls();
  initProjectSearchAndFilters();
  initModal();
  initCopyEmail();
  initMobileMenu();
  initTypingEffect();
  initCustomCursor();
  initMagneticButtons();
  initHeroCanvas();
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

// ─── SOUND CONTROLS ────────────────────────────────────────────────────────
function initSoundControls() {
  const toggleBtn = document.getElementById('sound-toggle');
  const heroNudge = document.getElementById('hero-sound-nudge');
  const packSelect = document.getElementById('sound-pack');

  const toggleHandler = () => SoundFX.setEnabled(!SoundFX.isEnabled());
  if (toggleBtn) toggleBtn.addEventListener('click', toggleHandler);
  if (heroNudge) heroNudge.addEventListener('click', toggleHandler);
  if (packSelect) {
    packSelect.value = SoundFX.getProfile();
    packSelect.addEventListener('change', (e) => {
      SoundFX.setProfile(e.target.value);
      if (!SoundFX.isEnabled()) SoundFX.setEnabled(true);
    });
  }

  document.addEventListener('click', (e) => {
    const target = e.target.closest('a, button, .project-card, [data-sfx="click"]');
    if (!target || target.id === 'sound-toggle' || target.id === 'hero-sound-nudge') return;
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
    : `<span class="badge badge--accent">${p.githubLabel || 'Private repo · Demo video'}</span>`;

  return `
    <article class="jarvis-hud project-card" data-id="${p.id}" data-category="${p.category}" data-search="${escapeAttr(searchBlob(p))}" tabindex="0" role="button" aria-label="Open case study for ${escapeAttr(p.title)}">
      <span class="jarvis-hud__corner jarvis-hud__corner--tl" aria-hidden="true"></span>
      <span class="jarvis-hud__corner jarvis-hud__corner--tr" aria-hidden="true"></span>
      <span class="jarvis-hud__corner jarvis-hud__corner--bl" aria-hidden="true"></span>
      <span class="jarvis-hud__corner jarvis-hud__corner--br" aria-hidden="true"></span>

      <div class="jarvis-media" data-media-wrap>
        ${media}
      </div>

      <div class="jarvis-body">
        <div class="jarvis-hud__top">
          <span class="badge badge--accent">FLAGSHIP BUILD · ${p.year}</span>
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
          <span class="card__inspect">Click to inspect architecture →</span>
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

// ─── FILTERS & SEARCH ──────────────────────────────────────────────────────
function initProjectSearchAndFilters() {
  const filterBar = document.getElementById('filter-bar');
  const searchInput = document.getElementById('project-search');
  const emptyState = document.getElementById('projects-empty');
  if (!filterBar) return;

  const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];
  let activeCategory = 'All';
  let query = '';

  filterBar.innerHTML = categories.map((cat, idx) =>
    `<button class="filter-btn ${idx === 0 ? 'is-active' : ''}" type="button" role="tab" aria-selected="${idx === 0}" data-filter="${cat}" data-sfx="click">${cat}</button>`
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

// ─── CASE STUDY MODAL ──────────────────────────────────────────────────────
function initModal() {
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;
  let lastTrigger = null;

  function openProject(id, trigger) {
    const p = PROJECTS.find(item => String(item.id) === String(id));
    if (!p) return;
    lastTrigger = trigger || document.activeElement;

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

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-stop-modal]')) return;
    if (e.target.closest('[data-close-modal]')) {
      closeModal();
      return;
    }
    const card = e.target.closest('.project-card');
    if (card && !modal.contains(card)) {
      openProject(card.dataset.id, card);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('project-card')) {
      e.preventDefault();
      openProject(e.target.dataset.id, e.target);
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

// ─── TYPING TICKER ─────────────────────────────────────────────────────────
function initTypingEffect() {
  const el = document.getElementById('typed-role');
  if (!el || prefersReducedMotion) return;
  const phrases = PROFILE.rolesTicker || [PROFILE.role];
  let pIdx = 0;
  let cIdx = phrases[0].length;
  let deleting = true;

  function tick() {
    const word = phrases[pIdx];
    el.textContent = word.slice(0, cIdx);
    let delay = deleting ? 42 : 78;

    if (!deleting && cIdx >= word.length) {
      deleting = true;
      delay = 1900;
    } else if (deleting && cIdx <= 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      delay = 280;
    } else {
      cIdx += deleting ? -1 : 1;
    }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 1800);
}

// ─── CUSTOM CURSOR & 3D CARD TILT ──────────────────────────────────────────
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
      const rx = ((y / rect.height) - 0.5) * -5;
      const ry = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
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
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ─── KINETIC HERO DATA-MESH CANVAS ─────────────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0, h = 0, nodes = [];
  const mouse = { x: -9999, y: -9999 };
  const isSmall = window.innerWidth < 768;
  const NODE_COUNT = isSmall ? 34 : 68;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.8 + 1.1
    }));
  }

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });

  window.addEventListener('resize', () => {
    resize();
    seed();
  });

  resize();
  seed();

  function draw() {
    if (document.hidden || window.scrollY > h * 1.2) {
      requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const nodeColor = isLight ? 'rgba(2, 132, 199, 0.7)' : 'rgba(0, 229, 255, 0.75)';

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const dxm = a.x - mouse.x;
      const dym = a.y - mouse.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 140 && distM > 1) {
        a.x += (dxm / distM) * 0.85;
        a.y += (dym / distM) * 0.85;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * (isLight ? 0.2 : 0.28);
          ctx.strokeStyle = isLight ? `rgba(2, 132, 199, ${alpha})` : `rgba(0, 229, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = nodeColor;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

// ─── LENIS + GSAP SCROLL CHOREOGRAPHY + COUNTERS ───────────────────────────
function initScrollAndMotion() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('main section[id]');

  function updateChrome(scrollY) {
    if (header) header.classList.toggle('is-scrolled', scrollY > 36);
    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
      progress.style.width = `${pct}%`;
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

  // Smooth scrolling via Lenis
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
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

  // GSAP Hero & Scroll Reveals + Counter Animation
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

    gsap.from('.hero__meta-row, .hero__headline .reveal-line, .hero__role-bar, .hero__lead, .hero__actions, .hero__telemetry', {
      y: 26,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.utils.toArray('.impact-card, .jarvis-hud, .project-card, .service-card, .exp-card, .skill-group, .contact-card').forEach(el => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.6,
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
