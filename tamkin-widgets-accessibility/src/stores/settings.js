import { Color, Solver } from "../image_color.js";
import {
  apiGetLanguageDetector,
  apiGetPlayerSettings,
  apiPostIncreaseAccessibility,
  apiGetAccessibility,
} from "tamkin-sdk-api";
const tamkinAcc = JSON.parse(localStorage.getItem("tamkin-acc")) || {};

const storeName = "settingsStore";
const settingsStore = {
  /*================= States ================ */
  doneLoading: false,
  widgetData: [],
  profiles: [],
  languages: "",
  langApi: "",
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
  imgBtnTrans: "",
  mainColor: "",
  filterMainColor: "",
  valueFilterMainColor: "",
  sizeBtn: "",
  sound: "",
  oversized: "",
  showSupport: "",
  threeColumnLayout: "",
  showProfile: "",
  showLogo: "",
  modalLang: "",
  modalLangIcon: "",

  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
      // var res = "";
      // if (sessionStorage.getItem("tamkin-all-data-widget")) {
      //   res = await JSON.parse(
      //     sessionStorage.getItem("tamkin-all-data-widget")
      //   );
      // } else {
      //   res = await apiGetAccessibility();
      //   sessionStorage.setItem("tamkin-all-data-widget", JSON.stringify(res));
      // }

      const res = await apiGetAccessibility();

      // Set Data To State
      $this.widgetData = res.data;

      // Set Done Loading
      $this.doneLoading = true;

      // Set languages
      $this.languages = $this.widgetData.languages;

      // Set Lang Api
      $this.langApi = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-language")
        ?.features.find(
          (el) => el.name === "acc-customize-language-list-of-languages"
        ).value;
      if ($this.lang === "auto detect language") {
        $this.lang = await $this.getLangWeb();
      }

      // Set Lang
      $this.lang =
        tamkinAcc["tamkin-acc-translate"] ||
        $this.widgetData.features
          .find((feature) => feature.name === "acc-customize-language")
          ?.features.find(
            (el) => el.name === "acc-customize-language-list-of-languages"
          ).value;
      if ($this.lang === "auto detect language") {
        $this.lang = await $this.getLangWeb();
      }

      // Set Profiles
      $this.profiles = $this.widgetData.features.find(
        (feature) => feature.name === "acc-addons-accessibility-profiles"
      )?.features;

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
      $this.mode =
        JSON.parse(window.localStorage.getItem("tamkin-acc-mode")) ||
        $this.widgetData.features
          .find(
            (feature) => feature.name === "acc-customize-accessibility-mode"
          )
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

      // Set Active Widget Mobile
      $this.WidgetMobileActive = $this.widgetData.features
        .find((feature) => feature.name === "acc-setting-general-settings")
        ?.features.find(
          (el) =>
            el.name === "acc-setting-general-settings-widget-enabled-on-mobile"
        );

      // Set Image Button
      $this.imgBtn = $this.loadFile(
        $this.widgetData.features
          .find((feature) => feature.name === "acc-customize-button-type")
          .features.find(
            (feature) =>
              feature.name === "acc-customize-button-type-button-shape"
          )
          .tamkin_option_item_values.find(
            (el) =>
              el.value ===
              $this.widgetData.features
                .find((feature) => feature.name === "acc-customize-button-type")
                .features.find(
                  (feature) =>
                    feature.name === "acc-customize-button-type-button-shape"
                ).value
          ).icon
      );

      // Set Image Button Translate
      const obptionImgTrans = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-translations-button")
        .features.find(
          (feature) =>
            feature.name ===
            "acc-customize-translations-button-translation-button-as-default-button"
        ).value;
      $this.imgBtnTrans = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-translations-button")
        .features.find(
          (feature) =>
            feature.name ===
            "acc-customize-translations-button-translation-button-as-default-button"
        )
        .tamkin_option_item_values.find(
          (feature) => feature.value === obptionImgTrans
        );

      // Set Main Color
      $this.mainColor = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-button-color")
        ?.features.find(
          (el) => el.name === "acc-customize-button-color-button-color"
        );
      $this.filterMainColor = $this.convertImgToColor(
        $this.mainColor.value.split(",")[0]
      );
      $this.valueFilterMainColor = $this.filterMainColor
        .replace(/filter:\s*/g, "")
        .replace(/;\s*$/, "");

      // Set Size Btn
      $this.sizeBtn = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-button-type")
        ?.features.find(
          (el) => el.name == "acc-customize-button-type-button-size"
        );

      // Set Sund
      $this.sound = $this.widgetData.features
        .find((feature) => feature.name === "acc-setting-general-settings")
        ?.features.find(
          (el) => el.name === "acc-setting-general-settings-sound-effects"
        );

      // Set Oversized
      const activeOversized = $this.widgetData.features
        .find(
          (feature) => feature.name === "acc-customize-widget-customization-"
        )
        ?.features.find(
          (el) =>
            el.name === "acc-customize-widget-customization--oversized-widget"
        );

      // Set Support
      $this.showSupport = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-menu-customization")
        ?.features.find(
          (el) => el.name === "acc-customize-menu-customization-hide-support"
        );

      // Set Three column Layout
      $this.threeColumnLayout = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-widget-customization-")
        ?.features.find(
          (el) => el.name === "acc-customize-widget-customization--3-column-layout-widget"
        );

      // Set Show Profile
      $this.showProfile = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-widget-customization-")
        ?.features.find(
          (el) => el.name === "acc-customize-widget-customization--accessibility-profiles"
        );

      // Set Show Logo
      $this.showLogo = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-menu-customization")
        ?.features.find(
          (el) => el.name === "acc-customize-menu-customization-hide-logo"
        );

      // Set Modal Lang
      $this.modalLang = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-translations-button")
        ?.features.find(
          (el) => el.name === "acc-customize-translations-button-position-translation-button-above"
        );

        $this.modalLangIcon = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-translations-button")
        ?.features.find(
          (el) => el.name === "acc-customize-translations-button-translation-button-as-default-button"
        ).tamkin_option_item_values.find((feature)=> (feature.active == 1 && feature.is_default == 1));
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

  // Statistic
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

  // toggle Oversized
  toggleOversized() {
    this.oversized = !this.oversized;
    localStorage.setItem(
      "tamkin-acc-oversized",
      JSON.stringify(this.oversized)
    );
    this.eventSubscribe();
  },

  // Toggle Mode
  toggleMode(val, storge = true) {
    this.mode.value = val;
    if (storge) {
      window.localStorage.setItem("tamkin-acc-mode", JSON.stringify(this.mode));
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

export default settingsStore;
