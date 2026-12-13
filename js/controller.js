/* =====================================================================
   CONTROLLER — listens to the user, updates the Model, tells the View.
   ===================================================================== */

const Controller = {

  transitioning: false,
  audioUnlocked: false,

  init() {
    View.init();
    this.bindMenu();
    this.bindKeyboard();
    this.bindPhotography();
    this.bindProjects();
    this.loadProjects();

    const checkHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (["projects", "skills", "fotografia", "about"].includes(hash)) {
        this.goTo(hash);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
  },

  /* ---------- Navigation ---------- */
  goTo(screen) { 
    if (this.transitioning || screen === Model.state.screen) return; 
    this.transitioning = true; 
    
    if (screen === "home") View.playBack();
    else View.playSelect();

    View.wipe( 
      () => { // mid-wipe: swap screens while covered
        Model.state.screen = screen;
        View.showScreen(screen);
        if (screen === "projects") this.loadProjects();
        if (screen === "skills") this.loadSkills();
        if (screen === "fotografia") this.loadFotografia();
      },
      () => { this.transitioning = false; }
    );
  },

  // Hover and click on a project row select it; Enter/arrows are in bindKeyboard
  bindProjects() {
    View.els.projList.addEventListener("mouseover", e => {
      const row = e.target.closest(".proj-item");
      if (row) View.selectProject(+row.dataset.index);
    });
    View.els.projList.addEventListener("click", e => {
      const row = e.target.closest(".proj-item");
      if (row) View.selectProject(+row.dataset.index);
    });
  },

  loadProjects() {
    if (Model.featured && Model.featured.length) {
      View.renderFeatured(Model.featured);
    }
  },

  select(index) {
    const n = View.els.menuItems.length;
    const next = (index + n) % n;
    if (next !== Model.state.menuIndex) View.playHover();
    Model.state.menuIndex = next;
    View.setMenuSelection(next);
  },

  loadSkills() {
    if (!Model.state.skillsBuilt) {
      View.renderP3RStats(Model.p3rStats);
      Model.state.skillsBuilt = true;
    }
    View.animateP3RStats();
  },

  loadFotografia() {
    View.renderPhotoGallery(Model.currentAlbumData, Model.currentPhotoIndex);
  },

  switchAlbum(albumId) {
    if (!Model.albums[albumId] || Model.state.currentAlbum === albumId) return;
    View.playSelect();
    Model.state.currentAlbum = albumId;
    View.renderPhotoGallery(Model.currentAlbumData, Model.currentPhotoIndex);
  },

  setPhoto(index, playSound = true) {
    const photos = Model.currentPhotos;
    if (!photos || !photos.length) return;
    const n = photos.length;
    const next = (index + n) % n;
    if (next !== Model.currentPhotoIndex && playSound) {
      View.playHover();
    }
    Model.currentPhotoIndex = next;
    View.updateActivePhoto(Model.currentAlbumData, next);
  },

  bindPhotography() {
    // Category / Album slots (P3R save/load screen style)
    document.querySelectorAll(".save-slot[data-album]").forEach(slot => {
      slot.addEventListener("click", () => {
        const albumId = slot.dataset.album;
        this.switchAlbum(albumId);
        // Update save-slot active states
        document.querySelectorAll(".save-slot").forEach(s => s.classList.toggle("active", s.dataset.album === albumId));
      });
    });

    if (View.els.photoPrevBtn) {
      View.els.photoPrevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        View.playSelect();
        this.setPhoto(Model.currentPhotoIndex - 1, false);
      });
    }

    if (View.els.photoNextBtn) {
      View.els.photoNextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        View.playSelect();
        this.setPhoto(Model.currentPhotoIndex + 1, false);
      });
    }

    if (View.els.photoMainTrigger) {
      View.els.photoMainTrigger.addEventListener("click", () => {
        View.playSelect();
        View.openLightbox(Model.currentPhotos[Model.currentPhotoIndex], Model.currentPhotoIndex, Model.currentPhotos.length, Model.currentAlbumData.title);
      });
    }

    if (View.els.photoZoomBtn) {
      View.els.photoZoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        View.playSelect();
        View.openLightbox(Model.currentPhotos[Model.currentPhotoIndex], Model.currentPhotoIndex, Model.currentPhotos.length, Model.currentAlbumData.title);
      });
    }

    if (View.els.photoThumbGrid) {
      View.els.photoThumbGrid.addEventListener("click", (e) => {
        const item = e.target.closest(".p3r-thumb-item");
        if (!item) return;
        const idx = parseInt(item.dataset.index, 10);
        if (!isNaN(idx)) {
          View.playSelect();
          this.setPhoto(idx, false);
        }
      });
    }

    // Lightbox events
    if (View.els.lightboxClose) {
      View.els.lightboxClose.addEventListener("click", () => {
        View.playBack();
        View.closeLightbox();
      });
    }
    if (View.els.lightboxBackdrop) {
      View.els.lightboxBackdrop.addEventListener("click", () => {
        View.playBack();
        View.closeLightbox();
      });
    }
    if (View.els.lightboxPrev) {
      View.els.lightboxPrev.addEventListener("click", () => {
        View.playSelect();
        this.setPhoto(Model.currentPhotoIndex - 1, false);
      });
    }
    if (View.els.lightboxNext) {
      View.els.lightboxNext.addEventListener("click", () => {
        View.playSelect();
        this.setPhoto(Model.currentPhotoIndex + 1, false);
      });
    }
  },

  /* ---------- Input bindings ---------- */
  bindMenu() {
    View.els.menuItems.forEach((item, i) => {
      item.addEventListener("mouseenter", () => this.select(i));
      item.addEventListener("click", () => this.goTo(item.dataset.target));
    });

    document.querySelectorAll("[data-back]").forEach(b =>
      b.addEventListener("click", () => this.goTo("home")));

    document.getElementById("big-name").addEventListener("click", () => {
      if (Model.state.screen !== "home") this.goTo("home");
      else View.playSelect();
    });
  },

  bindKeyboard() {
    addEventListener("keydown", e => {
      if (Model.state.screen === "home") {
        if (e.key === "ArrowDown") { this.select(Model.state.menuIndex + 1); e.preventDefault(); }
        else if (e.key === "ArrowUp") { this.select(Model.state.menuIndex - 1); e.preventDefault(); }
        else if (e.key === "Enter") {
          this.goTo(View.els.menuItems[Model.state.menuIndex].dataset.target);
        }
      } else if (Model.state.screen === "fotografia") {
        const isLightboxOpen = View.els.lightbox && View.els.lightbox.classList.contains("open");
        if (e.key === "ArrowLeft") {
          this.setPhoto(Model.currentPhotoIndex - 1);
          e.preventDefault();
        } else if (e.key === "ArrowRight") {
          this.setPhoto(Model.currentPhotoIndex + 1);
          e.preventDefault();
        } else if (e.key === "Enter") {
          // Enter opens the lightbox for the current photo (unless a button has focus: it keeps its own action)
          if (!isLightboxOpen && e.target.tagName !== "BUTTON") {
            View.playSelect();
            View.openLightbox(Model.currentPhotos[Model.currentPhotoIndex], Model.currentPhotoIndex, Model.currentPhotos.length, Model.currentAlbumData.title);
            e.preventDefault();
          }
        } else if (e.key === "Escape") {
          if (isLightboxOpen) {
            View.closeLightbox();
            View.playBack();
            e.preventDefault();
          } else {
            this.goTo("home");
          }
        }
      } else if (Model.state.screen === "skills") {
        if (e.key === "ArrowLeft" || e.key === "q" || e.key === "Q" || e.key === "ArrowRight" || e.key === "e" || e.key === "E") {
          View.playSelect();
          View.animateP3RStats();
          e.preventDefault();
        } else if (e.key === "Escape") {
          this.goTo("home");
        }
      } else if (Model.state.screen === "projects") {
        const n = Model.featured.length;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          const delta = e.key === "ArrowDown" ? 1 : -1;
          View.selectProject((Model.state.projectIndex + delta + n) % n);
          View.playSelect();
          e.preventDefault();
        } else if (e.key === "Enter") {
          window.open(Model.featured[Model.state.projectIndex].url, "_blank", "noopener");
          e.preventDefault();
        } else if (e.key === "Escape") {
          this.goTo("home");
        }
      } else if (e.key === "Escape") {
        this.goTo("home");
      }
    });
  },
};

Controller.init();
