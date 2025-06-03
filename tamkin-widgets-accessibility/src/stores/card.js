import fileAudio from "../../assets/audio/open_audio.mp3";
import settingsStore from "../stores/settings.js";
import tamkinSDKAccessibility from 'tamkin-sdk-accessibility'; 


const tamkinAcc = JSON.parse(localStorage.getItem("tamkin-acc")) || {};

const storeName = "cardStore";

const cardStore = {
  settingsStore,

  // States
  sdk: null,
  isOpen: false,
  isOpenLang: false,
  tamkinAcc: tamkinAcc,
  pageStructure: null,
  stopVoiceNavigation: false,
  textDictionary: null,
  localLang: (() => {
    try {
      const storegData = localStorage.getItem('tamkin-acc');
      const parsed = storegData ? JSON.parse(storegData) : {};
      return parsed['tamkin-acc-translate'] || false;
    } catch (e) {
      console.error('Error parsing tamkin-acc from localStorage:', e);
      return {};
    }
  })(),
  nowLang: {},
  enables: {
    screenReader: tamkinAcc["tamkin-acc-screen-reader"] || null,
    voiceNavigation: tamkinAcc["tamkin-acc-voice-navigation"] ? true : false,
    hideImages: tamkinAcc["tamkin-acc-hide-images"] ? true : false,
    smartContrast: tamkinAcc["tamkin-acc-smart-contrast"] ? true : false,
    dictionary: tamkinAcc["tamkin-acc-dictionary"] ? true : false,
    highlightLinks: tamkinAcc["tamkin-highlight-links"] ? true : false,
    lineHeight: tamkinAcc["tamkin-acc-line-height"] || null,
    saturation: tamkinAcc["tamkin-acc-Saturation"] || null,
    biggerText: tamkinAcc["tamkin-acc-bigger-text"] || null,
    dyslexia: tamkinAcc["tamkin-acc-dyslexia"] || null,
    pauseAnimation: tamkinAcc["tamkin-acc-pause-animation"] ? true : false,
    textAlign: tamkinAcc["tamkin-acc-text-align"] || null,
    readingMode: tamkinAcc["tamkin-acc-reading-mode"] || null,
    tooltip: tamkinAcc["tamkin-acc-tooltip"] ? true : false,
    cursor: tamkinAcc["tamkin-acc-cursor"] || null,
    textSpacing: tamkinAcc["tamkin-acc-text-spacing"] || null,
    contrast: tamkinAcc["tamkin-acc-contrast"] || null,
    translate: tamkinAcc["tamkin-acc-translate"] || null,
    zoomLens: tamkinAcc["tamkin-acc-zoomLens"] || null,
  },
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

  langToggler() {
    this.isOpenLang = !this.isOpenLang;
    this.eventSubscribe();
    if (
      this.settingsStore.sound.active == 1 &&
      this.settingsStore.sound.value == 1
    ) {
      const audio = new Audio(fileAudio);
      audio.play();
    }
  },

  resetEnables() {
    for (let key in this.enables) {
      this.enables[key] = null;
    }
    this.eventSubscribe();
  },

  setLocalLang(val) {
    this.localLang = val;
    this.eventSubscribe();
  },

  setNowLang(val) {
    this.nowLang = val;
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

  toggleScreenReader(val) {
    const lang = this.enables.translate || this.settingsStore.lang; 
    if (this.sdk.ScreenReader) {
      let $this = this;
      if (val) {
        if (val === "normal") {
          $this.sdk.ScreenReader.Normal(
            $this.settingsStore.lang,
            false
          );
          if (lang.toLowerCase() === 'ar') {
            $this.sdk.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة عادية"
            );
          } else {
            $this.sdk.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
          $this.enables.screenReader = "normal";
        } else {
          $this.sdk.ScreenReader.Disable();
          $this.enables.screenReader = null;
        }
      } else if (!$this.enables.screenReader) {
        $this.sdk.ScreenReader.Normal(
          $this.settingsStore.lang,
          false
        );
        if (lang.toLowerCase() === 'ar') {
            $this.sdk.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة عادية"
            );
          } else {
            $this.sdk.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
        $this.enables.screenReader = "normal";
      } else if ($this.enables.screenReader === "normal") {
        $this.sdk.ScreenReader.Fast(
          $this.settingsStore.lang,
          false
        );
       if (lang.toLowerCase() === 'ar') {
            $this.sdk.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة عالية"
            );
          } else {
            $this.sdk.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
        $this.enables.screenReader = "fast";
      } else if ($this.enables.screenReader === "fast") {
        $this.sdk.ScreenReader.Slow(
          $this.settingsStore.lang,
          false
        );
        if (lang.toLowerCase() === 'ar') {
            $this.sdk.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة بطيئة"
            );
          } else {
            $this.sdk.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
        $this.enables.screenReader = "slow";
      } else {
        $this.sdk.ScreenReader.Disable();
        $this.enables.screenReader = null;
      }
      this.eventSubscribe();
    }
  },

  toggleStopVoiceNavigation(val) {
    this.stopVoiceNavigation = val;
    this.eventSubscribe();
  },

  toggleVoiceNavigation() {
    this.enables.voiceNavigation = !this.enables.voiceNavigation;
    this.eventSubscribe();
  },

  toggleHideImages() {
    this.enables.hideImages = !this.enables.hideImages;
    this.eventSubscribe();
  },

  toggleSmartContrast() {
    if (this.sdk.SmartContrast) {
      let $this = this;
      if ($this.enables.smartContrast) {
        $this.sdk.SmartContrast.Disable();
        $this.enables.smartContrast = false;
      } else {
        $this.sdk.SmartContrast.Enable();
        $this.enables.smartContrast = true;
      }
      this.eventSubscribe();
    }
  },

  toggleDictionary() {
    this.enables.dictionary = !this.enables.dictionary;
    this.eventSubscribe();
  },

  setDictionary(val) {
    const shadow = document.querySelector(".tamkin-acc-shadow");
    this.textDictionary = val;
    if (this.textDictionary) {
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
    } else {
      if (shadow) {
        shadow.style.opacity = 0;
        shadow.style.zIndex = -9999998;
        shadow.style.pointerEvents = "none";
      }
    }
    this.eventSubscribe();
  },

  toggleHighlightLinks() {
    this.enables.highlightLinks = !this.enables.highlightLinks;
    this.eventSubscribe();
  },

  toggleLineHeight(val) {
    this.enables.lineHeight = val;
    this.eventSubscribe();
  },

  toggleSaturation(val) {
    if (this.sdk.Saturation) {
      let $this = this;
      if (val) {
        if (val === "low-saturation") {
          $this.sdk.Saturation.LowSaturation();
          $this.enables.saturation = "low-saturation";
        } else if (val === "high-saturation") {
          $this.sdk.Saturation.HighSaturation();
          $this.enables.saturation = "high-saturation";
        } else {
          $this.sdk.Saturation.Disable();
          $this.enables.saturation = null;
        }
      } else if (!$this.enables.saturation) {
        $this.sdk.Saturation.LowSaturation();
        $this.enables.saturation = "low-saturation";
      } else if ($this.enables.saturation === "low-saturation") {
        $this.sdk.Saturation.HighSaturation();
        $this.enables.saturation = "high-saturation";
      } else if ($this.enables.saturation === "high-saturation") {
        $this.sdk.Saturation.Desaturate();
        $this.enables.saturation = "desaturate";
      } else {
        $this.sdk.Saturation.Disable();
        $this.enables.saturation = null;
      }
      $this.eventSubscribe();
    }
  },

  toggleBiggerText(val) {
    if (this.sdk.BiggerText) {
      let $this = this;
      if (val) {
        if (val === "bigger-text-1") {
          $this.sdk.BiggerText.BiggerText1();
          $this.enables.biggerText = "bigger-text-1";
        } else {
          $this.sdk.BiggerText.Disable();
          $this.enables.biggerText = null;
        }
      } else if (!$this.enables.biggerText) {
        $this.sdk.BiggerText.BiggerText1();
        $this.enables.biggerText = "bigger-text-1";
      } else if ($this.enables.biggerText === "bigger-text-1") {
        $this.sdk.BiggerText.BiggerText2();
        $this.enables.biggerText = "bigger-text-2";
      } else if ($this.enables.biggerText === "bigger-text-2") {
        $this.sdk.BiggerText.BiggerText3();
        $this.enables.biggerText = "bigger-text-3";
      } else if ($this.enables.biggerText === "bigger-text-3") {
        $this.sdk.BiggerText.BiggerText4();
        $this.enables.biggerText = "bigger-text-4";
      } else {
        $this.sdk.BiggerText.Disable();
        $this.enables.biggerText = null;
      }
      this.eventSubscribe();
    }
  },

  toggleDyslexia(val) {
    if (this.sdk.Dyslexia) {
      let $this = this;
      if (val) {
        console.log(val);
        if (val === "dyslexia-friendly") {
          $this.sdk.Dyslexia.DyslexiaFriendly();
          $this.enables.dyslexia = "dyslexia-friendly";
        } else if (val === "legible-fonts") {
          $this.sdk.Dyslexia.LegibleFonts();
          $this.enables.dyslexia = "legible-fonts";
        } else {
          $this.sdk.Dyslexia.Disable();
          $this.enables.dyslexia = null;
        }
      } else if (!$this.enables.dyslexia) {
        $this.sdk.Dyslexia.DyslexiaFriendly();
        $this.enables.dyslexia = "dyslexia-friendly";
      } else if ($this.enables.dyslexia === "dyslexia-friendly") {
        $this.sdk.Dyslexia.LegibleFonts();
        $this.enables.dyslexia = "legible-fonts";
      } else {
        $this.sdk.Dyslexia.Disable();
        $this.enables.dyslexia = null;
      }
      this.eventSubscribe();
    }
  },

  togglePauseAnimation() {
    if (this.sdk.PauseAnimation) {
      let $this = this;
      if ($this.enables.pauseAnimation) {
        $this.sdk.PauseAnimation.Disable();
        $this.enables.pauseAnimation = false;
      } else {
        $this.sdk.PauseAnimation.Enable();
        $this.enables.pauseAnimation = true;
      }
      this.eventSubscribe();
    }
  },

  toggleTextAlign(val) {
    this.enables.textAlign = val;
    this.eventSubscribe();
  },

  toggleReadingMode(val) {
    this.enables.readingMode = val;
    this.eventSubscribe();
  },

  toggleTooltip() {
    if (this.sdk.Tooltip) {
      let $this = this;
      if ($this.enables.tooltip) {
        $this.sdk.Tooltip.Disable();
        $this.enables.tooltip = false;
      } else {
        $this.sdk.Tooltip.Enable();
        $this.enables.tooltip = true;
      }
      this.eventSubscribe();
    }
  },

  toggleCursor(val) {
    if (this.sdk.Cursor) {
      let $this = this;
      if (val) {
        if (val === "white-big-cursor") {
          $this.sdk.Cursor.WhiteBigCursor();
          $this.enables.cursor = "white-big-cursor";
        } else if (val === "reading-guide") {
          $this.sdk.Cursor.ReadingGuide();
          $this.enables.cursor = "reading-guide";
        } else if (val === "reading-mask") {
          $this.sdk.Cursor.ReadingMask();
          $this.enables.cursor = "reading-mask";
        } else {
          $this.sdk.Cursor.Disable();
          $this.enables.cursor = null;
        }
      } else if (!$this.enables.cursor) {
        $this.sdk.Cursor.WhiteBigCursor();
        $this.enables.cursor = "white-big-cursor";
      } else if ($this.enables.cursor === "white-big-cursor") {
        $this.sdk.Cursor.BlackBigCursor();
        $this.enables.cursor = "black-big-cursor";
      } else if ($this.enables.cursor === "black-big-cursor") {
        $this.sdk.Cursor.ReadingGuide();
        $this.enables.cursor = "reading-guide";
      } else if ($this.enables.cursor === "reading-guide") {
        $this.sdk.Cursor.ReadingMask();
        $this.enables.cursor = "reading-mask";
      } else {
        $this.sdk.Cursor.Disable();
        $this.enables.cursor = null;
      }
      this.eventSubscribe();
    }
  },

  toggleTextSpacing(val) {
    this.enables.textSpacing = val;
    this.eventSubscribe();
  },

  toggleContrast(val) {
    this.enables.contrast = val;
    this.eventSubscribe();
  },

    toggleZoomLens() {
    if (this.sdk.ZoomLens) {
      let $this = this;
      if ($this.enables.zoomLens) {
        $this.sdk.ZoomLens.Disable();
        $this.enables.zoomLens = false;
      } else {
        $this.sdk.ZoomLens.Enable();
        $this.enables.zoomLens = true;
      }
      this.eventSubscribe();
    }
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

tamkinSDKAccessibility.then((sdk) => {
  cardStore.sdk = sdk;
  cardStore.eventSubscribe();
})

export default cardStore;
