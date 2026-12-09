(() => {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg || !cfg.i18n) {
    console.error("WEDDING_CONFIG.i18n not found. Ensure config.js is loaded before script.js.");
    return;
  }

  let currentLang = cfg.defaultLang || "en";
  let soundEnabled = true;

  const bgMusic = new Audio(cfg.bgMusicUrl || "Instagram%20Reel.wav");
  bgMusic.loop = true;
  bgMusic.preload = "auto";
  bgMusic.volume = 0.9;
  let musicHasStarted = false;

  function startBgMusic() {
    musicHasStarted = true;
    bgMusic.muted = !soundEnabled;
    if (!soundEnabled) return;
    bgMusic.play().catch(() => {
      // Ignore autoplay errors if blocked
    });
  }

  function stopBgMusic() {
    musicHasStarted = false;
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }

  window.addEventListener("pagehide", () => {
    bgMusic.pause();
  });

  /* --------------------------------------------------------------------------
     1. Web Audio Temple Bell & Celebration Chimes
     -------------------------------------------------------------------------- */
  function ringTempleBell() {
    if (!soundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const partials = [
        { freq: 392.0, amp: 0.16, decay: 2.8 },
        { freq: 784.0, amp: 0.09, decay: 2.2 },
        { freq: 1176.0, amp: 0.055, decay: 1.7 },
        { freq: 1620.0, amp: 0.035, decay: 1.3 },
      ];

      partials.forEach(({ freq, amp, decay }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(amp, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + decay + 0.05);
      });
    } catch {
      // Ignore autoplay restrictions
    }
  }

  function playChimeSequence(mode = "open") {
    if (!soundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const notes =
        mode === "open"
          ? [392.0, 493.88, 587.33, 783.99, 987.77]
          : [523.25, 659.25, 783.99, 1046.5];

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.05, now + idx * 0.1 + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 1.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 1.65);
      });
    } catch {
      // Ignore autoplay restrictions
    }
  }

  /* --------------------------------------------------------------------------
     2. Bilingual Hydration (English & Tamil)
     -------------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);
  const setText = (id, text) => {
    const el = $(id);
    if (el) el.textContent = text;
  };

  function renderSiblingList(containerId, items) {
    const box = $(containerId);
    if (!box) return;
    box.innerHTML = "";
    items.forEach((name) => {
      const p = document.createElement("p");
      p.className = "siblings-list-item";
      p.textContent = name;
      box.appendChild(p);
    });
  }

  function applyLanguage(lang, scratchApi) {
    currentLang = lang;
    const t = cfg.i18n[lang] || cfg.i18n.en;
    document.body.classList.toggle("lang-ta", lang === "ta");
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
    document.title = `${t.groomName} & ${t.brideName} — Temple Wedding Invitation`;

    setText("lang-toggle-label", t.langSwitchLabel);
    setText("pdf-btn-label", t.pdfBtnLabel);
    setText("pdf-modal-title", t.pdfModalTitle);
    setText("pdf-download-link", t.pdfDownloadLabel);
    setText("pdf-open-tab-link", t.pdfOpenTabLabel);
    setText("pdf-fallback-note", t.pdfFallbackText);
    const dlLink = $("pdf-download-link");
    if (dlLink) {
      dlLink.href = cfg.pdfUrl || "Wedding_pdf.pdf";
      dlLink.setAttribute("download", cfg.pdfDownloadName || "Wedding_Invitation.pdf");
    }
    const tabLink = $("pdf-open-tab-link");
    if (tabLink) tabLink.href = cfg.pdfUrl || "Wedding_pdf.pdf";
    setText("lbl-tap-hint", t.tapHint);
    setText("lbl-darshan-blessing", t.darshanBlessing);
    setText("continue-invite-btn", t.continueBtn);

    setText("cfg-city-above", t.topCity);
    setText("cfg-city-below", t.bottomCity);
    setText("pill-city-next", t.cityNext);

    setText("lbl-paternal-gp", t.paternalGrandparentsLabel);
    setText("cfg-paternal-gp", t.paternalGrandparents);
    setText("lbl-maternal-gp", t.maternalGrandparentsLabel);
    setText("cfg-maternal-gp", t.maternalGrandparents);
    setText("lbl-groom-parents", t.groomParentsLabel);
    setText("cfg-groom-parents", t.groomParents);
    setText("lbl-bride-parents", t.brideParentsLabel);
    setText("cfg-bride-parents", t.brideParents);
    setText("lbl-parents-invite", t.invitationPrelude);
    setText("pill-parents-next", t.parentsNext);

    setText("lbl-couple-kicker", t.coupleKicker);
    setText("cfg-groom-name", t.groomName);
    setText("cfg-bride-name", t.brideName);
    setText("replay-write-btn", t.replayWrite);
    setText("pill-couple-next", t.coupleNext);

    setText("cfg-wedding-day", t.weddingDay);
    setText("cfg-wedding-date", t.weddingDate);
    setText("lbl-scratch-rub", t.rubHint);
    setText("quick-reveal-btn", t.tapRevealHint);
    setText("plaque-waiting", t.waitingText);
    setText("lbl-cd-days", t.cdDays);
    setText("lbl-cd-hours", t.cdHours);
    setText("lbl-cd-mins", t.cdMins);
    setText("lbl-cd-secs", t.cdSecs);
    setText("pill-date-next", t.dateNext);

    setText("lbl-venue-title", t.venueTitle);
    setText("cfg-venue-time", t.timingLabel);
    setText("cfg-venue-temple", t.templeLabel);
    setText("lbl-venue-mahal", t.hallKicker);
    setText("cfg-venue-name", t.hallName);
    setText("btn-venue-map", t.venueMapBtn);
    const mapBtn = $("btn-venue-map");
    if (mapBtn) mapBtn.href = cfg.mapsUrl;
    setText("pill-venue-next", t.venueNext);

    setText("lbl-siblings-kicker", t.siblingsKicker);
    setText("lbl-siblings-title", t.siblingsTitle);
    setText("lbl-groom-siblings", t.groomSiblingsLabel);
    renderSiblingList("cfg-groom-siblings", t.groomSiblings);
    setText("lbl-bride-siblings", t.brideSiblingsLabel);
    renderSiblingList("cfg-bride-siblings", t.brideSiblings);
    setText("cfg-siblings-note", t.siblingsNote);
    setText("replay-btn", t.replayInvite);

    if (scratchApi) {
      scratchApi.updateLanguage(t);
    }
  }

  /* --------------------------------------------------------------------------
     3. Stage Particles (Gold Dust, Falling Rose Petals in Darshan, Sparks)
     -------------------------------------------------------------------------- */
  function setupStageParticles() {
    const stage = $("royal-stage");
    const canvas = $("particle-canvas");
    const ctx = canvas.getContext("2d");

    let width = 420;
    let height = 740;

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.round(rect.width));
      height = canvas.height = Math.max(1, Math.round(rect.height));
    }
    resize();
    window.addEventListener("resize", resize);

    const moteColors = [
      "rgba(255, 244, 198, 0.78)",
      "rgba(232, 189, 82, 0.7)",
      "rgba(255, 215, 110, 0.55)",
    ];

    const motes = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.7,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.16 - Math.random() * 0.3,
      color: moteColors[Math.floor(Math.random() * moteColors.length)],
    }));

    const petalPalette = [
      ["#e63956", "#9e112b"],
      ["#ff6b8b", "#c9304f"],
      ["#ffa62b", "#d96b08"],
      ["#fff9e6", "#dfd2aa"],
    ];

    const petals = [];
    const sparks = [];

    function spawnRosePetal(startY) {
      const pair = petalPalette[Math.floor(Math.random() * petalPalette.length)];
      petals.push({
        x: Math.random() * width,
        y: typeof startY === "number" ? startY : -16 - Math.random() * 36,
        size: 8 + Math.random() * 7,
        vy: 1.5 + Math.random() * 1.55,
        vx: (Math.random() - 0.5) * 0.75,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.032 + Math.random() * 0.03,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.07,
        flipPhase: Math.random() * Math.PI * 2,
        c1: pair[0],
        c2: pair[1],
      });
    }

    function spawnSparkBurst(normX = 0.5, normY = 0.42, count = 48) {
      const ox = normX * width;
      const oy = normY * height;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const spd = 1.4 + Math.random() * 4.5;
        sparks.push({
          x: ox,
          y: oy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 3 + Math.random() * 4.2,
          life: 1,
          decay: 0.015 + Math.random() * 0.01,
          isStar: i % 2 === 0,
          color: i % 3 === 0 ? "#fff9d6" : i % 3 === 1 ? "#ffd24d" : "#ffe08a",
        });
      }
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const scaleY = 0.45 + Math.abs(Math.cos(p.flipPhase)) * 0.55;
      ctx.scale(1, scaleY);

      const grad = ctx.createRadialGradient(-p.size * 0.2, -p.size * 0.2, 1, 0, 0, p.size);
      grad.addColorStop(0, p.c1);
      grad.addColorStop(1, p.c2);

      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.85);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.5, p.size * 0.8, p.size * 0.75, 0, p.size * 0.9);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.75, -p.size * 0.9, -p.size * 0.5, 0, -p.size * 0.85);
      ctx.shadowColor = "rgba(40, 8, 12, 0.28)";
      ctx.shadowBlur = 4;
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }

    function drawSpark(s) {
      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.translate(s.x, s.y);
      ctx.fillStyle = s.color;
      if (s.isStar) {
        ctx.beginPath();
        const r = s.size;
        const ir = r * 0.28;
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.lineTo(Math.cos(a + Math.PI / 4) * ir, Math.sin(a + Math.PI / 4) * ir);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, s.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    let tickCount = 0;

    function frame() {
      ctx.clearRect(0, 0, width, height);
      tickCount++;

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -8) m.y = height + 8;
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.color;
        ctx.fill();
      }

      const darshanActive = document.body.classList.contains("state-darshan");
      if (!darshanActive) {
        petals.length = 0;
      } else if (tickCount % 3 === 0 && petals.length < 58) {
        spawnRosePetal();
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed;
        p.flipPhase += 0.05;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.7;
        p.y += p.vy;
        p.rot += p.vRot;
        drawPetal(p);
        if (p.y > height + 24) {
          petals.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.vx *= 0.97;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        drawSpark(s);
      }

      requestAnimationFrame(frame);
    }

    frame();
    return {
      spawnSparkBurst,
      clearPetals() {
        petals.length = 0;
      },
      seedInitialPetals() {
        for (let i = 0; i < 24; i++) {
          spawnRosePetal(-20 + Math.random() * (height * 0.45));
        }
      },
    };
  }

  /* --------------------------------------------------------------------------
     4. Page 4 Countdown & Scratch Card
     -------------------------------------------------------------------------- */
  function createCountdownController() {
    const container = $("countdown-reveal");
    const waiting = $("plaque-waiting");
    const dEl = $("cd-days");
    const hEl = $("cd-hours");
    const mEl = $("cd-mins");
    const sEl = $("cd-secs");
    const target = new Date(cfg.weddingIsoDateTime).getTime();

    let intervalId = null;

    function update() {
      const diff = Math.max(0, target - Date.now());
      dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
      hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
      mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
      sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
    }

    function start() {
      waiting.hidden = true;
      container.hidden = false;
      update();
      if (!intervalId) {
        intervalId = setInterval(update, 1000);
      }
    }

    function reset() {
      clearInterval(intervalId);
      intervalId = null;
      container.hidden = true;
      waiting.hidden = false;
    }

    return { start, reset };
  }

  function setupScratchCard(particlesApi, countdownCtrl) {
    const canvas = $("scratch-canvas");
    const ctx = canvas.getContext("2d");
    const hint = $("scratch-hint");
    const heading = $("scratch-heading");
    const revealedFace = $("scratch-revealed-face");
    const quickRevealBtn = $("quick-reveal-btn");

    let isDrawing = false;
    let isRevealed = false;
    let strokeCount = 0;

    function paintGoldFoil() {
      const t = cfg.i18n[currentLang] || cfg.i18n.en;
      isRevealed = false;
      strokeCount = 0;
      canvas.classList.remove("is-cleared");
      revealedFace.classList.remove("is-sparkling");
      hint.hidden = false;
      heading.textContent = t.scratchHeading;

      const w = canvas.width;
      const h = canvas.height;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#f5e096");
      grad.addColorStop(0.28, "#d4a63a");
      grad.addColorStop(0.55, "#fff2bd");
      grad.addColorStop(0.8, "#b78321");
      grad.addColorStop(1, "#e8c563");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255, 250, 224, 0.28)";
      ctx.lineWidth = 2;
      for (let i = -h; i < w + h; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - h * 0.5, h);
        ctx.stroke();
      }

      ctx.fillStyle = "#5c3c09";
      ctx.textAlign = "center";
      ctx.font =
        currentLang === "ta"
          ? "600 14px 'Noto Sans Tamil', sans-serif"
          : "600 18px 'Cinzel', Georgia, serif";
      ctx.fillText(t.scratchTopWord, w / 2, h / 2 - 6);
      ctx.font =
        currentLang === "ta"
          ? "700 14px 'Noto Serif Tamil', serif"
          : "italic 16px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(t.scratchSubWord, w / 2, h / 2 + 18);
    }

    function getCanvasCoords(evt) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (evt.clientX - rect.left) * (canvas.width / rect.width),
        y: (evt.clientY - rect.top) * (canvas.height / rect.height),
      };
    }

    function revealDateAndStartCountdown() {
      if (isRevealed) return;
      isRevealed = true;
      const t = cfg.i18n[currentLang] || cfg.i18n.en;
      canvas.classList.add("is-cleared");
      revealedFace.classList.add("is-sparkling");
      hint.hidden = true;
      heading.textContent = t.revealedHeading;

      particlesApi.spawnSparkBurst(0.5, 0.4, 54);
      setTimeout(() => particlesApi.spawnSparkBurst(0.42, 0.38, 24), 220);
      setTimeout(() => particlesApi.spawnSparkBurst(0.58, 0.42, 24), 420);

      playChimeSequence("reveal");
      countdownCtrl.start();
    }

    function checkClearedRatio() {
      if (isRevealed) return;
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let total = 0;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const rx = cx * 0.9;
      const ry = cy * 0.9;

      for (let y = 0; y < canvas.height; y += 4) {
        for (let x = 0; x < canvas.width; x += 4) {
          if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue;
          total++;
          if (imgData[(y * canvas.width + x) * 4 + 3] < 40) cleared++;
        }
      }

      if (total > 0 && cleared / total >= 0.35) {
        revealDateAndStartCountdown();
      }
    }

    function scratchAt(evt) {
      if (!isDrawing || isRevealed) return;
      const { x, y } = getCanvasCoords(evt);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      strokeCount++;
      if (strokeCount % 6 === 0) {
        checkClearedRatio();
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e);
    });
    canvas.addEventListener("pointermove", scratchAt);
    canvas.addEventListener("pointerup", () => {
      if (!isDrawing) return;
      isDrawing = false;
      checkClearedRatio();
    });
    canvas.addEventListener("pointercancel", () => {
      isDrawing = false;
    });

    if (quickRevealBtn) {
      quickRevealBtn.addEventListener("click", revealDateAndStartCountdown);
    }

    paintGoldFoil();
    return {
      reset: paintGoldFoil,
      updateLanguage(t) {
        if (isRevealed) {
          heading.textContent = t.revealedHeading;
        } else {
          paintGoldFoil();
        }
      },
    };
  }

  /* --------------------------------------------------------------------------
     5. Page 3 Peacock Feather Quill Writing Observer
     -------------------------------------------------------------------------- */
  function setupQuillObserver(particlesApi) {
    const couplePage = $("page-couple");
    const quillStage = $("quill-stage");
    const replayWriteBtn = $("replay-write-btn");
    const scrollContainer = $("invite-scroll-container");

    let sparkleTimer = null;

    function triggerWrite() {
      clearTimeout(sparkleTimer);
      quillStage.classList.remove("is-writing");
      void quillStage.offsetWidth;
      quillStage.classList.add("is-writing");
      sparkleTimer = setTimeout(() => {
        if (document.body.classList.contains("state-invite")) {
          particlesApi.spawnSparkBurst(0.5, 0.48, 22);
        }
      }, 3900);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && document.body.classList.contains("state-invite")) {
            triggerWrite();
          }
        }
      },
      { root: scrollContainer, threshold: 0.55 }
    );

    if (couplePage && observer) observer.observe(couplePage);
    if (replayWriteBtn) replayWriteBtn.addEventListener("click", triggerWrite);

    return { triggerWrite };
  }

  /* --------------------------------------------------------------------------
     6. Full Ceremonial Choreography:
        Envelope (KA) -> Temple Doors Open Fast -> Slower Zoom -> God Morph
        -> After 5s of God Pic -> Teppakolam City Page (Dotted Line -> Joining Hands)
     -------------------------------------------------------------------------- */
  function setupChoreography(particlesApi, scratchApi, countdownCtrl, quillCtrl) {
    const kaSealBtn = $("kaSealBtn");
    const continueBtn = $("continue-invite-btn");
    const replayBtn = $("replay-btn");
    const langBtn = $("lang-toggle-btn");
    const envelopeCurtain = $("envelopeCurtain");
    const gopuramCamera = $("gopuramCamera");
    const sanctumReveal = $("sanctumReveal");
    const inviteScene = $("scene-invite");
    const scrollContainer = $("invite-scroll-container");
    const soundBtn = $("sound-toggle-btn");
    const iconOn = $("sound-icon-on");
    const iconOff = $("sound-icon-off");

    let timers = [];
    let isRunning = false;

    const clearTimers = () => {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    };

    const schedule = (fn, ms) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
    };

    function showInviteScene() {
      clearTimers();
      isRunning = false;
      particlesApi.clearPetals();
      document.body.classList.remove("state-envelope", "state-darshan");
      document.body.classList.add("state-invite");
      inviteScene.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        scrollContainer.scrollTop = 0;
      });
      playChimeSequence("invite");
    }

    function startEntranceSequence() {
      if (isRunning) return;
      isRunning = true;
      clearTimers();

      startBgMusic();
      particlesApi.spawnSparkBurst(0.5, 0.52, 42);
      ringTempleBell();

      // 1. Purple envelope parts smoothly along its V-cut
      envelopeCurtain.classList.add("is-opening");

      schedule(() => {
        envelopeCurtain.classList.add("is-gone");
      }, 750);

      // 2. Golden temple doors open quickly BEFORE zooming
      schedule(() => {
        gopuramCamera.classList.add("is-doors-open");
        ringTempleBell();
      }, 820);

      // 3. Slower zoom through the open doors into smooth golden-yellow sanctum light
      schedule(() => {
        gopuramCamera.classList.add("is-zooming");
      }, 1280);

      // 4. Immediately when the open doorway fills the frame, morph quickly into God Darshan
      schedule(() => {
        sanctumReveal.classList.add("is-visible");
        sanctumReveal.setAttribute("aria-hidden", "false");
        document.body.classList.remove("state-envelope");
        document.body.classList.add("state-darshan");
        particlesApi.seedInitialPetals();
        playChimeSequence("open");
      }, 2630);

      // 5. Exactly 5 seconds after God pic appears, open the Teppakolam City page
      schedule(showInviteScene, 2630 + cfg.darshanAutoAdvanceMs);
    }

    function replayAll() {
      clearTimers();
      isRunning = false;
      stopBgMusic();
      particlesApi.clearPetals();
      scrollContainer.scrollTop = 0;
      countdownCtrl.reset();
      scratchApi.reset();
      $("quill-stage").classList.remove("is-writing");

      envelopeCurtain.classList.remove("is-opening", "is-gone");
      gopuramCamera.classList.remove("is-doors-open", "is-zooming");
      sanctumReveal.classList.remove("is-visible");
      sanctumReveal.setAttribute("aria-hidden", "true");

      document.body.classList.remove("state-darshan", "state-invite");
      document.body.classList.add("state-envelope");
      inviteScene.setAttribute("aria-hidden", "true");
    }

    if (kaSealBtn) kaSealBtn.addEventListener("click", startEntranceSequence);
    if (continueBtn) continueBtn.addEventListener("click", showInviteScene);
    if (replayBtn) replayBtn.addEventListener("click", replayAll);

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const nextLang = currentLang === "en" ? "ta" : "en";
        applyLanguage(nextLang, scratchApi);
      });
    }

    document.querySelectorAll("[data-scroll-to]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.dataset.scrollTo;
        const target = $(targetId);
        if (target && scrollContainer) {
          scrollContainer.scrollTo({ top: target.offsetTop, behavior: "smooth" });
          if (targetId === "page-couple") {
            setTimeout(() => quillCtrl.triggerWrite(), 350);
          }
        }
      });
    });

    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        bgMusic.muted = !soundEnabled;
        if (soundEnabled && musicHasStarted && bgMusic.paused) {
          bgMusic.play().catch(() => {});
        }
        if (iconOn) iconOn.hidden = !soundEnabled;
        if (iconOff) iconOff.hidden = soundEnabled;
        soundBtn.title = soundEnabled ? "Sound On" : "Sound Muted";
      });
    }
  }

  function setupPdfModal() {
    const openBtn = $("pdf-open-btn");
    const closeBtn = $("pdf-close-btn");
    const modal = $("pdf-modal");
    const frame = $("pdf-viewer-frame");
    if (!openBtn || !modal) return;

    function openModal() {
      const pdfSrc = cfg.pdfUrl || "Wedding_pdf.pdf";
      if (frame && !frame.getAttribute("src")) {
        frame.setAttribute("src", `${pdfSrc}#toolbar=1&view=FitH`);
      }
      modal.hidden = false;
    }

    function closeModal() {
      modal.hidden = true;
    }

    openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  const particlesApi = setupStageParticles();
  const countdownCtrl = createCountdownController();
  const scratchApi = setupScratchCard(particlesApi, countdownCtrl);
  const quillCtrl = setupQuillObserver(particlesApi);
  applyLanguage(currentLang, scratchApi);
  setupPdfModal();
  setupChoreography(particlesApi, scratchApi, countdownCtrl, quillCtrl);
})();
