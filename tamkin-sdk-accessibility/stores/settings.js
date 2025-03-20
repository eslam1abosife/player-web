import { apiGetAccessibility, apiGetLanguageDetector } from "tamkin-sdk-api";

const settingsStore = {
  /*================= States ================ */
  doneLoading: false,
  widgetData: [],
  lang: "",
  addons: null,
  screenReader: null,
  activeScreenReader: false,
  pageStructure: null,
  activePageStructure: false,
  voiceNavigation: null,
  activeVoiceNavigation: false,
  hideImages: null,
  activeHideImages: false,
  smartContrast: null,
  activeSmartContrast: false,
  dictionary: null,
  activeDictionary: false,
  highlightLinks: null,
  activeHighlightLinks: false,
  lineHeight: null,
  activeLineHeight: false,
  saturation: null,
  activeSaturation: false,

  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
        const res = await apiGetAccessibility();
        sessionStorage.setItem("tamkin-all-data-widget", JSON.stringify(res));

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

      // Set Data Adons
      $this.addons = $this.widgetData.features
      .find(
        (feature) =>
          feature.name === "acc-addons-main-menu"
      );

      // Set Active Screen Reader
      $this.screenReader = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-screen-reader"
      );
      $this.activeScreenReader = $this.screenReader.value == 1 && $this.screenReader.active == 1 ? true : false;

      // Set Active Page Structure
      $this.pageStructure = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-page-structure"
      );
      $this.activePageStructure = $this.pageStructure.value == 1 && $this.pageStructure.active == 1 ? true : false;

      // Set Active Voice Navigation
      $this.voiceNavigation = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-voice-navigation"
      );
      $this.activeVoiceNavigation = $this.voiceNavigation.value == 1 && $this.voiceNavigation.active == 1 ? true : false;

      // Set Active Hide Images
      $this.hideImages = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-hide-images"
      );
      $this.activeHideImages = $this.hideImages.value == 1 && $this.hideImages.active == 1 ? true : false;

      // Set Active Smart Contrast
      $this.smartContrast = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-smart-contrast"
      );
      $this.activeSmartContrast = $this.smartContrast.value == 1 && $this.smartContrast.active == 1 ? true : false;

      // Set Active Dictionary
      $this.dictionary = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-dictionary"
      );
      $this.activeDictionary = $this.dictionary.value == 1 && $this.dictionary.active == 1 ? true : false;
      
      // Set Active highlight Links
      $this.highlightLinks = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-highlight-links"
      );
      $this.activeHighlightLinks = $this.highlightLinks.value == 1 && $this.highlightLinks.active == 1 ? true : false;
      
      // Set Active Line Height
      $this.lineHeight = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-line-height"
      );
      $this.activeLineHeight = $this.lineHeight.value == 1 && $this.lineHeight.active == 1 ? true : false;
      
      // Set Active Line Height
      $this.saturation = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-saturation"
      );
      $this.activeSaturation = $this.saturation.value == 1 && $this.saturation.active == 1 ? true : false;
      
    } catch (error) {
      console.log(error);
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
};

export default settingsStore;
