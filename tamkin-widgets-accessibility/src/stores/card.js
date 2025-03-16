import fileAudio from "../../assets/audio/open_audio.mp3";
import settingsStore from "../stores/settings.js";

const storeName = "cardStore";

const cardStore = {
  settingsStore,

  // States
  isOpen: true,
  oversized: localStorage.getItem('tamkin-acc-oversized') ? JSON.parse(localStorage.getItem('tamkin-acc-oversized')) : false,
  pageStructure: null,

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
    localStorage.setItem('tamkin-acc-oversized',JSON.stringify(this.oversized));
    this.eventSubscribe();
  },

  togglePageStructure(getData) {
    if(this.pageStructure) {
      this.pageStructure = null;
    } else {
      this.pageStructure = getData();
      console.log(this.pageStructure)
    }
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
