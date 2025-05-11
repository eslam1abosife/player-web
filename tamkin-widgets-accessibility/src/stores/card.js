import fileAudio from "../../assets/audio/open_audio.mp3";
import settingsStore from "../stores/settings.js";
const tamkinAcc = JSON.parse(localStorage.getItem("tamkin-acc")) || {};

const storeName = "cardStore";

const cardStore = {
  settingsStore,

  // States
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
    readingMask: tamkinAcc["tamkin-acc-reading-mask"] ? true : false,
    textSpacing: tamkinAcc["tamkin-acc-text-spacing"] || null,
    contrast: tamkinAcc["tamkin-acc-contrast"] || null,
    translate: tamkinAcc["tamkin-acc-translate"] || null,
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
    if (window.TamkinSDKAccessibility.ScreenReader) {
      let $this = this;
      if (val) {
        if (val === "normal") {
          window.TamkinSDKAccessibility.ScreenReader.Normal(
            $this.settingsStore.lang,
            false
          );
          if (lang.toLowerCase() === 'ar') {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة عادية"
            );
          } else {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
          $this.enables.screenReader = "normal";
        } else {
          window.TamkinSDKAccessibility.ScreenReader.Disable();
          $this.enables.screenReader = null;
        }
      } else if (!$this.enables.screenReader) {
        window.TamkinSDKAccessibility.ScreenReader.Normal(
          $this.settingsStore.lang,
          false
        );
        if (lang.toLowerCase() === 'ar') {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة عادية"
            );
          } else {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
        $this.enables.screenReader = "normal";
      } else if ($this.enables.screenReader === "normal") {
        window.TamkinSDKAccessibility.ScreenReader.Fast(
          $this.settingsStore.lang,
          false
        );
       if (lang.toLowerCase() === 'ar') {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة عالية"
            );
          } else {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
        $this.enables.screenReader = "fast";
      } else if ($this.enables.screenReader === "fast") {
        window.TamkinSDKAccessibility.ScreenReader.Slow(
          $this.settingsStore.lang,
          false
        );
        if (lang.toLowerCase() === 'ar') {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "قارئ شاشة تمكين سرعة بطيئة"
            );
          } else {
            window.TamkinSDKAccessibility.ScreenReader.speakText(
              "Tamkin screen reader normal speed"
            );
          }
        $this.enables.screenReader = "slow";
      } else {
        window.TamkinSDKAccessibility.ScreenReader.Disable();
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
    if (window.TamkinSDKAccessibility.SmartContrast) {
      let $this = this;
      if ($this.enables.smartContrast) {
        window.TamkinSDKAccessibility.SmartContrast.Disable();
        $this.enables.smartContrast = false;
      } else {
        window.TamkinSDKAccessibility.SmartContrast.Enable();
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
    if (window.TamkinSDKAccessibility.Saturation) {
      let $this = this;
      if (val) {
        if (val === "low-saturation") {
          window.TamkinSDKAccessibility.Saturation.LowSaturation();
          $this.enables.saturation = "low-saturation";
        } else if (val === "high-saturation") {
          window.TamkinSDKAccessibility.Saturation.HighSaturation();
          $this.enables.saturation = "high-saturation";
        } else {
          window.TamkinSDKAccessibility.Saturation.Disable();
          $this.enables.saturation = null;
        }
      } else if (!$this.enables.saturation) {
        window.TamkinSDKAccessibility.Saturation.LowSaturation();
        $this.enables.saturation = "low-saturation";
      } else if ($this.enables.saturation === "low-saturation") {
        window.TamkinSDKAccessibility.Saturation.HighSaturation();
        $this.enables.saturation = "high-saturation";
      } else if ($this.enables.saturation === "high-saturation") {
        window.TamkinSDKAccessibility.Saturation.Desaturate();
        $this.enables.saturation = "desaturate";
      } else {
        window.TamkinSDKAccessibility.Saturation.Disable();
        $this.enables.saturation = null;
      }
      $this.eventSubscribe();
    }
  },

  toggleBiggerText(val) {
    if (window.TamkinSDKAccessibility.BiggerText) {
      let $this = this;
      if (val) {
        if (val === "bigger-text-1") {
          window.TamkinSDKAccessibility.BiggerText.BiggerText1();
          $this.enables.biggerText = "bigger-text-1";
        } else {
          window.TamkinSDKAccessibility.BiggerText.Disable();
          $this.enables.biggerText = null;
        }
      } else if (!$this.enables.biggerText) {
        window.TamkinSDKAccessibility.BiggerText.BiggerText1();
        $this.enables.biggerText = "bigger-text-1";
      } else if ($this.enables.biggerText === "bigger-text-1") {
        window.TamkinSDKAccessibility.BiggerText.BiggerText2();
        $this.enables.biggerText = "bigger-text-2";
      } else if ($this.enables.biggerText === "bigger-text-2") {
        window.TamkinSDKAccessibility.BiggerText.BiggerText3();
        $this.enables.biggerText = "bigger-text-3";
      } else if ($this.enables.biggerText === "bigger-text-3") {
        window.TamkinSDKAccessibility.BiggerText.BiggerText4();
        $this.enables.biggerText = "bigger-text-4";
      } else {
        window.TamkinSDKAccessibility.BiggerText.Disable();
        $this.enables.biggerText = null;
      }
      this.eventSubscribe();
    }
  },

  toggleDyslexia(val) {
    if (window.TamkinSDKAccessibility.Dyslexia) {
      let $this = this;
      if (val) {
        console.log(val);
        if (val === "dyslexia-friendly") {
          window.TamkinSDKAccessibility.Dyslexia.DyslexiaFriendly();
          $this.enables.dyslexia = "dyslexia-friendly";
        } else if (val === "legible-fonts") {
          window.TamkinSDKAccessibility.Dyslexia.LegibleFonts();
          $this.enables.dyslexia = "legible-fonts";
        } else {
          window.TamkinSDKAccessibility.Dyslexia.Disable();
          $this.enables.dyslexia = null;
        }
      } else if (!$this.enables.dyslexia) {
        window.TamkinSDKAccessibility.Dyslexia.DyslexiaFriendly();
        $this.enables.dyslexia = "dyslexia-friendly";
      } else if ($this.enables.dyslexia === "dyslexia-friendly") {
        window.TamkinSDKAccessibility.Dyslexia.LegibleFonts();
        $this.enables.dyslexia = "legible-fonts";
      } else {
        window.TamkinSDKAccessibility.Dyslexia.Disable();
        $this.enables.dyslexia = null;
      }
      this.eventSubscribe();
    }
  },

  togglePauseAnimation() {
    if (window.TamkinSDKAccessibility.PauseAnimation) {
      let $this = this;
      if ($this.enables.pauseAnimation) {
        window.TamkinSDKAccessibility.PauseAnimation.Disable();
        $this.enables.pauseAnimation = false;
      } else {
        window.TamkinSDKAccessibility.PauseAnimation.Enable();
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
    if (window.TamkinSDKAccessibility.Tooltip) {
      let $this = this;
      if ($this.enables.tooltip) {
        window.TamkinSDKAccessibility.Tooltip.Disable();
        $this.enables.tooltip = false;
      } else {
        window.TamkinSDKAccessibility.Tooltip.Enable();
        $this.enables.tooltip = true;
      }
      this.eventSubscribe();
    }
  },

  toggleCursor(val) {
    if (window.TamkinSDKAccessibility.Cursor) {
      let $this = this;
      if (val) {
        if (val === "white-big-cursor") {
          window.TamkinSDKAccessibility.Cursor.WhiteBigCursor();
          $this.enables.cursor = "white-big-cursor";
        } else if (val === "reading-guide") {
          window.TamkinSDKAccessibility.Cursor.ReadingGuide();
          $this.enables.cursor = "reading-guide";
        } else {
          window.TamkinSDKAccessibility.Cursor.Disable();
          $this.enables.cursor = null;
        }
      } else if (!$this.enables.cursor) {
        window.TamkinSDKAccessibility.Cursor.WhiteBigCursor();
        $this.enables.cursor = "white-big-cursor";
      } else if ($this.enables.cursor === "white-big-cursor") {
        window.TamkinSDKAccessibility.Cursor.BlackBigCursor();
        $this.enables.cursor = "black-big-cursor";
      } else if ($this.enables.cursor === "black-big-cursor") {
        window.TamkinSDKAccessibility.Cursor.ReadingGuide();
        $this.enables.cursor = "reading-guide";
      } else {
        window.TamkinSDKAccessibility.Cursor.Disable();
        $this.enables.cursor = null;
      }
      this.eventSubscribe();
    }
  },

  toggleReadingMask() {
    if (window.TamkinSDKAccessibility.ReadingMask) {
      let $this = this;
      if ($this.enables.readingMask) {
        window.TamkinSDKAccessibility.ReadingMask.Disable();
        $this.enables.readingMask = false;
      } else {
        window.TamkinSDKAccessibility.ReadingMask.Enable();
        $this.enables.readingMask = true;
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
