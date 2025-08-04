const storeName = "cardStore";

const cardStore = {
  // States
  isOpen: false,
  loaderCharacter: true,
  loaddingTranslate: false,
  speed: 1,
  stop: false,
  running: false,

  // Methods
  cardToggler() {
    const $this = this;

    // Toggle
    $this.isOpen = !$this.isOpen;

    if ($this.isOpen) {
      localStorage.setItem("tamkin-chat-bot-open", "true");
    } else {
      localStorage.removeItem("tamkin-chat-bot-open");
      // Reset Char
      const oldImg = document.querySelector(
        ".tamkin-chat-card-content .tamkin-chat-img-char"
      );
      const character = document.querySelector(".tamkin-chat-character");
      const parentCharacter = character.closest(".tamkin-chat-card-content");
      const clonedImg = oldImg.cloneNode(true);
      if (oldImg && character && parentCharacter && clonedImg) {
        if (!parentCharacter.querySelector(".tamkin-chat-img-char")) {
          parentCharacter.appendChild(clonedImg);
        }
        character.classList.add("tamkin-none");
      }
      $this.resetPlayer();

      // Reset Btns Controll
      const btns = document.querySelectorAll(
        ".tamkin-chat-card-icon.tamkin-active"
      );
      if (btns) {
        btns.forEach((ele) => {
          ele.classList.remove("tamkin-active");
        });
      }
    }
    this.eventSubscribe();
    window.dispatchEvent(new Event("tamkin-chat-bot-toggle"));
  },

  doneLoader() {
    this.loaderCharacter = false;
    this.eventSubscribe();
  },

  toggleSpeed() {
    const $this = this;
    $this.speed === 0.5
      ? ($this.speed = 1)
      : $this.speed === 1
      ? ($this.speed = 1.5)
      : ($this.speed = 0.5);
    if (window.state_animation === "Running") {
      window.changeSpeed($this.speed);
    }
    $this.eventSubscribe();
  },

  toggleStopPlayer() {
    if (this.stop) {
      window.changeSpeed(this.speed);
    } else {
      window.changeSpeed(0);
    }
    this.stop = !this.stop;
    this.eventSubscribe();
  },

  resetPlayer() {
    window.state_animation = "idle";
    window.stopAllAnimations();
    this.loaddingTranslate = false;
    this.running = false;
    this.eventSubscribe();
  },

  handleTextClick(text) {
    window.getAdAnimate(text, this.speed);
    this.loaddingTranslate = true;
    window.state_animation = "Read Running";
    const checkplayAnimate = setInterval(() => {
      if (window.state_animation === "Running") {
        this.loaddingTranslate = false;
        this.running = true;
        this.eventSubscribe();
      } else if (window.state_animation === "Read Running") {
        this.eventSubscribe();
      } else {
        this.loaddingTranslate = false;
        this.running = false;
        clearInterval(checkplayAnimate);
        if (window.state_animation === "Finished") {
          document.dispatchEvent(
            new CustomEvent(`tamkin-chat-done-translate`, { bubbles: true })
          );
        }
        this.eventSubscribe();
      }
    }, 100);
    this.eventSubscribe();
  },
  /*================= Update State ================ */
  eventSubscribe() {
    document.dispatchEvent(
      new CustomEvent(`tamkin-update-${storeName}`, { bubbles: true })
    );
  },
  subscribe(callback) {
    let timeout = null;

    document.addEventListener(`tamkin-update-${storeName}`, () => {
      if (!timeout) {
        timeout = setTimeout(() => {
          callback();
          timeout = null;
        }, 50);
      }
    });
  },
};

export default cardStore;
