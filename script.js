/* ==========================================================================
   MISTEEY'S BIRTHDAY UNIVERSE — INTERACTIVE ENGINE (script.js)
   ========================================================================== */

(() => {
  const DATA = window.UNIVERSE_DATA;
  if (!DATA) return;

  // Build memories from AUTO_PHOTOS (sync-photos.ps1), quickPhotoFiles, and DATA.memories
  const autoList = Array.isArray(window.AUTO_PHOTOS) ? window.AUTO_PHOTOS : [];
  const quickList = (DATA.quickPhotoFiles || []).map((src, idx) => ({
    src,
    title: `Memory #${idx + 1}`,
    date: "My Baby",
    category: "misteey",
    note: "Every frame with you is my favorite, baby.",
  }));
  const hasBulkPhotos = autoList.length > 0 || quickList.length > 0;
  const combinedRaw = hasBulkPhotos
    ? [...autoList, ...quickList]
    : [...DATA.memories];

  // Deduplicate by src while preserving order
  const seenSrc = new Set();
  let memories = combinedRaw.filter((item) => {
    if (!item || !item.src || seenSrc.has(item.src)) return false;
    seenSrc.add(item.src);
    return true;
  });

  let activeFilter = "all";
  let visibleCount = 12;

  /* ------------------------------------------------------------------------
     1. INTERACTIVE STARFIELD CANVAS + SHOOTING STARS
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("starCanvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let shootingStars = [];
  let pointer = { x: -999, y: -999 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(200, Math.floor((canvas.width * canvas.height) / 7200));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.35,
      alpha: Math.random() * 0.7 + 0.25,
      speed: Math.random() * 0.018 + 0.004,
      phase: Math.random() * Math.PI * 2,
      tint: ["#ffffff", "#ffd6ef", "#d5beff", "#ffe5be"][Math.floor(Math.random() * 4)],
    }));
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: Math.random() * canvas.width * 0.8,
      y: Math.random() * canvas.height * 0.35,
      vx: 7 + Math.random() * 5,
      vy: 3 + Math.random() * 2.5,
      life: 1,
    });
  }

  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const s of stars) {
      s.phase += s.speed;
      const dx = s.x - pointer.x;
      const dy = s.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      const boost = dist < 110 ? (1 - dist / 110) * 0.55 : 0;

      ctx.globalAlpha = Math.min(1, s.alpha + Math.sin(s.phase) * 0.25 + boost);
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r + boost * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    if (Math.random() < 0.008 && shootingStars.length < 2) {
      spawnShootingStar();
    }

    shootingStars = shootingStars.filter((st) => {
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.02;
      if (st.life <= 0) return false;

      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 10, st.y - st.vy * 10);
      grad.addColorStop(0, `rgba(255, 226, 244, ${st.life})`);
      grad.addColorStop(1, "rgba(255, 226, 244, 0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 10, st.y - st.vy * 10);
      ctx.stroke();
      return true;
    });

    requestAnimationFrame(animateStars);
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });
  resizeCanvas();
  animateStars();

  /* ------------------------------------------------------------------------
     2. DUAL-TRACK AUDIO ENGINE (MP3 + BUILT-IN WEB AUDIO MUSIC BOX FALLBACK)
     ------------------------------------------------------------------------ */
  const audioIntro = document.getElementById("audioIntro");
  const audioEarth = document.getElementById("audioEarth");
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const musicSwitch = document.getElementById("musicSwitch");
  const earthTrackStatus = document.getElementById("earthTrackStatus");

  const MusicEngine = {
    activeKey: "intro", // "intro" | "earth"
    isPlaying: false,
    synthTimer: null,
    audioCtx: null,
    stepIdx: 0,

    elements: {
      intro: audioIntro,
      earth: audioEarth,
    },

    // Gentle synthesized melodies if MP3 files haven't been added yet
    melodies: {
      intro: [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 783.99],
      earth: [440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 523.25, 587.33],
    },

    ensureCtx() {
      if (!this.audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {});
      }
    },

    playTone(freq, duration = 0.75, gainPeak = 0.045, type = "sine") {
      this.ensureCtx();
      if (!this.audioCtx) return;
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    },

    startSynth(key) {
      this.stopSynth();
      this.stepIdx = 0;
      const notes = this.melodies[key] || this.melodies.intro;
      const interval = key === "earth" ? 560 : 680;
      this.playTone(notes[0], 1.1, 0.04, "triangle");
      this.synthTimer = setInterval(() => {
        if (!this.isPlaying) return;
        this.stepIdx = (this.stepIdx + 1) % notes.length;
        this.playTone(notes[this.stepIdx], 1.15, 0.036, key === "earth" ? "sine" : "triangle");
      }, interval);
    },

    stopSynth() {
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
    },

    async playTrack(key = this.activeKey) {
      const prevKey = this.activeKey;
      this.activeKey = key;
      this.isPlaying = true;

      // Pause the other MP3 cleanly
      const otherKey = key === "intro" ? "earth" : "intro";
      const otherEl = this.elements[otherKey];
      if (otherEl && !otherEl.paused) {
        otherEl.pause();
      }
      if (prevKey !== key) {
        this.stopSynth();
      }

      const targetEl = this.elements[key];
      let audioWorked = false;
      if (targetEl) {
        try {
          targetEl.volume = 0.15;
          await targetEl.play();
          audioWorked = true;
          this.stopSynth();
          // Smooth volume fade-in
          let vol = 0.15;
          const fadeTimer = setInterval(() => {
            if (!this.isPlaying || this.activeKey !== key) {
              clearInterval(fadeTimer);
              return;
            }
            vol = Math.min(0.85, vol + 0.1);
            targetEl.volume = vol;
            if (vol >= 0.85) clearInterval(fadeTimer);
          }, 55);
        } catch {
          audioWorked = false;
        }
      }

      if (!audioWorked) {
        this.startSynth(key);
      }

      this.syncUI();
    },

    pause() {
      this.isPlaying = false;
      audioIntro.pause();
      audioEarth.pause();
      this.stopSynth();
      this.syncUI();
    },

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.playTrack(this.activeKey);
      }
    },

    switchTrack() {
      const next = this.activeKey === "intro" ? "earth" : "intro";
      if (this.isPlaying) {
        this.playTrack(next);
      } else {
        this.activeKey = next;
        this.syncUI();
      }
    },

    syncUI() {
      const trackInfo = DATA.music[this.activeKey];
      const num = this.activeKey === "intro" ? "1" : "2";
      musicToggle.setAttribute("aria-pressed", String(this.isPlaying));
      musicLabel.textContent = this.isPlaying
        ? `♫ Song ${num}: ${trackInfo.label}`
        : `♫ Play Song ${num}`;

      if (earthTrackStatus) {
        earthTrackStatus.textContent = this.isPlaying
          ? `♫ PLAYING SONG ${num}: ${trackInfo.label.toUpperCase()}`
          : `♫ TAP MUSIC TO HEAR SONG ${num}: ${trackInfo.label.toUpperCase()}`;
      }
    },
  };

  musicToggle.addEventListener("click", () => MusicEngine.toggle());
  musicSwitch.addEventListener("click", () => MusicEngine.switchTrack());

  /* ------------------------------------------------------------------------
     3. ENTRANCE CURTAIN
     ------------------------------------------------------------------------ */
  const curtain = document.getElementById("entranceCurtain");
  document.getElementById("entranceEyebrow").textContent = DATA.entrance.eyebrow;

  document.getElementById("enterUniverseBtn").addEventListener("click", () => {
    curtain.classList.add("is-hidden");
    MusicEngine.playTrack("intro");
  });

  /* ------------------------------------------------------------------------
     4. HERO & EARTH COPY
     ------------------------------------------------------------------------ */
  document.getElementById("heroSubtitle").textContent = DATA.entrance.subtitle;
  document.getElementById("earthHeading").innerHTML =
    `Tap the Earth to see what <span class="gradient-text">my world</span> looks like, baby`;
  document.getElementById("earthSubtext").textContent = DATA.earthSection.subtext;

  /* ------------------------------------------------------------------------
     5. TIMELINE RENDER
     ------------------------------------------------------------------------ */
  const timelineContainer = document.getElementById("timelineContainer");
  timelineContainer.innerHTML = DATA.timeline
    .map(
      (item) => `
      <article class="timeline-item">
        <span class="timeline-date">${item.icon} ${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>`
    )
    .join("");

  /* ------------------------------------------------------------------------
     6. INTERACTIVE HEART CONSTELLATION
     ------------------------------------------------------------------------ */
  const skyStars = document.getElementById("skyStars");
  const starTag = document.getElementById("starTag");
  const starTitle = document.getElementById("starTitle");
  const starMessage = document.getElementById("starMessage");
  const starCount = document.getElementById("starCount");
  const starTotal = document.getElementById("starTotal");
  const starProgressFill = document.getElementById("starProgressFill");
  const discoveredIds = new Set();

  starTotal.textContent = String(DATA.constellationReasons.length);

  DATA.constellationReasons.forEach((reason) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "star-node";
    btn.style.left = `${reason.x}%`;
    btn.style.top = `${reason.y}%`;
    btn.setAttribute("aria-label", `Star ${reason.id}: ${reason.label}`);

    btn.addEventListener("click", () => {
      document.querySelectorAll(".star-node.is-active").forEach((n) => n.classList.remove("is-active"));
      btn.classList.add("is-active", "is-discovered");
      discoveredIds.add(reason.id);

      starTag.textContent = `✦ STAR ${reason.id} OF ${DATA.constellationReasons.length}`;
      starTitle.textContent = reason.label;
      starMessage.textContent = reason.message;

      const count = discoveredIds.size;
      starCount.textContent = String(count);
      starProgressFill.style.width = `${(count / DATA.constellationReasons.length) * 100}%`;
      MusicEngine.playTone(659.25 + reason.id * 28, 0.55, 0.035, "sine");
    });

    skyStars.appendChild(btn);
  });

  /* ------------------------------------------------------------------------
     7. SHARED PHOTO ELEMENT WITH GRACEFUL CELESTIAL FALLBACK
     ------------------------------------------------------------------------ */
  function createPhotoNode(item, index, options = {}) {
    const useAmbientFrame = options.ambient !== false;
    const wrapper = document.createElement("div");
    wrapper.className = useAmbientFrame ? "photo-frame-inner" : "";
    wrapper.style.width = "100%";
    wrapper.style.height = "100%";

    let blurImg = null;
    if (useAmbientFrame) {
      blurImg = document.createElement("img");
      blurImg.src = item.src;
      blurImg.alt = "";
      blurImg.className = "photo-blur-bg";
      blurImg.setAttribute("aria-hidden", "true");
      wrapper.appendChild(blurImg);
    }

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.title || `Memory ${index + 1}`;
    img.loading = "lazy";
    if (useAmbientFrame) {
      img.className = "photo-main";
    }

    img.addEventListener("error", () => {
      wrapper.innerHTML = `
        <div class="photo-fallback">
          <span>✦</span>
          <strong>${escapeHtml(item.title || "My Baby")}</strong>
          <small>${escapeHtml(item.date || "My World ✦")}</small>
        </div>
      `;
    });

    wrapper.appendChild(img);
    return wrapper;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     8. MEMORY LANE (FLIPPABLE POLAROIDS + FILTER + LOCAL PREVIEW)
     ------------------------------------------------------------------------ */
  const polaroidGrid = document.getElementById("polaroidGrid");
  const memoryCountBadge = document.getElementById("memoryCountBadge");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const showAllBtn = document.getElementById("showAllBtn");

  function renderPolaroids() {
    const filtered =
      activeFilter === "all"
        ? memories
        : memories.filter((m) => m.category === activeFilter);

    const slice = filtered.slice(0, visibleCount);
    polaroidGrid.innerHTML = "";

    slice.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "polaroid-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${item.title} — tap to flip for memory note`);

      const inner = document.createElement("div");
      inner.className = "polaroid-inner";

      const front = document.createElement("div");
      front.className = "polaroid-face";
      const media = document.createElement("div");
      media.className = "polaroid-media";
      media.appendChild(createPhotoNode(item, idx));
      const hint = document.createElement("span");
      hint.className = "flip-hint";
      hint.textContent = "TAP TO FLIP ↻";
      media.appendChild(hint);

      const meta = document.createElement("div");
      meta.className = "polaroid-meta";
      const metaText = document.createElement("div");
      metaText.className = "polaroid-meta-text";
      metaText.innerHTML = `<strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.date)}</span>`;

      const replaceLabel = document.createElement("label");
      replaceLabel.className = "replace-photo-btn";
      replaceLabel.title = "Replace this photo";
      replaceLabel.textContent = "↻ Replace";
      const replaceInput = document.createElement("input");
      replaceInput.type = "file";
      replaceInput.accept = "image/*";
      replaceInput.hidden = true;
      replaceLabel.appendChild(replaceInput);

      // Prevent clicking Replace from flipping the Polaroid card
      replaceLabel.addEventListener("click", (e) => e.stopPropagation());
      replaceInput.addEventListener("click", (e) => e.stopPropagation());
      replaceInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file || !file.type.startsWith("image/")) return;
        item.src = URL.createObjectURL(file);
        renderPolaroids();
        renderEarthOrbitPhotos();
        buildMarquee();
        if (!earthModal.hidden && memories[spotIndex] === item) {
          showSpotlight(spotIndex);
        }
      });

      meta.append(metaText, replaceLabel);
      front.append(media, meta);

      const back = document.createElement("div");
      back.className = "polaroid-face polaroid-back";
      back.innerHTML = `
        <span class="back-date">${escapeHtml(item.date)}</span>
        <p>"${escapeHtml(item.note)}"</p>
        <small>Tap again to flip back</small>
      `;

      inner.append(front, back);
      card.appendChild(inner);

      const toggleFlip = () => card.classList.toggle("is-flipped");
      card.addEventListener("click", toggleFlip);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });

      polaroidGrid.appendChild(card);
    });

    const showing = slice.length;
    memoryCountBadge.textContent = `Showing ${showing} of ${filtered.length} memories`;
    loadMoreWrap.hidden = filtered.length <= visibleCount;
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      activeFilter = pill.dataset.filter;
      visibleCount = 12;
      renderPolaroids();
    });
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleCount += 12;
    renderPolaroids();
  });

  showAllBtn.addEventListener("click", () => {
    visibleCount = memories.length + 1000;
    renderPolaroids();
  });

  const sweetCaptions = [
    "My Baby",
    "My Favorite Smile",
    "Pure Happiness",
    "My Whole World",
    "Always You",
    "Forever Mine",
    "Sweetest Moment",
    "My Sunshine",
  ];

  function handleLocalFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const added = files.map((file, i) => ({
      src: URL.createObjectURL(file),
      title: sweetCaptions[i % sweetCaptions.length],
      date: "For Misteey",
      category: "misteey",
      note: "Every frame with you is my favorite, baby.",
    }));
    memories = [...added, ...memories];
    renderPolaroids();
    renderEarthOrbitPhotos();
    buildMarquee();
    if (!earthModal.hidden) {
      showSpotlight(0);
    }
  }

  document.getElementById("localPhotoInput").addEventListener("change", (e) => {
    handleLocalFiles(e.target.files);
    e.target.value = "";
  });
  document.getElementById("modalPhotoInput").addEventListener("change", (e) => {
    handleLocalFiles(e.target.files);
    e.target.value = "";
  });
  document.getElementById("replaceSpotlightInput").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !file.type.startsWith("image/") || !memories[spotIndex]) return;
    memories[spotIndex].src = URL.createObjectURL(file);
    renderPolaroids();
    renderEarthOrbitPhotos();
    buildMarquee();
    showSpotlight(spotIndex);
    e.target.value = "";
  });

  renderPolaroids();

  /* ------------------------------------------------------------------------
     8B. ORBITING PHOTO RING AROUND "MY WORLD" EARTH
     ------------------------------------------------------------------------ */
  const earthOrbitPhotos = document.getElementById("earthOrbitPhotos");
  function renderEarthOrbitPhotos() {
    if (!earthOrbitPhotos) return;
    earthOrbitPhotos.innerHTML = "";
    const ringItems = memories.slice(0, 8);
    const step = ringItems.length ? 360 / ringItems.length : 45;
    const fallbackIcons = ["♥", "✦", "♡", "✧"];

    ringItems.forEach((item, idx) => {
      const node = document.createElement("div");
      node.className = "orbit-photo-node";
      node.style.setProperty("--orbit-deg", `${idx * step}deg`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      img.addEventListener("error", () => {
        node.innerHTML = `<span>${fallbackIcons[idx % fallbackIcons.length]}</span>`;
      });
      node.appendChild(img);
      earthOrbitPhotos.appendChild(node);
    });
  }
  renderEarthOrbitPhotos();

  /* ------------------------------------------------------------------------
     9. "MY WORLD" EARTH MODAL & INFINITE PHOTO LOOP + SONG 2 CROSSFADE
     ------------------------------------------------------------------------ */
  const earthTrigger = document.getElementById("earthTrigger");
  const earthModal = document.getElementById("earthModal");
  const earthModalBackdrop = document.getElementById("earthModalBackdrop");
  const closeEarthModal = document.getElementById("closeEarthModal");
  const openLoopFromMemories = document.getElementById("openLoopFromMemories");
  const spotlightMedia = document.getElementById("spotlightMedia");
  const spotCounter = document.getElementById("spotCounter");
  const spotTitle = document.getElementById("spotTitle");
  const spotNote = document.getElementById("spotNote");
  const marqueeTrack = document.getElementById("marqueeTrack");
  const loopPlayPauseBtn = document.getElementById("loopPlayPauseBtn");
  const loopSpeedBtn = document.getElementById("loopSpeedBtn");

  let spotIndex = 0;
  let loopTimer = null;
  let isLoopPaused = false;
  let isFastSpeed = false;
  let wasPlayingBeforeEarth = false;

  document.getElementById("earthLoopTitle").textContent = DATA.earthSection.loopTitle;
  document.getElementById("earthLoopSubtitle").textContent = DATA.earthSection.loopSubtitle;

  function showSpotlight(index) {
    if (!memories.length) return;
    spotIndex = ((index % memories.length) + memories.length) % memories.length;
    const item = memories[spotIndex];
    spotlightMedia.innerHTML = "";
    spotlightMedia.appendChild(createPhotoNode(item, spotIndex));
    spotCounter.textContent = `${spotIndex + 1} / ${memories.length}  •  ${item.date}`;
    spotTitle.textContent = item.title;
    spotNote.textContent = item.note;

    document.querySelectorAll(".marquee-thumb").forEach((thumb) => {
      thumb.classList.toggle("is-active", Number(thumb.dataset.idx) === spotIndex);
    });
  }

  function buildMarquee() {
    marqueeTrack.innerHTML = "";
    // Cap marquee DOM strip at 40 thumbs for smooth 60fps even with 200+ photos,
    // while the Spotlight slideshow above cycles through ALL photos!
    const marqueeItems = memories.slice(0, 40);
    const baseSeconds = Math.max(22, marqueeItems.length * 2.4);
    marqueeTrack.style.animationDuration = `${isFastSpeed ? baseSeconds * 0.55 : baseSeconds}s`;

    // Duplicate list twice for seamless infinite CSS marquee scrolling
    const doubled = [...marqueeItems, ...marqueeItems];
    doubled.forEach((item, i) => {
      const realIdx = i % marqueeItems.length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "marquee-thumb";
      btn.dataset.idx = String(realIdx);
      btn.setAttribute("aria-label", `Jump to ${item.title}`);
      btn.appendChild(createPhotoNode(item, realIdx, { ambient: false }));
      btn.addEventListener("click", () => {
        showSpotlight(realIdx);
        restartSpotlightTimer();
      });
      marqueeTrack.appendChild(btn);
    });
  }

  function restartSpotlightTimer() {
    if (loopTimer) clearInterval(loopTimer);
    if (isLoopPaused || earthModal.hidden) return;
    const delay = isFastSpeed ? 2600 : 4400;
    loopTimer = setInterval(() => {
      showSpotlight(spotIndex + 1);
    }, delay);
  }

  function openEarthWorld() {
    wasPlayingBeforeEarth = MusicEngine.isPlaying;
    earthModal.hidden = false;
    document.body.style.overflow = "hidden";
    buildMarquee();
    showSpotlight(spotIndex);
    restartSpotlightTimer();
    // Play Song 2 ("My World Theme") whenever she clicks Earth!
    MusicEngine.playTrack("earth");
  }

  function closeEarthWorld() {
    earthModal.hidden = true;
    document.body.style.overflow = "";
    if (loopTimer) clearInterval(loopTimer);
    // Crossfade back to Song 1 if music was active
    if (wasPlayingBeforeEarth || MusicEngine.isPlaying) {
      MusicEngine.playTrack("intro");
    }
  }

  earthTrigger.addEventListener("click", openEarthWorld);
  openLoopFromMemories.addEventListener("click", openEarthWorld);
  closeEarthModal.addEventListener("click", closeEarthWorld);
  earthModalBackdrop.addEventListener("click", closeEarthWorld);

  document.getElementById("spotPrev").addEventListener("click", () => {
    showSpotlight(spotIndex - 1);
    restartSpotlightTimer();
  });
  document.getElementById("spotNext").addEventListener("click", () => {
    showSpotlight(spotIndex + 1);
    restartSpotlightTimer();
  });

  loopPlayPauseBtn.addEventListener("click", () => {
    isLoopPaused = !isLoopPaused;
    earthModal.classList.toggle("is-paused", isLoopPaused);
    loopPlayPauseBtn.textContent = isLoopPaused ? "Resume Loop" : "Pause Loop";
    if (isLoopPaused) {
      if (loopTimer) clearInterval(loopTimer);
    } else {
      restartSpotlightTimer();
    }
  });

  loopSpeedBtn.addEventListener("click", () => {
    isFastSpeed = !isFastSpeed;
    earthModal.classList.toggle("is-fast", isFastSpeed);
    loopSpeedBtn.textContent = isFastSpeed ? "Speed: Lively" : "Speed: Dreamy";
    buildMarquee();
    restartSpotlightTimer();
  });

  document.getElementById("shuffleLoopBtn").addEventListener("click", () => {
    for (let i = memories.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [memories[i], memories[j]] = [memories[j], memories[i]];
    }
    buildMarquee();
    showSpotlight(0);
    restartSpotlightTimer();
  });

  /* ------------------------------------------------------------------------
     10. WAX-SEALED LOVE LETTER
     ------------------------------------------------------------------------ */
  const envelopeFront = document.getElementById("envelopeFront");
  const letterPaper = document.getElementById("letterPaper");

  document.getElementById("envelopeDateLabel").textContent = DATA.letter.dateLabel;
  document.getElementById("letterDate").textContent = DATA.letter.dateLabel;
  document.getElementById("letterSalutation").textContent = DATA.letter.salutation;
  document.getElementById("letterBody").innerHTML = DATA.letter.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  document.getElementById("letterSignoff").textContent = DATA.letter.signoff;
  document.getElementById("letterSignature").textContent = DATA.yourName;
  document.getElementById("letterPs").textContent = DATA.letter.ps;

  document.getElementById("waxSealBtn").addEventListener("click", () => {
    envelopeFront.hidden = true;
    letterPaper.hidden = false;
    MusicEngine.playTone(587.33, 0.8, 0.04, "triangle");
  });

  document.getElementById("closeLetterBtn").addEventListener("click", () => {
    letterPaper.hidden = true;
    envelopeFront.hidden = false;
  });

  /* ------------------------------------------------------------------------
     11. INTERACTIVE BIRTHDAY CAKE & FLOATING WISH SKY
     ------------------------------------------------------------------------ */
  const candles = Array.from(document.querySelectorAll(".candle"));
  const blowAllBtn = document.getElementById("blowAllBtn");
  const relightBtn = document.getElementById("relightBtn");
  const wishBox = document.getElementById("wishBox");
  const wishForm = document.getElementById("wishForm");
  const wishInput = document.getElementById("wishInput");
  const sentWishes = document.getElementById("sentWishes");
  let celebratedCake = false;

  function blowOutCandle(candle) {
    if (!candle.classList.contains("is-lit")) return;
    candle.classList.remove("is-lit");
    candle.classList.add("just-blown");
    MusicEngine.playTone(520 + Math.random() * 140, 0.35, 0.03, "sine");

    const anyLit = candles.some((c) => c.classList.contains("is-lit"));
    if (!anyLit) {
      blowAllBtn.hidden = true;
      relightBtn.hidden = false;
      wishBox.hidden = false;
      if (!celebratedCake) {
        celebratedCake = true;
        launchStarConfetti(42);
        playBirthdayChime();
      }
    }
  }

  function playBirthdayChime() {
    const notes = [523.25, 523.25, 587.33, 523.25, 698.46, 659.25];
    notes.forEach((n, idx) => {
      setTimeout(() => MusicEngine.playTone(n, 0.55, 0.045, "triangle"), idx * 210);
    });
  }

  candles.forEach((c) => {
    c.addEventListener("click", () => blowOutCandle(c));
  });

  blowAllBtn.addEventListener("click", () => {
    candles.forEach((c, idx) => {
      setTimeout(() => blowOutCandle(c), idx * 130);
    });
  });

  relightBtn.addEventListener("click", () => {
    candles.forEach((c) => {
      c.classList.remove("just-blown");
      c.classList.add("is-lit");
    });
    celebratedCake = false;
    blowAllBtn.hidden = false;
    relightBtn.hidden = true;
  });

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = wishInput.value.trim();
    if (!text) return;
    const pill = document.createElement("span");
    pill.className = "wish-star-pill";
    pill.textContent = `✦ "${text}"`;
    sentWishes.appendChild(pill);
    wishInput.value = "";
    launchStarConfetti(22);
    spawnShootingStar();
  });

  /* ------------------------------------------------------------------------
     12. "OPEN WHEN..." CAPSULES & REDEEMABLE COUPONS
     ------------------------------------------------------------------------ */
  const capsulesGrid = document.getElementById("capsulesGrid");
  const capsuleModal = document.getElementById("capsuleModal");
  const closeCapsuleModal = document.getElementById("closeCapsuleModal");
  const capsuleBackdrop = document.getElementById("capsuleBackdrop");

  capsulesGrid.innerHTML = DATA.capsules
    .map(
      (c) => `
      <button class="capsule-card" type="button" data-capsule="${c.id}">
        <span class="capsule-card-icon">${c.icon}</span>
        <small>${c.tag}</small>
        <h3>${escapeHtml(c.title)}</h3>
        <span>Tap to open ↗</span>
      </button>`
    )
    .join("");

  capsulesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-capsule]");
    if (!btn) return;
    const item = DATA.capsules.find((c) => c.id === btn.dataset.capsule);
    if (!item) return;
    document.getElementById("capsuleModalIcon").textContent = item.icon;
    document.getElementById("capsuleModalTag").textContent = item.tag;
    document.getElementById("capsuleModalTitle").textContent = item.title;
    document.getElementById("capsuleModalMessage").textContent = item.message;
    capsuleModal.hidden = false;
    MusicEngine.playTone(740, 0.55, 0.035, "sine");
  });

  function hideCapsuleModal() {
    capsuleModal.hidden = true;
  }
  closeCapsuleModal.addEventListener("click", hideCapsuleModal);
  capsuleBackdrop.addEventListener("click", hideCapsuleModal);

  // Coupons reset fresh on every website load/refresh
  try {
    localStorage.removeItem("misteey_claimed_coupons_v1");
  } catch {
    // Ignore storage restrictions
  }
  const claimedCoupons = new Set();

  const couponsGrid = document.getElementById("couponsGrid");
  function renderCoupons() {
    couponsGrid.innerHTML = DATA.coupons
      .map((cp) => {
        const claimed = claimedCoupons.has(cp.id);
        return `
          <button class="coupon-ticket ${claimed ? "is-claimed" : ""}" type="button" data-coupon="${cp.id}">
            <span class="coupon-code">${cp.code}</span>
            <h4>${escapeHtml(cp.title)}</h4>
            <p>${escapeHtml(cp.desc)}</p>
            <span class="coupon-status">${claimed ? "CLAIMED ♥" : "TAP TO CLAIM ✦"}</span>
          </button>`;
      })
      .join("");
  }

  couponsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-coupon]");
    if (!btn) return;
    const id = btn.dataset.coupon;
    if (!claimedCoupons.has(id)) {
      claimedCoupons.add(id);
      renderCoupons();
      launchStarConfetti(18);
      MusicEngine.playTone(880, 0.5, 0.04, "triangle");
    }
  });
  renderCoupons();

  /* ------------------------------------------------------------------------
     13. PLAYFUL TROLL ZONE & GIFT GATE (SHE HAS TO PICK THE RIGHT OPTION!)
     ------------------------------------------------------------------------ */
  function dodgeButton(btn, container, attemptCount) {
    const cRect = container.getBoundingClientRect();
    const maxX = Math.max(40, Math.min(130, cRect.width * 0.28));
    const maxY = Math.max(22, Math.min(48, cRect.height * 0.28));
    const dx = (Math.random() * 2 - 1) * maxX;
    const dy = (Math.random() * 2 - 1) * maxY;
    const scale = Math.max(0.72, 1 - attemptCount * 0.05);
    btn.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px) scale(${scale})`;
    MusicEngine.playTone(320 + Math.random() * 90, 0.14, 0.03, "triangle");
  }

  const trollTag = document.getElementById("trollTag");
  const trollScore = document.getElementById("trollScore");
  const trollQuestion = document.getElementById("trollQuestion");
  const trollTease = document.getElementById("trollTease");
  const trollArena = document.getElementById("trollArena");
  const trollRightBtn = document.getElementById("trollRightBtn");
  const trollWrongBtn = document.getElementById("trollWrongBtn");
  const trollDone = document.getElementById("trollDone");
  const replayTrollBtn = document.getElementById("replayTrollBtn");

  let trollIdx = 0;
  let dodgeAttempts = 0;

  function renderTrollStep() {
    const list = DATA.trollChallenges || [];
    if (trollIdx >= list.length) {
      trollArena.hidden = true;
      trollQuestion.hidden = true;
      trollTease.hidden = true;
      trollDone.hidden = false;
      trollScore.textContent = `${list.length} / ${list.length} Passed`;
      return;
    }

    const item = list[trollIdx];
    dodgeAttempts = 0;
    trollArena.hidden = false;
    trollQuestion.hidden = false;
    trollTease.hidden = false;
    trollDone.hidden = true;

    trollTag.textContent = item.tag;
    trollScore.textContent = `${trollIdx} / ${list.length} Passed`;
    trollQuestion.textContent = item.question;
    trollTease.textContent = "Choose carefully, baby...";
    trollRightBtn.textContent = item.rightText;
    trollRightBtn.style.transform = "";
    trollWrongBtn.textContent = item.wrongText;
    trollWrongBtn.style.transform = "";
  }

  function handleWrongTrollAttempt(e) {
    if (e) e.preventDefault();
    const list = DATA.trollChallenges || [];
    const item = list[trollIdx];
    if (!item) return;

    dodgeAttempts += 1;
    dodgeButton(trollWrongBtn, trollArena, dodgeAttempts);
    const tease = item.teases[(dodgeAttempts - 1) % item.teases.length];
    trollTease.textContent = tease;
    const grow = Math.min(1.22, 1 + dodgeAttempts * 0.04);
    trollRightBtn.style.transform = `scale(${grow})`;
  }

  trollWrongBtn.addEventListener("mouseenter", handleWrongTrollAttempt);
  trollWrongBtn.addEventListener("pointerdown", handleWrongTrollAttempt);
  trollWrongBtn.addEventListener("click", handleWrongTrollAttempt);

  trollRightBtn.addEventListener("click", () => {
    const list = DATA.trollChallenges || [];
    const item = list[trollIdx];
    if (item) {
      trollTease.textContent = item.winText;
    }
    launchStarConfetti(20);
    MusicEngine.playTone(880, 0.45, 0.04, "sine");
    trollIdx += 1;
    setTimeout(renderTrollStep, 850);
  });

  replayTrollBtn.addEventListener("click", () => {
    trollIdx = 0;
    renderTrollStep();
  });

  renderTrollStep();

  /* ------------------------------------------------------------------------
     14. FINALE SURPRISE GATE & STARLIGHT CONFETTI
     ------------------------------------------------------------------------ */
  const giftGate = document.getElementById("giftGate");
  const giftGateMsg = document.getElementById("giftGateMsg");
  const giftGateActions = document.getElementById("giftGateActions");
  const giftYesBtn = document.getElementById("giftYesBtn");
  const giftNoBtn = document.getElementById("giftNoBtn");
  const giftButton = document.getElementById("giftButton");
  const finalCard = document.getElementById("finalCard");
  let giftNoAttempts = 0;

  const giftNoTeases = [
    "Nice try, buddhu — you're getting spoiled today! 🎁",
    "Nope! 'No' isn't allowed on your birthday, baby 😏",
    "Haha, you literally have to say yes! 💕",
  ];

  function dodgeGiftNo(e) {
    if (e) e.preventDefault();
    giftNoAttempts += 1;
    dodgeButton(giftNoBtn, giftGateActions, giftNoAttempts);
    giftGateMsg.textContent = giftNoTeases[(giftNoAttempts - 1) % giftNoTeases.length];
  }

  giftNoBtn.addEventListener("mouseenter", dodgeGiftNo);
  giftNoBtn.addEventListener("pointerdown", dodgeGiftNo);
  giftNoBtn.addEventListener("click", dodgeGiftNo);

  giftYesBtn.addEventListener("click", () => {
    giftGate.hidden = true;
    giftButton.hidden = false;
    MusicEngine.playTone(783.99, 0.5, 0.04, "triangle");
  });

  document.getElementById("finalHeading").textContent = DATA.finalSurprise.heading;
  document.getElementById("finalBody").textContent = DATA.finalSurprise.body;
  document.getElementById("finalPs").textContent = DATA.finalSurprise.ps;

  giftButton.addEventListener("click", () => {
    finalCard.hidden = false;
    giftButton.setAttribute("aria-expanded", "true");
    giftButton.querySelector(".gift-cta").textContent = "UNWRAPPED WITH LOVE ♥";
    finalCard.scrollIntoView({ behavior: "smooth", block: "center" });
    launchStarConfetti(50);
    playBirthdayChime();
  });

  /* ------------------------------------------------------------------------
     15. LOVE-O-METER, EMERGENCY CUTE-BABY BUTTON, PROMISES & BIRTHDAY AGREEMENT
     ------------------------------------------------------------------------ */
  const loveMeterBtn = document.getElementById("loveMeterBtn");
  const meterFill = document.getElementById("meterFill");
  const meterPercent = document.getElementById("meterPercent");
  const meterResult = document.getElementById("meterResult");
  let meterRunning = false;

  loveMeterBtn.addEventListener("click", () => {
    if (meterRunning) return;
    meterRunning = true;
    let pct = 0;
    meterResult.textContent = "Scanning heartbeats, thoughts, and obsession levels...";
    const timer = setInterval(() => {
      pct += 13;
      if (pct < 100) {
        meterFill.style.width = `${pct}%`;
        meterPercent.textContent = `${pct}%`;
      } else {
        clearInterval(timer);
        meterFill.style.width = "100%";
        meterPercent.textContent = "9999% — SYSTEM OVERFLOW 💥💖";
        meterResult.textContent =
          "WARNING: Love levels broke the scale! Side effects include missing you every 4 seconds and wanting to spoil my baby forever.";
        launchStarConfetti(28);
        MusicEngine.playTone(987.77, 0.65, 0.04, "triangle");
        meterRunning = false;
      }
    }, 85);
  });

  const emergencyCuteBtn = document.getElementById("emergencyCuteBtn");
  const emergencyReadout = document.getElementById("emergencyReadout");
  let emergencyIdx = 0;
  emergencyCuteBtn.addEventListener("click", () => {
    const notes = DATA.emergencyNotes || [];
    if (!notes.length) return;
    emergencyReadout.textContent = notes[emergencyIdx % notes.length];
    emergencyIdx += 1;
    launchStarConfetti(16);
    MusicEngine.playTone(783.99, 0.4, 0.04, "sine");
  });

  // Render Romantic Promises
  const promisesGrid = document.getElementById("promisesGrid");
  promisesGrid.innerHTML = (DATA.promises || [])
    .map(
      (p) => `
      <article class="promise-card">
        <span class="promise-icon">${p.icon}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.text)}</p>
      </article>`
    )
    .join("");

  // Birthday Agreement Contract
  const contractClauses = document.getElementById("contractClauses");
  const contractStatus = document.getElementById("contractStatus");
  const contractActions = document.getElementById("contractActions");
  const signContractBtn = document.getElementById("signContractBtn");
  const refuseContractBtn = document.getElementById("refuseContractBtn");
  const contractStamp = document.getElementById("contractStamp");
  let refuseAttempts = 0;

  contractClauses.innerHTML = (DATA.contractClauses || [])
    .map(
      (clause) => `
      <label class="clause-item">
        <input type="checkbox" checked>
        <span>${escapeHtml(clause)}</span>
      </label>`
    )
    .join("");

  function dodgeContractRefuse(e) {
    if (e) e.preventDefault();
    refuseAttempts += 1;
    dodgeButton(refuseContractBtn, contractActions, refuseAttempts);
    const lines = [
      "Nice try, buddhu! Refusing is strictly illegal today 😏",
      "Haha nope, you have to sign it, baby! 📜",
      "Still trying to refuse? Just hit 'Sign & Accept' ♥",
    ];
    contractStatus.textContent = lines[(refuseAttempts - 1) % lines.length];
  }

  refuseContractBtn.addEventListener("mouseenter", dodgeContractRefuse);
  refuseContractBtn.addEventListener("pointerdown", dodgeContractRefuse);
  refuseContractBtn.addEventListener("click", dodgeContractRefuse);

  signContractBtn.addEventListener("click", () => {
    const boxes = Array.from(contractClauses.querySelectorAll("input[type='checkbox']"));
    boxes.forEach((b) => {
      b.checked = true;
    });
    contractActions.hidden = true;
    contractStamp.hidden = false;
    contractStatus.textContent = "Signed, sealed, and locked in forever! I love you endlessly, baby. 💖";
    launchStarConfetti(42);
    playBirthdayChime();
  });

  function launchStarConfetti(count = 32, customSymbols = null) {
    const symbols = customSymbols || ["✦", "♡", "✧", "★", "·"];
    const colors = ["#ffe2bd", "#f6a8d7", "#c7a7ff", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.textContent = symbols[i % symbols.length];
      piece.style.cssText = `
        position: fixed;
        z-index: 120;
        left: ${Math.random() * 100}vw;
        top: -24px;
        color: ${colors[i % colors.length]};
        font-size: ${12 + Math.random() * 16}px;
        pointer-events: none;
        transition: transform ${2.1 + Math.random() * 2}s linear, opacity 2.6s ease;
      `;
      document.body.appendChild(piece);
      requestAnimationFrame(() => {
        piece.style.transform = `translate(${(Math.random() - 0.5) * 200}px, ${window.innerHeight + 90}px) rotate(${Math.random() * 540}deg)`;
        piece.style.opacity = "0";
      });
      setTimeout(() => piece.remove(), 4400);
    }
  }

  /* ------------------------------------------------------------------------
     16. "CATCH MY KISSES" 20-SECOND MINI-GAME
     ------------------------------------------------------------------------ */
  const kissCanvas = document.getElementById("kissCanvas");
  const kissCtx = kissCanvas.getContext("2d");
  const kissScoreEl = document.getElementById("kissScore");
  const kissTimerEl = document.getElementById("kissTimer");
  const kissStatusEl = document.getElementById("kissStatus");
  const kissStartBtn = document.getElementById("kissStartBtn");

  const kissState = {
    running: false,
    score: 0,
    timeLeft: 20,
    catcherX: kissCanvas.width / 2,
    items: [],
    popups: [],
    rafId: null,
    timerId: null,
    spawnTick: 0,
  };

  function drawKissIdle() {
    kissCtx.clearRect(0, 0, kissCanvas.width, kissCanvas.height);
    kissCtx.fillStyle = "rgba(255, 226, 189, 0.9)";
    kissCtx.font = "600 22px 'Cormorant Garamond', Georgia, serif";
    kissCtx.textAlign = "center";
    kissCtx.fillText("Tap 'Start 20s Game' & catch every kiss, baby! 💋", kissCanvas.width / 2, kissCanvas.height / 2);
  }
  drawKissIdle();

  function updateCatcherPos(clientX) {
    const rect = kissCanvas.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * kissCanvas.width;
    kissState.catcherX = Math.max(48, Math.min(kissCanvas.width - 48, relX));
  }

  kissCanvas.addEventListener("mousemove", (e) => {
    if (kissState.running) updateCatcherPos(e.clientX);
  });
  kissCanvas.addEventListener("pointermove", (e) => {
    if (kissState.running) updateCatcherPos(e.clientX);
  });
  kissCanvas.addEventListener(
    "touchmove",
    (e) => {
      if (kissState.running && e.touches[0]) {
        e.preventDefault();
        updateCatcherPos(e.touches[0].clientX);
      }
    },
    { passive: false }
  );

  function spawnKissDrop() {
    const roll = Math.random();
    let drop;
    if (roll < 0.34) {
      drop = { icon: "💋", pts: 2, isBad: false, speed: 3.1 + Math.random() * 1.6 };
    } else if (roll < 0.68) {
      drop = { icon: "💖", pts: 1, isBad: false, speed: 2.7 + Math.random() * 1.4 };
    } else if (roll < 0.78) {
      drop = { icon: "🌟", pts: 5, isBad: false, speed: 4.1 + Math.random() * 1.2 };
    } else {
      const bads = [
        { icon: "📚", msg: "Ew, homework! Dodge that, baby! 😂" },
        { icon: "⏰", msg: "No 8 AM alarms on your birthday, buddhu!" },
        { icon: "😤", msg: "Fake attitude blocked! Keep catching kisses 😏" },
      ];
      const pick = bads[Math.floor(Math.random() * bads.length)];
      drop = { icon: pick.icon, pts: -1, isBad: true, msg: pick.msg, speed: 3.0 + Math.random() * 1.6 };
    }
    kissState.items.push({
      ...drop,
      x: 34 + Math.random() * (kissCanvas.width - 68),
      y: -24,
    });
  }

  function stepKissGame() {
    if (!kissState.running) return;
    kissCtx.clearRect(0, 0, kissCanvas.width, kissCanvas.height);

    kissState.spawnTick += 1;
    if (kissState.spawnTick % 20 === 0) {
      spawnKissDrop();
    }

    const catcherY = kissCanvas.height - 34;
    const catcherW = 92;

    // Draw glowing crescent-moon catcher
    kissCtx.save();
    kissCtx.fillStyle = "rgba(246, 168, 215, 0.24)";
    kissCtx.strokeStyle = "#ffe2bd";
    kissCtx.lineWidth = 2.5;
    kissCtx.beginPath();
    kissCtx.roundRect(kissState.catcherX - catcherW / 2, catcherY - 14, catcherW, 28, 14);
    kissCtx.fill();
    kissCtx.stroke();
    kissCtx.font = "18px sans-serif";
    kissCtx.textAlign = "center";
    kissCtx.textBaseline = "middle";
    kissCtx.fillText("🌙 ♡ 🌙", kissState.catcherX, catcherY);
    kissCtx.restore();

    kissState.items = kissState.items.filter((it) => {
      it.y += it.speed;
      kissCtx.font = "28px sans-serif";
      kissCtx.textAlign = "center";
      kissCtx.textBaseline = "middle";
      kissCtx.fillText(it.icon, it.x, it.y);

      const caught =
        it.y >= catcherY - 22 &&
        it.y <= catcherY + 20 &&
        Math.abs(it.x - kissState.catcherX) <= catcherW / 2 + 12;

      if (caught) {
        kissState.score = Math.max(0, kissState.score + it.pts);
        kissScoreEl.textContent = String(kissState.score);
        if (it.isBad) {
          kissStatusEl.textContent = it.msg;
          MusicEngine.playTone(260, 0.18, 0.03, "triangle");
        } else {
          kissStatusEl.textContent =
            it.pts >= 5 ? "🌟 BONUS +5 KISSES! Nice catch, baby!" : "💋 Kiss caught! Keep going!";
          MusicEngine.playTone(720 + Math.random() * 200, 0.2, 0.03, "sine");
        }
        kissState.popups.push({
          text: it.pts > 0 ? `+${it.pts}` : `${it.pts}`,
          x: it.x,
          y: catcherY - 24,
          life: 1,
          good: !it.isBad,
        });
        return false;
      }

      return it.y < kissCanvas.height + 30;
    });

    kissState.popups = kissState.popups.filter((p) => {
      p.y -= 1.2;
      p.life -= 0.04;
      if (p.life <= 0) return false;
      kissCtx.globalAlpha = p.life;
      kissCtx.fillStyle = p.good ? "#ffe2bd" : "#ff84a8";
      kissCtx.font = "700 18px 'Plus Jakarta Sans', sans-serif";
      kissCtx.fillText(p.text, p.x, p.y);
      kissCtx.globalAlpha = 1;
      return true;
    });

    kissState.rafId = requestAnimationFrame(stepKissGame);
  }

  function endKissGame() {
    kissState.running = false;
    clearInterval(kissState.timerId);
    cancelAnimationFrame(kissState.rafId);
    kissStartBtn.textContent = "Play Again ✦";
    kissStatusEl.textContent = `Time's up! You caught ${kissState.score} kisses — I officially owe my baby ${kissState.score} extra kisses in real life! 💋♥`;
    launchStarConfetti(34, ["💋", "💖", "✦", "♡"]);
    playBirthdayChime();
  }

  kissStartBtn.addEventListener("click", () => {
    clearInterval(kissState.timerId);
    cancelAnimationFrame(kissState.rafId);
    kissState.running = true;
    kissState.score = 0;
    kissState.timeLeft = 20;
    kissState.items = [];
    kissState.popups = [];
    kissScoreEl.textContent = "0";
    kissTimerEl.textContent = "20s";
    kissStartBtn.textContent = "Playing...";
    kissStatusEl.textContent = "Catch the kisses, dodge the homework, baby!";

    kissState.timerId = setInterval(() => {
      kissState.timeLeft -= 1;
      kissTimerEl.textContent = `${kissState.timeLeft}s`;
      if (kissState.timeLeft <= 0) {
        endKissGame();
      }
    }, 1000);

    stepKissGame();
  });

  /* ------------------------------------------------------------------------
     17. HIDDEN SECRET BUDDHU VAULT (TAP FOOTER STAR 3 TIMES!)
     ------------------------------------------------------------------------ */
  const secretStarBtn = document.getElementById("secretStarBtn");
  const secretVaultModal = document.getElementById("secretVaultModal");
  const secretVaultBackdrop = document.getElementById("secretVaultBackdrop");
  const closeSecretVault = document.getElementById("closeSecretVault");
  const releaseKissesBtn = document.getElementById("releaseKissesBtn");
  let secretTapCount = 0;

  if (DATA.secretVault) {
    document.getElementById("secretVaultTitle").textContent = DATA.secretVault.title;
    document.getElementById("secretVaultBody").textContent = DATA.secretVault.body;
  }

  secretStarBtn.addEventListener("click", () => {
    secretTapCount += 1;
    MusicEngine.playTone(640 + secretTapCount * 110, 0.25, 0.03, "sine");
    if (secretTapCount >= 3) {
      secretTapCount = 0;
      secretVaultModal.hidden = false;
      launchStarConfetti(30, ["💋", "💖", "✦"]);
    }
  });

  function hideSecretVault() {
    secretVaultModal.hidden = true;
  }
  closeSecretVault.addEventListener("click", hideSecretVault);
  secretVaultBackdrop.addEventListener("click", hideSecretVault);

  releaseKissesBtn.addEventListener("click", () => {
    launchStarConfetti(80, ["💋", "💖", "♥", "✨"]);
    playBirthdayChime();
  });

  // Keyboard Escape closes open modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!earthModal.hidden) closeEarthWorld();
      if (!capsuleModal.hidden) hideCapsuleModal();
      if (!secretVaultModal.hidden) hideSecretVault();
    }
  });
})();
