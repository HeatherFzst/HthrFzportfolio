/* =====================================================================
   VIEW — everything that draws to the screen. No app logic lives here;
   the Controller tells the View what to show.
   ===================================================================== */

const View = {

  reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,

  els: {
    screens:    {},   // filled in init()
    menuItems:  [],
    wipe:       document.getElementById("wipe"),
    projList:    document.getElementById("proj-list"),
    projPreview: document.getElementById("proj-preview"),
    sfxHover:   document.getElementById("sfx-hover"),
    sfxSelect:  document.getElementById("sfx-select"),
    sfxBack:    document.getElementById("sfx-back"),
    cursor:     document.getElementById("cursor"),
    clock:      document.getElementById("clock"),
    // Fotografia
    photoMain:        document.getElementById("p3r-main-photo"),
    photoCodeBadge:   document.getElementById("photo-code-badge"),
    photoCurrentNum:  document.getElementById("photo-current-num"),
    photoTotalNum:    document.getElementById("photo-total-num"),
    photoThumbGrid:   document.getElementById("photo-thumb-grid"),
    photoPrevBtn:     document.getElementById("photo-prev-btn"),
    photoNextBtn:     document.getElementById("photo-next-btn"),
    photoZoomBtn:     document.getElementById("photo-zoom-btn"),
    photoMainTrigger: document.getElementById("photo-main-trigger"),
    lightbox:         document.getElementById("p3r-lightbox"),
    lightboxImg:      document.getElementById("lightbox-img-el"),
    lightboxCode:     document.getElementById("lightbox-code-text"),
    lightboxClose:    document.getElementById("lightbox-close-btn"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxPrev:    document.getElementById("modal-prev-btn"),
    lightboxNext:    document.getElementById("modal-next-btn"),
    lightboxCounter: document.getElementById("modal-counter-text"),
    photoAlbumTag:    document.getElementById("photo-album-tag"),
    photoAlbumTitle:  document.getElementById("photo-album-title"),
    photoWmTitle:     document.getElementById("photo-wm-title"),
    photoWmSub:       document.getElementById("photo-wm-sub"),
    reelSubTag:       document.getElementById("reel-sub-tag"),
    reelAlbumTitle:   document.getElementById("reel-album-title"),
    reelCountText:    document.getElementById("reel-count-text"),
    lightboxAlbumTitle: document.getElementById("lightbox-album-title"),
    albumSlots:        document.querySelectorAll(".save-slot[data-album]"),
  },

  init() {
    document.querySelectorAll(".screen").forEach(s => {
      this.els.screens[s.id.replace("screen-", "")] = s;
    });
    this.els.menuItems = [...document.querySelectorAll(".menu-item")];
    document.querySelectorAll("[data-ransom]").forEach(el => this.ransomize(el));
    if(this.els.sfxHover) this.els.sfxHover.volume = 0.45;
    if(this.els.sfxSelect) this.els.sfxSelect.volume = 0.45;
    if(this.els.sfxBack) this.els.sfxBack.volume = 0.45;
    this.startClock();
    this.startCursor();
    this.syncBgVideo(document.body.dataset.screen || "home");
    document.body.classList.add("loaded");
  },

  // Deterministic pseudo-random hash (so letters look the same every visit)

  /* ---------- Clean Tech Lettering (P3R Style) ---------- */
  ransomize(el) {
    const text = el.dataset.ransom || el.textContent;
    el.textContent = "";
    [...text].forEach((c, i) => {
      const span = document.createElement("span");
      span.className = "ch display";
      span.setAttribute("data-char", c);
      span.textContent = c;
      const t = `rotate(0deg) scale(1) translateY(0px)`;
      span.style.setProperty("--t", t);
      span.style.transform = t;
      el.appendChild(span);
    });
  },

  /* ---------- Screens & menu ---------- */
  // One background video per screen; only the active screen's video plays.
  // "about" uses a static image, so every video is paused there.
  bgVideoFor: {
    home: "main-bg-video",
    projects: "projects-bg-video",
    skills: "skills-bg-video",
    fotografia: "sub-bg-video",
    about: "about-bg-video",
  },

  syncBgVideo(name) {
    const active = this.bgVideoFor[name];
    document.querySelectorAll("video.bg-video").forEach(v => {
      if (v.id === active) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
      }
    });
  },

  showScreen(name) {
    const s = this.els.screens;
    Object.values(s).forEach(sc => sc.classList.remove("active"));
    s[name].classList.add("active");
    s[name].scrollTop = 0;
    document.body.dataset.screen = name;
    this.syncBgVideo(name);
  },

  setMenuSelection(index) {
    this.els.menuItems.forEach((m, j) => m.classList.toggle("sel", j === index));
  },

  // Diagonal wipe; calls swap() mid-way while the screen is covered
  wipe(swap, done) {
    if (this.reducedMotion) { swap(); done(); return; }
    const w = this.els.wipe;
    w.classList.remove("go"); void w.offsetWidth;  // restart animation
    w.classList.add("go");
    setTimeout(swap, 340);
    setTimeout(done, 720);
  },

  /* ---------- Sound ---------- */
  playHover() {
    try {
      this.els.sfxHover.currentTime = 0;
      const p = this.els.sfxHover.play();
      if (p && p.catch) p.catch(() => {});
    } catch {}
  },
  playSelect() {
    try {
      this.els.sfxSelect.currentTime = 0;
      const p = this.els.sfxSelect.play();
      if (p && p.catch) p.catch(() => {});
    } catch {}
  },
  playBack() {
    try {
      this.els.sfxBack.currentTime = 0;
      const p = this.els.sfxBack.play();
      if (p && p.catch) p.catch(() => {});
    } catch {}
  },

  /* ---------- Project cards ---------- */

  // Split "Medical Image…" so the first word renders red
  splitTitle(title) {
    const first = title.split(" ")[0];
    return `<em>${first}</em>${title.slice(first.length)}`;
  },

  renderFeatured(list) {
    const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
    this.els.projList.innerHTML = list.map((f, i) => `
      <li class="proj-item" data-index="${i}">
        <span class="proj-roman">${ROMAN[i] || i + 1}</span>
        <span class="proj-name">${f.title}</span>
        <span class="proj-tag">${f.tag}</span>
      </li>`).join("");
    this.selectProject(Model.state.projectIndex || 0);
  },

  // Marks one project as selected in the list and shows its preview on the right
  selectProject(i) {
    const list = Model.featured || [];
    if (!list.length) return;
    i = Math.max(0, Math.min(list.length - 1, i));
    Model.state.projectIndex = i;
    this.els.projList.querySelectorAll(".proj-item").forEach((el, k) => el.classList.toggle("active", k === i));
    const f = list[i];
    this.els.projPreview.innerHTML = `
      <div class="proj-media">${f.img ? `<img src="${f.img}" alt="Vista previa de ${f.title}">` : ""}</div>
      <div class="proj-info">
        <span class="proj-live">${f.live ? "En vivo" : "Destacado"}</span>
        <h3>${this.splitTitle(f.title)}</h3>
        <p>${f.desc}</p>
        <a class="proj-cta" href="${f.url}" target="_blank" rel="noopener">Ver en GitHub →</a>
      </div>`;
  },

  /* ---------- Persona 3 Reload Real Tech Arsenal & Developer Profile ---------- */
  renderP3RStats(stats) {
    if (!stats) return;

    const bannerEl = document.getElementById("p3r-id-banner");
    const techGrid = document.getElementById("p3r-tech-grid");
    const multiGrid = document.getElementById("p3r-multi-grid");

    // 1. Render Developer Profile Banner
    if (bannerEl) {
      bannerEl.innerHTML = `
        <div class="p3r-id-skew-bg"></div>
        <div class="p3r-id-content">
          <div class="p3r-id-top-row">
            <div class="p3r-char-identity">
              <h2 class="p3r-char-name">${stats.developerName}</h2>
              <span class="p3r-char-title">${stats.title}</span>
            </div>
            <div class="p3r-level-badge">
              <span class="lv-slash">/</span><span class="lv-label">Lv</span>
              <span class="lv-number">${stats.level}</span>
            </div>
            <div class="p3r-vitals-group">
              ${stats.metrics.map(m => `
                <div class="p3r-vital-meter ${m.id}">
                  <span class="vital-tag">${m.label}</span>
                  <div class="vital-bar-track">
                    <div class="vital-bar-fill ${m.id}-fill" style="width: ${m.val}%;"></div>
                  </div>
                  <span class="vital-nums"><strong class="cur">${m.val}</strong><span class="slash">/</span><span class="max">${m.max}</span></span>
                </div>
              `).join("")}
            </div>
            <div class="p3r-badge-pill">
              <span class="badge-icon">◈</span>
              <span class="badge-text">${stats.badge}</span>
            </div>
          </div>
          <div class="p3r-id-persona-row">
            <div class="p3r-arcana-badge">
              <span class="arcana-gem">◆</span>
              <span class="arcana-name">ARCANO: ${stats.arcana.name}</span>
              <span class="persona-sep">|</span>
              <span class="persona-name">${stats.arcana.specialty}</span>
            </div>
          </div>
        </div>
      `;
    }

    const renderCard = (skill, i) => {
      const card = document.createElement("div");
      card.className = `p3r-tech-card elem-${skill.element.toLowerCase()}`;
      card.style.setProperty("--elem-color", skill.color);
      card.style.setProperty("--d", `${i * 60}ms`);
      
      const techTags = (skill.techs || []).map(t => `<span class="tech-pill">${t}</span>`).join("");
      
      let pips = "";
      for (let p = 1; p <= skill.max; p++) {
        pips += `<span class="pip ${p <= skill.level ? 'active' : ''}"></span>`;
      }

      card.innerHTML = `
        <div class="card-glow-bg"></div>
        <div class="card-header">
          <div class="elem-badge" style="background:${skill.color};">
            <span class="elem-name">${skill.element}</span>
          </div>
          <div class="skill-name-group">
            <h4 class="skill-title">${skill.name}</h4>
            <span class="skill-sub">${skill.sub}</span>
          </div>
          <div class="rank-badge-box">
            <div class="rank-pips">${pips}</div>
            <span class="rank-label"><small>RANGO</small><b>${skill.rank.replace(/^RANGO\s*/, "")}</b></span>
          </div>
        </div>
        <p class="skill-summary">${skill.desc}</p>
        <div class="tech-pills-row">
          ${techTags}
        </div>
        <div class="card-corner-cut"></div>
      `;

      card.addEventListener("mouseenter", () => this.playHover());
      card.addEventListener("click", () => this.playSelect());
      return card;
    };

    // 2. Render Core Tech Stack (Col 1)
    if (techGrid && stats.techStack) {
      techGrid.innerHTML = "";
      stats.techStack.forEach((skill, i) => {
        techGrid.appendChild(renderCard(skill, i));
      });
    }

    // 3. Render Multidisciplinary (Col 2)
    if (multiGrid && stats.multidisciplinary) {
      multiGrid.innerHTML = "";
      stats.multidisciplinary.forEach((skill, i) => {
        multiGrid.appendChild(renderCard(skill, i + 4));
      });
    }
  },

  animateP3RStats() {
    const cards = document.querySelectorAll(".p3r-tech-card");
    cards.forEach((c, i) => {
      c.style.animation = "none";
      void c.offsetWidth;
      c.style.animation = `p3rSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.04}s backwards`;
    });
  },

  /* ---------- Fotografia (Comic Con 2026 / Peluche Miku) ---------- */
  renderPhotoGallery(albumData, currentIndex) {
    if (!this.els.photoThumbGrid || !albumData || !albumData.photos || !albumData.photos.length) return;
    const photos = albumData.photos;

    // Update album header text & tags
    if (this.els.photoAlbumTag) this.els.photoAlbumTag.textContent = albumData.tag || "ARCHIVO";
    if (this.els.photoAlbumTitle) this.els.photoAlbumTitle.textContent = albumData.title || "GALERÍA";
    if (this.els.photoWmTitle) this.els.photoWmTitle.textContent = albumData.title || "GALERÍA";
    if (this.els.photoWmSub) this.els.photoWmSub.textContent = albumData.subtitle || "EXCLUSIVO";
    if (this.els.reelSubTag) this.els.reelSubTag.textContent = albumData.tag || "ARCHIVO";
    if (this.els.reelAlbumTitle) this.els.reelAlbumTitle.textContent = albumData.title || "GALERÍA";
    if (this.els.reelCountText) this.els.reelCountText.textContent = `${photos.length} FOTOS`;
    if (this.els.lightboxAlbumTitle) this.els.lightboxAlbumTitle.textContent = albumData.title || "GALERÍA";

    // Update album slot active states
    if (this.els.albumSlots) {
      this.els.albumSlots.forEach(slot => {
        slot.classList.toggle("active", slot.dataset.album === albumData.id);
      });
    }

    // Rebuild thumbnail grid for this album
    this.els.photoThumbGrid.innerHTML = "";
    photos.forEach((p, i) => {
      const item = document.createElement("div");
      item.className = "p3r-thumb-item" + (i === currentIndex ? " active" : "");
      item.dataset.index = i;
      item.innerHTML = `
        <span class="thumb-idx">${String(i + 1).padStart(2, "0")}</span>
        <img src="${p.thumbPath}" alt="${p.code}" loading="lazy">
        <span class="thumb-code">${p.code}</span>
      `;
      this.els.photoThumbGrid.appendChild(item);
    });

    this.updateActivePhoto(albumData, currentIndex);
  },

  updateActivePhoto(albumData, currentIndex) {
    if (!albumData || !albumData.photos || !albumData.photos[currentIndex]) return;
    const photos = albumData.photos;
    const p = photos[currentIndex];
    if (this.els.photoMain) this.els.photoMain.src = p.webPath;
    if (this.els.photoCodeBadge) this.els.photoCodeBadge.textContent = p.code;
    if (this.els.photoCurrentNum) this.els.photoCurrentNum.textContent = String(currentIndex + 1).padStart(2, "0");
    if (this.els.photoTotalNum) this.els.photoTotalNum.textContent = String(photos.length).padStart(2, "0");

    if (this.els.photoThumbGrid) {
      const thumbs = this.els.photoThumbGrid.querySelectorAll(".p3r-thumb-item");
      thumbs.forEach((t, i) => {
        const isActive = i === currentIndex;
        t.classList.toggle("active", isActive);
        if (isActive) {
          t.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }

    if (this.els.lightbox && this.els.lightbox.classList.contains("open")) {
      if (this.els.lightboxImg) this.els.lightboxImg.src = p.webPath;
      if (this.els.lightboxCode) this.els.lightboxCode.textContent = p.code;
      if (this.els.lightboxAlbumTitle) this.els.lightboxAlbumTitle.textContent = albumData.title || "GALERÍA";
      if (this.els.lightboxCounter) {
        this.els.lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
      }
    }
  },

  openLightbox(photo, currentIndex, total, albumTitle) {
    if (!this.els.lightbox) return;
    if (this.els.lightboxImg) this.els.lightboxImg.src = photo.webPath;
    if (this.els.lightboxCode) this.els.lightboxCode.textContent = photo.code;
    if (this.els.lightboxAlbumTitle) this.els.lightboxAlbumTitle.textContent = albumTitle || "GALERÍA";
    if (this.els.lightboxCounter) {
      this.els.lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    this.els.lightbox.classList.add("open");
    this.els.lightbox.setAttribute("aria-hidden", "false");
  },

  closeLightbox() {
    if (!this.els.lightbox) return;
    this.els.lightbox.classList.remove("open");
    this.els.lightbox.setAttribute("aria-hidden", "true");
  },

  /* ---------- Ambient: clock, animated cursor ---------- */
  startClock() {
    setInterval(() => {
      this.els.clock.textContent =
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " · IND";
    }, 1000);
  },

  // 30-frame sprite-strip cursor extracted from the original .ani files
  startCursor() {
    if (!matchMedia("(pointer:fine)").matches || this.reducedMotion) return;
    const cur = this.els.cursor;
    document.body.classList.add("cursor-on");
    let x = -100, y = -100, frame = 0, last = 0, visible = false;

    addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY;
      if (!visible) { cur.style.display = "block"; visible = true; }
      const t = e.target;
      const overLink = t.closest &&
        t.closest("a,button,.card,.menu-item,.back-hint,.contact-chip,#big-name");
      cur.classList.toggle("link", !!overLink);
    }, { passive: true });

    document.documentElement.addEventListener("mouseleave", () => {
      cur.style.display = "none"; visible = false;
    });

    const tick = ts => {
      if (ts - last >= 50) {                       // 50ms = original .ani frame rate
        frame = (frame + 1) % 30; last = ts;
        cur.style.backgroundPosition = -frame * 48 + "px 0";
      }
      cur.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },
};
