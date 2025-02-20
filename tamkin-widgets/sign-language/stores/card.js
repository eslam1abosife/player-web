import fileAudio from "@/audio/open_audio.mp3";
import settingsStore from '../stores/settings.js';

const storeName = "cardStore"; 

const cardStore = {
  settingsStore,

  // States
  activeCharacter: false,
  loaderCharacter: true,
  isOpen: false,
  
  // Methods
  cardToggler() {
    this.isOpen = !this.isOpen;
    this.activeCharacter = true;
    this.eventSubscribe()
    console.log(this.settingsStore.sound);
    if(this.settingsStore.sound.active == 1 && this.settingsStore.sound.value == 1) {
      const audio = new Audio(fileAudio);
      audio.play();
    }
  },
  doneLoader() {
    this.loaderCharacter = false;
    this.eventSubscribe()
  },

  /*================= Update State ================ */
  eventSubscribe() {
    document.dispatchEvent(new CustomEvent(`tamkin-update-${storeName}`, { bubbles: true }));
  },
  subscribe(callback) {
    document.addEventListener(`tamkin-update-${storeName}`, () => callback());
  },
};

export default cardStore;
