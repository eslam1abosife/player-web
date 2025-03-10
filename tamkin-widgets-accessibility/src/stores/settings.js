import { Color, Solver } from "../image_color.js";
import {
  apiGetAccessibility,
  apiGetLanguageDetector,
  apiGetPlayerSettings,
  apiPostIncreaseAccessibility,
} from "tamkin-sdk-api";
const storeName = "settingsStore";
const settingsStore = {
  /*================= States ================ */
  doneLoading: false,
  widgetData: [],
  lang: "",
  doneLoadingSettings: false,
  playerSettings: "",
  positionMobile: "",
  positionDesktop: "",
  mode: "",
  modeActive: "",
  widgetDesktopActive: "",
  WidgetMobileActive: "",
  imgBtn: "",
  mainColor: "",
  filterMainColor: "",
  valueFilterMainColor: "",
  sizeBtn: "",
  sound: "",

  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
      var res = "";
      if (sessionStorage.getItem("tamkin-all-data-widget")) {
        res = await JSON.parse(
          sessionStorage.getItem("tamkin-all-data-widget")
        );
      } else {
        res = await apiGetAccessibility();
        sessionStorage.setItem("tamkin-all-data-widget", JSON.stringify(res));
      }

      // Set Data To State
      $this.widgetData = res.data;

      // Set Done Loading
      $this.doneLoading = true;

      // Set Lang
      $this.lang = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-language")
        ?.features.find(
          (el) => el.name === "acc-customize-language-list-of-languages"
        ).value;
      if ($this.lang === "auto detect language") {
        $this.lang = await $this.getLangWeb();
      }

      // Set Position Mobile
      $this.positionMobile = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-button-location")
        ?.features.find(
          (el) =>
            el.name == "acc-customize-button-location-button-location-mobile"
        );

      // Set Position Desktop
      $this.positionDesktop = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-button-location")
        ?.features.find(
          (el) =>
            el.name == "acc-customize-button-location-button-location-desktop"
        );

      // Set Mode
      $this.mode = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-accessibility-mode")
        ?.features.find(
          (el) =>
            el.name ===
            "acc-customize-accessibility-mode-move-/-hide-accessibility"
        );

      // Set Active Mode
      $this.modeActive = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-accessibility-mode")
        ?.features.find(
          (el) =>
            el.name ===
            "acc-customize-accessibility-mode-move-/-hide-accessibility-button"
        );

      // Set Active Widget Desktop
      $this.widgetDesktopActive = $this.widgetData.features
        .find((feature) => feature.name === "acc-setting-general-settings")
        ?.features.find(
          (el) =>
            el.name ===
            "acc-setting-general-settings-widget-enabled-on-this-site"
        );
console.log($this.widgetDesktopActive);
      // Set Active Widget Mobile
      $this.WidgetMobileActive = $this.widgetData.features
      .find(feature => feature.name === 'acc-setting-general-settings')?.features
      .find(el => el.name === 'acc-setting-general-settings-widget-enabled-on-mobile');

      // Set Image Button
      $this.imgBtn = $this.loadFile(
        $this.widgetData.features
          .find((feature) => feature.name === "acc-customize-button-type")
          .features.find(
            (feature) =>
              feature.name ===
              "acc-customize-button-type-button-shape"
          )
          .tamkin_option_item_values.find(
            (el) =>
              el.value ===
              $this.widgetData.features
                .find(
                  (feature) => feature.name === "acc-customize-button-type"
                )
                .features.find(
                  (feature) =>
                    feature.name ===
                    "acc-customize-button-type-button-shape"
                ).value
          ).icon
      );
 
      // Set Main Color
      $this.mainColor = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-button-color")
        ?.features.find(
          (el) =>
            el.name === "acc-customize-button-color-button-color"
        );
      $this.filterMainColor = $this.convertImgToColor(
        $this.mainColor.value.split(",")[0]
      );
      $this.valueFilterMainColor = $this.filterMainColor
        .replace(/filter:\s*/g, "")
        .replace(/;\s*$/, "");

      // Set Size Btn
      $this.sizeBtn = $this.widgetData.features
      .find(feature => feature.name === 'acc-customize-button-type')?.features.find(el => el.name == 'acc-customize-button-type-button-size')
      console.log($this.sizeBtn);
      // Set Sund
      $this.sound = $this.widgetData.features
      .find(feature => feature.name === 'acc-setting-general-settings')?.features
      .find(el => el.name === 'acc-setting-general-settings-sound-effects');
      console.log($this.sound);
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
    }finally {
      this.eventSubscribe();
      console.log(this.doneLoadingSettings)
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
    this.speed === 1 ? (this.speed = 1.5) : (this.speed = 1);
    window.changeSpeed(this.speed);
    this.eventSubscribe();
    window.localStorage.setItem("speed", JSON.stringify(this.speed));
  },

  // Toggle Contrast
  toggleContrast() {
    this.contrast.value === "dark"
      ? (this.contrast.value = "light")
      : (this.contrast.value = "dark");
    window.localStorage.setItem("contrast", JSON.stringify(this.contrast));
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
    window.localStorage.setItem("background", JSON.stringify(this.background));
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
    window.localStorage.setItem("mode", JSON.stringify(this.mode));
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
    this.getPlayerSettings();
  },

  // Method Set Speed
  setSpeed(val) {
    this.speed = val;
    console.log(this.speed);
    this.getPlayerSettings();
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
