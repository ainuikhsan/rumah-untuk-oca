(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const waUrl = (message) =>
    `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;

  /* ---------- 1. Mood Check-in ---------- */
  const moodList = document.getElementById("moodList");
  const moodResponse = document.getElementById("moodResponse");
  const moodReplyText = document.getElementById("moodReplyText");
  const moodWaLink = document.getElementById("moodWaLink");

  cfg.moods.forEach((mood) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mood-pill";
    btn.innerHTML = `<span aria-hidden="true">${mood.emoji}</span><span>${mood.label}</span>`;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mood-pill").forEach((el) => el.classList.remove("is-active"));
      btn.classList.add("is-active");
      moodReplyText.textContent = mood.reply;
      moodWaLink.href = waUrl(mood.waText);
      moodResponse.hidden = false;
    });
    moodList.appendChild(btn);
  });

  /* ---------- 2. Breathing Exercise (4-4-4) ---------- */
  const breathToggle = document.getElementById("breathToggle");
  const breathRing = document.getElementById("breathRing");
  const breathPhase = document.getElementById("breathPhase");
  const breathTimer = document.getElementById("breathTimer");
  const breathCycleCount = document.getElementById("breathCycleCount");

  const phases = [
    { key: "inhale", label: "Tarik pelan", duration: 4 },
    { key: "hold", label: "Tahan sebentar", duration: 4 },
    { key: "exhale", label: "Hembus lega", duration: 4 }
  ];

  let isBreathing = false;
  let breathInterval = null;
  let phaseIndex = 0;
  let secondsLeft = 4;
  let cyclesDone = 0;

  function applyPhase() {
    const current = phases[phaseIndex];
    breathRing.classList.remove("inhale", "hold", "exhale");
    breathRing.classList.add(current.key);
    breathPhase.textContent = current.label;
    breathTimer.textContent = String(secondsLeft);
  }

  function stopBreathing() {
    isBreathing = false;
    clearInterval(breathInterval);
    breathInterval = null;
    breathRing.classList.remove("inhale", "hold", "exhale");
    breathPhase.textContent = "Siap";
    breathTimer.textContent = "4";
    breathToggle.textContent = "Mulai bernapas pelan";
  }

  breathToggle.addEventListener("click", () => {
    if (isBreathing) {
      stopBreathing();
      return;
    }
    isBreathing = true;
    phaseIndex = 0;
    secondsLeft = phases[0].duration;
    breathToggle.textContent = "Berhenti sebentar";
    applyPhase();

    breathInterval = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        phaseIndex = (phaseIndex + 1) % phases.length;
        if (phaseIndex === 0) {
          cyclesDone += 1;
          breathCycleCount.textContent = `${cyclesDone} putaran tenang`;
        }
        secondsLeft = phases[phaseIndex].duration;
        applyPhase();
      } else {
        breathTimer.textContent = String(secondsLeft);
      }
    }, 1000);
  });

  /* ---------- 3. Interactive Envelope Letter ---------- */
  const envelopeBtn = document.getElementById("envelopeBtn");
  const envelopePrompt = document.getElementById("envelopePrompt");
  const letterPaper = document.getElementById("letterPaper");
  const closeLetterBtn = document.getElementById("closeLetterBtn");

  document.getElementById("letterDate").textContent = cfg.letter.date;
  document.getElementById("letterSalutation").textContent = cfg.letter.salutation;
  const letterBody = document.getElementById("letterBody");
  cfg.letter.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });
  document.getElementById("letterClosing").textContent = cfg.letter.closing;
  document.getElementById("letterSignature").textContent = cfg.letter.signature;

  function setLetterOpen(open) {
    envelopeBtn.classList.toggle("is-open", open);
    envelopeBtn.setAttribute("aria-expanded", String(open));
    envelopePrompt.textContent = open ? "Surat sudah terbuka" : "Klik untuk membuka surat";
    letterPaper.hidden = !open;
    if (open) {
      setTimeout(() => {
        letterPaper.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 150);
    }
  }

  envelopeBtn.addEventListener("click", () => {
    setLetterOpen(letterPaper.hidden);
  });
  closeLetterBtn.addEventListener("click", () => setLetterOpen(false));

  /* ---------- 4. Open When Cards & Modal ---------- */
  const openWhenGrid = document.getElementById("openWhenGrid");
  const cardModal = document.getElementById("cardModal");
  const cardModalTag = document.getElementById("cardModalTag");
  const cardModalTitle = document.getElementById("cardModalTitle");
  const cardModalBody = document.getElementById("cardModalBody");
  const cardModalWa = document.getElementById("cardModalWa");

  function openCardModal(card) {
    cardModalTag.textContent = card.tag;
    cardModalTitle.textContent = card.title;
    cardModalBody.innerHTML = "";
    card.body.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      cardModalBody.appendChild(p);
    });
    cardModalWa.href = waUrl(card.waText);
    cardModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCardModal() {
    cardModal.hidden = true;
    document.body.style.overflow = "";
  }

  cfg.openWhenCards.forEach((card) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "open-card";
    btn.innerHTML = `
      <span class="open-card-tag">${card.tag}</span>
      <h3>${card.title}</h3>
      <p>${card.preview}</p>
      <span class="open-card-cta">Buka pesan →</span>
    `;
    btn.addEventListener("click", () => openCardModal(card));
    openWhenGrid.appendChild(btn);
  });

  cardModal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeCardModal);
  });

  /* ---------- 5. Gentle Checklist (saved in localStorage) ---------- */
  const STORAGE_KEY = "ocaa_gentle_checklist_v1";
  const gentleList = document.getElementById("gentleList");
  const checklistProgress = document.getElementById("checklistProgress");
  const resetChecklistBtn = document.getElementById("resetChecklistBtn");

  let savedChecks = {};
  try {
    savedChecks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    savedChecks = {};
  }

  function updateChecklistProgress() {
    const total = cfg.gentleChecks.length;
    const done = cfg.gentleChecks.filter((item) => savedChecks[item.id]).length;
    if (done === 0) {
      checklistProgress.textContent = "Belum ada yang dicentang juga nggak apa-apa, pelan-pelan ya.";
    } else if (done < total) {
      checklistProgress.textContent = `${done} dari ${total} — sudah hebat banget hari ini, bubub.`;
    } else {
      checklistProgress.textContent = "Semua selesai! Peluk jauh dari Aa dan Pio buat Ocaa 🤍";
    }
  }

  function renderChecklist() {
    gentleList.innerHTML = "";
    cfg.gentleChecks.forEach((item) => {
      const li = document.createElement("li");
      li.className = `gentle-item${savedChecks[item.id] ? " is-checked" : ""}`;
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = Boolean(savedChecks[item.id]);
      const span = document.createElement("span");
      span.textContent = item.label;

      input.addEventListener("change", () => {
        savedChecks[item.id] = input.checked;
        li.classList.toggle("is-checked", input.checked);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(savedChecks));
        } catch {}
        updateChecklistProgress();
      });

      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      gentleList.appendChild(li);
    });
    updateChecklistProgress();
  }

  resetChecklistBtn.addEventListener("click", () => {
    savedChecks = {};
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    renderChecklist();
  });

  renderChecklist();

  /* ---------- 6. Pio Corner ---------- */
  const PIO_PET_KEY = "ocaa_pio_pets_v1";
  const pioImage = document.getElementById("pioImage");
  const pioTitle = document.getElementById("pioTitle");
  const pioSubtitle = document.getElementById("pioSubtitle");
  const pioQuote = document.getElementById("pioQuote");
  const petPioBtn = document.getElementById("petPioBtn");
  const pioPetCount = document.getElementById("pioPetCount");

  pioImage.src = cfg.pio.image;
  pioTitle.textContent = cfg.pio.title;
  pioSubtitle.textContent = cfg.pio.subtitle;

  let pioIndex = 0;
  let petCount = Number(localStorage.getItem(PIO_PET_KEY) || 0);
  pioQuote.textContent = cfg.pio.quotes[0];
  pioPetCount.textContent = petCount > 0 ? `Pio sudah dielus ${petCount}x` : "Coba klik untuk elus Pio";

  petPioBtn.addEventListener("click", () => {
    petCount += 1;
    localStorage.setItem(PIO_PET_KEY, String(petCount));
    pioIndex = (pioIndex + 1) % cfg.pio.quotes.length;
    pioQuote.style.opacity = "0";
    setTimeout(() => {
      pioQuote.textContent = cfg.pio.quotes[pioIndex];
      pioQuote.style.opacity = "1";
    }, 180);
    pioPetCount.textContent = `Pio sudah dielus ${petCount}x 🤍`;
  });

  /* ---------- 7. Polaroid Gallery & Lightbox ---------- */
  const galleryGrid = document.getElementById("galleryGrid");
  const photoModal = document.getElementById("photoModal");
  const photoModalImg = document.getElementById("photoModalImg");
  const photoModalCaption = document.getElementById("photoModalCaption");
  const photoModalNote = document.getElementById("photoModalNote");

  function closePhotoModal() {
    photoModal.hidden = true;
    document.body.style.overflow = "";
  }

  cfg.gallery.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid";
    btn.innerHTML = `
      <img src="${item.image}" alt="${item.caption}" loading="eager" />
      <p class="polaroid-caption">${item.caption}</p>
      <p class="polaroid-note">${item.note}</p>
    `;
    btn.addEventListener("click", () => {
      photoModalImg.src = item.image;
      photoModalImg.alt = item.caption;
      photoModalCaption.textContent = item.caption;
      photoModalNote.textContent = item.note;
      photoModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
    galleryGrid.appendChild(btn);
  });

  photoModal.querySelectorAll("[data-close-photo]").forEach((el) => {
    el.addEventListener("click", closePhotoModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!cardModal.hidden) closeCardModal();
      if (!photoModal.hidden) closePhotoModal();
    }
  });

  /* ---------- 8. Shelter / WhatsApp Quick Actions ---------- */
  const shelterGrid = document.getElementById("shelterGrid");
  const directWaBtn = document.getElementById("directWaBtn");

  cfg.shelterActions.forEach((action) => {
    const a = document.createElement("a");
    a.className = "shelter-card";
    a.href = waUrl(action.waText);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `
      <h3>${action.title}</h3>
      <p>${action.desc}</p>
      <span class="shelter-card-cta">Kirim ke WhatsApp Aa →</span>
    `;
    shelterGrid.appendChild(a);
  });

  directWaBtn.href = waUrl("Aa, Ocaa kangen dan pengin ngobrol sebentar 🤍");

  /* ---------- 9. Optional Background Music (OFF by default) ---------- */
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const musicHint = document.getElementById("musicHint");
  const bgAudio = document.getElementById("bgAudio");
  const ytContainer = document.getElementById("ytContainer");

  let isPlaying = false;
  let ytFrame = null;

  function showMusicHint(msg) {
    musicHint.textContent = msg;
    musicHint.hidden = false;
    setTimeout(() => {
      musicHint.hidden = true;
    }, 4500);
  }

  function updateMusicUI(playing) {
    isPlaying = playing;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicLabel.textContent = playing ? "Jeda" : "Musik";
  }

  musicToggle.addEventListener("click", async () => {
    const audioFile = (cfg.music.audioFile || "").trim();
    const youtubeId = (cfg.music.youtubeId || "").trim();

    if (audioFile) {
      if (!bgAudio.src || !bgAudio.src.endsWith(audioFile)) {
        bgAudio.src = audioFile;
        bgAudio.volume = 0.45;
      }
      if (!isPlaying) {
        try {
          await bgAudio.play();
          updateMusicUI(true);
        } catch {
          showMusicHint("Tidak bisa memutar file audio otomatis, coba ketuk sekali lagi ya.");
        }
      } else {
        bgAudio.pause();
        updateMusicUI(false);
      }
      return;
    }

    if (youtubeId) {
      if (!isPlaying) {
        if (!ytFrame) {
          ytFrame = document.createElement("iframe");
          ytFrame.width = "1";
          ytFrame.height = "1";
          ytFrame.allow = "autoplay; encrypted-media";
          ytFrame.title = cfg.music.title || "Musik latar";
          ytFrame.src = `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&loop=1&playlist=${encodeURIComponent(youtubeId)}&enablejsapi=1`;
          ytContainer.appendChild(ytFrame);
        } else {
          ytFrame.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: "playVideo", args: [] }),
            "*"
          );
        }
        updateMusicUI(true);
      } else {
        if (ytFrame) {
          ytFrame.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
            "*"
          );
        }
        updateMusicUI(false);
      }
      return;
    }

    showMusicHint("Lagu lembutnya masih disiapkan Aa di data.js ya, bubub 🤍");
  });

  /* ---------- 10. Scroll Reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
