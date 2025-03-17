import fileAudio from "../../assets/audio/open_audio.mp3";
import settingsStore from "../stores/settings.js";

const storeName = "cardStore";

const cardStore = {
  settingsStore,

  // States
  isOpen: false,
  oversized: localStorage.getItem("tamkin-acc-oversized")
    ? JSON.parse(localStorage.getItem("tamkin-acc-oversized"))
    : false,
  pageStructure: null,
  voiceNavigation: localStorage.getItem("tamkin-acc-voice-navigation")
    ? true
    : false,
  stopVoiceNavigation: false,

  // Methods
  cardToggler() {
    this.isOpen = !this.isOpen;
    this.eventSubscribe();
    if (
      this.settingsStore.sound.active == 1 &&
      this.settingsStore.sound.value == 1
    ) {
      const audio = new Audio(fileAudio);
      audio.play();
    }
  },

  toggleOversized() {
    this.oversized = !this.oversized;
    localStorage.setItem(
      "tamkin-acc-oversized",
      JSON.stringify(this.oversized)
    );
    this.eventSubscribe();
  },

  togglePageStructure(getData) {
    const shadow = document.querySelector(".tamkin-acc-shadow");
    if (this.pageStructure) {
      this.pageStructure = null;

      // Remove Shadow
      if (shadow) {
        shadow.style.opacity = 0;
        shadow.style.zIndex = -9999998;
        shadow.style.pointerEvents = "none";
      }
    } else {
      this.pageStructure = getData();
      // Set Shadow
      if (shadow) {
        shadow.style.opacity = 0.5;
        shadow.style.zIndex = 9999998;
        shadow.style.pointerEvents = "unset";
      } else {
        const newDiv = document.createElement("div");
        newDiv.classList.add("tamkin-acc-shadow");
        newDiv.style.backgroundColor = "black";
        newDiv.style.position = "fixed";
        newDiv.style.opacity = 0;
        newDiv.style.left = 0;
        newDiv.style.top = 0;
        newDiv.style.bottom = 0;
        newDiv.style.right = 0;
        newDiv.style.transition = "300ms";
        newDiv.style.zIndex = 9999998;
        newDiv.style.pointerEvents = "unset";
        document.body.appendChild(newDiv);
        setTimeout(() => {
          newDiv.style.opacity = 0.5;
        }, 100);
      }
    }
    this.eventSubscribe();
  },

  toggleVoiceNavigation() {
    this.voiceNavigation = !this.voiceNavigation;
    this.eventSubscribe();
  },
  /*================= Update State ================ */
  eventSubscribe() {
    document.dispatchEvent(
      new CustomEvent(`tamkin-update-${storeName}`, { bubbles: true })
    );
  },
  subscribe(callback) {
    document.addEventListener(`tamkin-update-${storeName}`, () => callback());
  },
};

export default cardStore;
