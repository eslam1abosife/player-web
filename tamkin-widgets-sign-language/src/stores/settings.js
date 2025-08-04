import { Color, Solver } from "../image_color.js";
import {
  apiGetAccessibility,
  apiGetLanguageDetector,
  apiGetPlayerSettings,
  apiPostIncreaseAccessibility,
  apiGetPlayer,
} from "tamkin-sdk-api";
const storeName = "settingsStore";
const settingsStore = {
  /*================= States ================ */
  account: "",
  doneLoading: false,
  widgetData: [],
  lang: "",
  showSelectorTranslate: "",
  doneLoadingSettings: false,
  playerSettings: "",
  positionMobile: "",
  positionDesktop: "",
  mode: "",
  modeActive: "",
  widgetDesktopActive: "",
  widgetMobileActive: "",
  imgBtn: "",
  mainColor: "",
  filterMainColor: "",
  valueFilterMainColor: "",
  sizeBtn: "",
  sound: "",
  contrast: "",
  activeContrast: "",
  background: "",
  backgroundActive: "",
  keyboardActive: "",
  openKeyboard: false,
  openKeyboard: false,
  checkplayerHighlight: "",
  speed: JSON.parse(window.localStorage.getItem("tamkin-sign-speed")) || 1,
  isChatOpen: false,

  /*================= Methods ================ */
  // Get Data From Api
  async getData(user_id) {
    const $this = this;
    try {
      const res = await apiGetAccessibility(
        user_id ? { headers: { "user-id": user_id } } : {}
      );

      // Set Data To State
      $this.widgetData = res.data;

      // Set Done Loading
      $this.doneLoading = true;

      // Set Lang
      $this.lang = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-language"
        )
        ?.features.find(
          (el) =>
            el.name == "deaf-customize-sign-language-list-list-sign-language"
        ).value;
      if ($this.lang === "auto detect language") {
        $this.lang = await $this.getLangWeb();
      }

      // Set Show Selector Translate
      $this.showSelectorTranslate = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-language"
        )
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-player-language-sign-language-show-language-selector-on-the-widget"
        );

      // Set Position Mobile
      $this.positionMobile = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-button-location")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-button-location-sign-language-button-location-mobile"
        );

      // Set Position Desktop
      $this.positionDesktop = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-button-location")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-button-location-sign-language-button-location-desktop"
        );

      // Set Mode
      if (JSON.parse(window.localStorage.getItem("tamkin-sign-mode"))) {
        $this.mode = JSON.parse(
          window.localStorage.getItem("tamkin-sign-mode")
        );
      } else {
        $this.mode = $this.widgetData.features
          .find(
            (feature) => feature.name === "deaf-customize-sign-language-mode"
          )
          ?.features.find(
            (el) =>
              el.name ==
              "deaf-customize-sign-language-mode-move-/-hide-sign-language-player"
          );
      }

      // Set Active Mode
      $this.modeActive = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-sign-language-mode")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-mode-move-/-hide-sign-language-player-button"
        );

      // Set Active Widget Desktop
      $this.widgetDesktopActive = $this.widgetData.features
        .find((feature) => feature.name === "deaf-setting-general-settings")
        ?.features.find(
          (el) =>
            el.name ===
            "deaf-setting-general-settings-player-enabled-on-this-site"
        );

      // Set Active Widget Mobile
      $this.widgetMobileActive = $this.widgetData.features
        .find((feature) => feature.name === "deaf-setting-general-settings")
        ?.features.find(
          (el) =>
            el.name ===
            "deaf-setting-general-settings-player-enabled-on-this-mobile"
        );

      // Set Image Button
      $this.imgBtn = $this.loadFile(
        $this.widgetData.features
          .find((feature) => feature.name === "deaf-customize-button-type")
          .features.find(
            (feature) =>
              feature.name ===
              "deaf-customize-button-type-sign-language-button-shape"
          )
          .tamkin_option_item_values.find(
            (el) =>
              el.value ===
              $this.widgetData.features
                .find(
                  (feature) => feature.name === "deaf-customize-button-type"
                )
                .features.find(
                  (feature) =>
                    feature.name ===
                    "deaf-customize-button-type-sign-language-button-shape"
                ).value
          ).icon
      );

      // Set Main Color
      $this.mainColor = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-button-color")
        ?.features.find(
          (el) =>
            el.name === "deaf-customize-button-color-sign-language-button-color"
        );
      $this.filterMainColor = $this.convertImgToColor(
        $this.mainColor.value.split(",")[0]
      );
      $this.valueFilterMainColor = $this.filterMainColor
        .replace(/filter:\s*/g, "")
        .replace(/;\s*$/, "");

      // Set Size Btn
      $this.sizeBtn = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-button-type")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-button-type-sign-language-player-button-size"
        );

      // Set Sund
      $this.sound = $this.widgetData.features
        .find((feature) => feature.name === "deaf-setting-general-settings")
        ?.features.find(
          (el) =>
            el.name === "deaf-setting-general-settings-player-sound-effects"
        );

      // Set Contrast
      if (JSON.parse(window.localStorage.getItem("tamkin-sign-contrast"))) {
        $this.contrast = JSON.parse(
          window.localStorage.getItem("tamkin-sign-contrast")
        );
      } else {
        $this.contrast = $this.widgetData.features
          .find(
            (feature) =>
              feature.name === "deaf-customize-sign-language-player-contrast"
          )
          ?.features.find(
            (el) =>
              el.name ==
              "deaf-customize-sign-language-player-contrast-sign-language-contrast-option"
          );
      }

      // Set Active Contrast
      $this.activeContrast = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-contrast"
        )
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-player-contrast-sign-language-contrast"
        );

      // Set Background
      if (JSON.parse(window.localStorage.getItem("tamkin-sign-background"))) {
        $this.background = JSON.parse(
          window.localStorage.getItem("tamkin-sign-background")
        );
      } else {
        $this.background = $this.widgetData.features
          .find(
            (feature) =>
              feature.name === "deaf-customize-sign-language-player-background"
          )
          ?.features.find(
            (el) =>
              el.name ==
              "deaf-customize-sign-language-player-background-sign-language-background-options"
          );
      }

      // Set Active Background
      $this.backgroundActive = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-background"
        )
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-background-sign-language-background"
        );

      // Set Active Keyboard
      $this.keyboardActive = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-keyboard"
        )
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-player-keyboard-sign-language-keyboard"
        );

      // Set Check Player Highlight
      $this.checkplayerHighlight = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-language"
        )
        ?.features.find(
          (el) =>
            el.name ===
            "deaf-customize-sign-language-player-language-sign-language-show-language-selector-on-the-widget"
        );
    } catch (error) {
      console.log(error);
    }

    this.eventSubscribe();
    this.updateChatStatus();
    window.addEventListener("tamkin-chat-bot-toggle", () =>
      this.updateChatStatus()
    );
  },

  updateChatStatus() {
    this.isChatOpen = localStorage.getItem("tamkin-chat-bot-open") === "true";
    this.eventSubscribe();
  },

  // Get Charactrer
  async getCharacter(user_id) {
    try {
      const res = await apiGetPlayer(
        "",
        user_id ? { headers: { "user-id": user_id } } : {}
      );
      this.character = res.data;
    } catch (error) {
      console.log(error);
    }
    this.eventSubscribe();
  },

  // Get Content From Api
  async getPlayerSettings() {
    try {
      const res = await apiGetPlayerSettings(this.lang);
      this.doneLoadingSettings = true;
      this.playerSettings = res.data;
    } catch (error) {
      console.log(error);
    } finally {
      this.eventSubscribe();
    }
  },

  // Get Languege From Api
  async getLangWeb() {
    try {
      const res = await apiGetLanguageDetector({
        method: "POST",
        body: {
          text:
            document.title ||
            document.querySelector('meta[name="description"]')?.content ||
            document.querySelector("h1")?.textContent ||
            document.querySelector("h2")?.textContent ||
            document.querySelector("div")?.textContent,
        },
      });
      return res.data.toLowerCase();
    } catch (error) {
      console.log(error);
    }
  },

  // Get File From Api
  loadFile(path) {
    return "https://tamkin.app" + path;
  },

  // Convert Color Image
  convertImgToColor(color) {
    let hex = color;
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => {
      return r + r + g + g + b + b;
    });
    const resultHex = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    const rgb = resultHex
      ? [
          parseInt(resultHex[1], 16),
          parseInt(resultHex[2], 16),
          parseInt(resultHex[3], 16),
        ]
      : null;

    let fin;
    if (rgb && rgb.length === 3) {
      const color = new Color(rgb[0], rgb[1], rgb[2]);
      const solver = new Solver(color);
      const result = solver.solve();

      fin = result.filter;
    }
    return fin;
  },

  // Toggle Speed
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
    window.localStorage.setItem(
      "tamkin-sign-speed",
      JSON.stringify($this.speed)
    );
  },

  // Toggle Contrast
  toggleContrast() {
    this.contrast.value === "dark"
      ? (this.contrast.value = "light")
      : (this.contrast.value = "dark");
    window.localStorage.setItem(
      "tamkin-sign-contrast",
      JSON.stringify(this.contrast)
    );
    this.reqStatistic(
      "deaf-customize-sign-language-player-contrast-sign-language-contrast",
      1
    );
    this.eventSubscribe();
  },

  // Toggle Background
  toggleBackground() {
    if (this.background.value === "option1") {
      this.background.value = "option2";
    } else if (this.background.value === "option2") {
      this.background.value = "option3";
    } else {
      this.background.value = "option1";
    }
    window.localStorage.setItem(
      "tamkin-sign-background",
      JSON.stringify(this.background)
    );
    this.reqStatistic(
      "deaf-customize-sign-language-background-sign-language-background",
      1
    );
    this.eventSubscribe();
  },

  // Toggle Mode
  toggleMode() {
    this.mode.value === "right"
      ? (this.mode.value = "left")
      : (this.mode.value = "right");
    window.localStorage.setItem("tamkin-sign-mode", JSON.stringify(this.mode));
    this.reqStatistic(
      "deaf-customize-sign-language-mode-move-/-hide-sign-language-player",
      1
    );
    this.eventSubscribe();
  },

  // Toggle Keyboard
  toggleKeyboard() {
    this.openKeyboard = !this.openKeyboard;

    // Send Requst Statistic
    if (this.openKeyboard) {
      this.reqStatistic(
        "deaf-customize-sign-language-player-keyboard-sign-language-keyboard",
        1
      );
    } else {
      this.reqStatistic(
        "deaf-customize-sign-language-player-keyboard-sign-language-keyboard",
        0
      );
    }

    // Remove Classes Font Keyboard In Inputs
    if (
      this.openKeyboard === false &&
      document.querySelectorAll(".tamkin-input-keyboard")
    ) {
      document
        .querySelectorAll(".tamkin-input-keyboard")
        .forEach((inp) => inp.classList.remove("tamkin-input-keyboard"));
    }
    this.eventSubscribe();
  },

  // Toggle Keyboard
  async reqStatistic(feature, enable) {
    try {
      const res = await apiPostIncreaseAccessibility({
        method: "POST",
        body: {
          feature: feature,
          enable: enable,
        },
      });
    } catch (error) {
      console.log(error);
    }
  },

  // Method Set Lang
  setLang(val) {
    this.lang = val;
    this.getPlayerSettings(val);
  },

  // Method Set Speed
  setSpeed(val) {
    this.speed = val;
    this.eventSubscribe();
  },

  // Method Set Account
  setAccount(val) {
    if (val) {
      this.account = val;
      this.eventSubscribe();
    }
  },

  // Method Set Character
  async setCharacter(val, user_id) {
    if (val) {
      try {
        const res = await apiGetPlayer(
          val,
          user_id ? { headers: { "user-id": user_id } } : {}
        );
        this.character = res.data;
      } catch (error) {
        console.log(error);
      }
      this.eventSubscribe();
    }
  },

  // Method Set Position Desktop
  setPositionDesktop(val) {
    if (val) {
      this.positionDesktop.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set Position Mobile
  setPositionMobile(val) {
    if (val) {
      this.positionMobile.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set Position Mode
  setPositionMode(val) {
    if (val) {
      this.mode.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set widget Desktop Active
  setWidgetDesktopActive(val) {
    if (val) {
      this.widgetDesktopActive.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set widget Mobile Active
  setwidgetMobileActive(val) {
    if (val) {
      this.widgetMobileActive.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set Sound Active
  setSoundActive(val) {
    if (val) {
      this.sound.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set keyboard Active
  setKeyboardActive(val) {
    if (val) {
      this.keyboardActive.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set Colro
  setColor(val) {
    if (val) {
      this.mainColor.value = val;
      this.filterMainColor = this.convertImgToColor(
        this.mainColor.value.split(",")[0]
      );
      this.valueFilterMainColor = this.filterMainColor
        .replace(/filter:\s*/g, "")
        .replace(/;\s*$/, "");
    }
  },

  // Method Set Btn Size
  setBtnSize(val) {
    if (val) {
      this.sizeBtn.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set contrast
  setContrast(val) {
    if (val) {
      this.contrast.value = val;
      this.eventSubscribe();
    }
  },

  // Method Set Background
  setBackground(val) {
    if (val) {
      this.background.value = val;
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
    document.addEventListener(`tamkin-update-${storeName}`, () => callback());
  },
};

export default settingsStore;
