import { Color, Solver } from "@/image_color.js";

const storeName = "settingsStore";

const settingsStore = {
  // States
  doneLoading: false,
  widgetData: [],
  lang: "",
  doneLoadingSettings: false,
  playerSettings: "",
  positionMobile: "",
  positionDesktop: "",
  mode: "",
  activeMode: "",
  activeWidgetDesktop: "",
  activeWidgetMobile: "",
  imgBtn: "",
  mainColor: "",
  filterMainColor: "",
  sizeBtn: "",
  sound: "",
  contrast: "",
  activeContrast: "",
  background: "",
  backgroundActive: "",

  // Methods
  async getData() {
    const $this = this;
    try {
      const res = await fetch(
        "https://api.tamkin.app/v1/api/Widget/GetAccessibility"
      );
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      // Set Done Loading
      $this.doneLoading = true;

      // Set Data To State
      $this.widgetData = data.data;
      console.log($this.widgetData);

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
      $this.mode = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-sign-language-mode")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-mode-move-/-hide-sign-language-player"
        );

      // Set Active Mode
      $this.activeMode = $this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-sign-language-mode")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-mode-move-/-hide-sign-language-player-button"
        ).value;

      // Set Active Widget Desktop
      $this.activeWidgetDesktop = $this.widgetData.features
        .find((feature) => feature.name === "deaf-setting-general-settings")
        ?.features.find(
          (el) =>
            el.name ===
            "deaf-setting-general-settings-player-enabled-on-this-site"
        );

      // Set Active Widget Mobile
      $this.activeWidgetMobile = $this.widgetData.features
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
              data.data.features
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
      const resBackground = $this.widgetData.features
        .find(
          (feature) =>
            feature.name === "deaf-customize-sign-language-player-background"
        )
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-player-background-sign-language-background-options"
        );
      $this.background = resBackground.tamkin_option_item_values.find(
        (item) => item.value == resBackground.value
      ).title;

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
    } catch {
      console.log("error", error);
    }

    this.eventSubscribe();
  },

  loadFile(path) {
    return "https://tamkin.app" + path;
  },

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

  async getLangWeb() {
    try {
      const res = await fetch(
        "https://api.tamkin.app/v1/api/Widget/LanguageDetector",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text:
              document.title ||
              document.querySelector('meta[name="description"]')?.content ||
              document.querySelector("h1")?.textContent ||
              document.querySelector("h2")?.textContent ||
              document.querySelector("div")?.textContent,
          }),
        }
      );
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      return data.data;
    } catch (error) {
      console.log("error", error);
    }
  },

  async getPlayerSettings() {
    try {
      const res = await fetch(
        `https://api.tamkin.app/v1/api/Widget/playerSettings?lang=${this.lang}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      this.doneLoadingSettings = true;
      this.playerSettings = data.data;
    } catch (error) {
      console.log("error", error);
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

export default settingsStore;
