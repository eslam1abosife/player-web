import { apiGetAccessibility, apiGetLanguageDetector } from "tamkin-sdk-api";
const tamkinAcc = JSON.parse(localStorage.getItem("tamkin-acc")) || {};

// Imports Features
import Contrast from "../src/sdk/Contrast/Contrast.js";
import SmartContrast from "../src/sdk/SmartContrast/SmartContrast.js";
import PageStructure from "../src/sdk/PageStructure/PageStructure.js";
import HideImages from "../src/sdk/HideImages/HideImages.js";
import HighlightLinks from "../src/sdk/HighlightLinks/HighlightLinks.js";
import LineHeight from "../src/sdk/LineHeight/LineHeight.js";
import Saturation from "../src/sdk/Saturation/Saturation.js";
import BiggerText from "../src/sdk/BiggerText/BiggerText.js";
import Dyslexia from "../src/sdk/Dyslexia/Dyslexia.js";
import PauseAnimation from "../src/sdk/PauseAnimation/PauseAnimation.js";
import TextAlign from "../src/sdk/TextAlign/TextAlign.js";
import ReadingMode from "../src/sdk/ReadingMode/ReadingMode.js";
import Cursor from "../src/sdk/Cursor/Cursor.js";
import TextSpacing from "../src/sdk/TextSpacing/TextSpacing.js";
import Tooltip from "../src/sdk/Tooltip/Tooltip.js";
import Dictionary from "../src/sdk/Dictionary/Dictionary.js";
import ScreenReader from "../src/sdk/ScreenReader/ScreenReader.js";
import Translate from "../src/sdk/Translate/Translate.js";
import VoiceNavigation from "../src/sdk/VoiceNavigation/VoiceNavigation.js";
import ZoomLens from "../src/sdk/ZoomLens/ZoomLens.js";

const settingsStore = {
  /*================= States ================ */
  TamkinSDKAccessibility: {},
  doneLoading: false,
  widgetData: [],
  lang: "",
  highlightLang: null,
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
  contrast: null,
  activeContrast: false,
  dictionary: null,
  activeDictionary: false,
  highlightLinks: null,
  activeHighlightLinks: false,
  lineHeight: null,
  activeLineHeight: false,
  saturation: null,
  activeSaturation: false,
  biggerText: null,
  activeBiggerText: false,
  dyslexia: null,
  activeDyslexia: false,
  pauseAnimation: null,
  activePauseAnimation: false,
  textAlign: null,
  activeTextAlign: false,
  readingMode: null,
  activeReadingMode: false,
  tooltip: null,
  activeTooltip: false,
  cursor: null,
  activeCursor: false,
  textSpacing: null,
  activeTextSpacing: false,
  activeTranslate: false,

  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
      const user_id = document
        .querySelector("tamkin-widget-accessibility")
        .getAttribute("user_id");
      const res = await apiGetAccessibility(
        user_id ? { headers: { "user-id": user_id } } : {}
      );

      // Set Data To State
      $this.widgetData = res.data;

      // Set Done Loading
      $this.doneLoading = true;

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

      // selector Lang
      const datalang = $this.widgetData.features
        .find((feature) => feature.name === "acc-customize-language")
        ?.features.find(
          (el) =>
            el.name ===
            "acc-customize-language-show-language-selector-on-the-widget"
        );
      $this.highlightLang = datalang.value == 1 && datalang.active == 1;

      // Set Data Adons
      $this.addons = $this.widgetData.features.find(
        (feature) => feature.name === "acc-addons-main-menu"
      );

      // Set Active Screen Reader
      $this.screenReader = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-screen-reader"
      );
      $this.activeScreenReader =
        $this.screenReader.value == 1 && $this.screenReader.active == 1
          ? true
          : false;

      // Set Active Page Structure
      $this.pageStructure = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-page-structure"
      );
      $this.activePageStructure =
        $this.pageStructure.value == 1 && $this.pageStructure.active == 1
          ? true
          : false;

      // Set Active Voice Navigation
      $this.voiceNavigation = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-voice-navigation"
      );
      $this.activeVoiceNavigation =
        $this.voiceNavigation.value == 1 && $this.voiceNavigation.active == 1
          ? true
          : false;

      // Set Active Hide Images
      $this.hideImages = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-hide-images"
      );
      $this.activeHideImages =
        $this.hideImages.value == 1 && $this.hideImages.active == 1
          ? true
          : false;

      // Set Active Smart Contrast
      $this.smartContrast = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-smart-contrast"
      );
      $this.activeSmartContrast =
        $this.smartContrast.value == 1 && $this.smartContrast.active == 1
          ? true
          : false;

      // Set Active Contrast
      $this.contrast = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-contrast"
      );
      $this.activeContrast =
        $this.contrast.value == 1 && $this.contrast.active == 1 ? true : false;

      // Set Active Dictionary
      $this.dictionary = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-dictionary"
      );
      $this.activeDictionary =
        $this.dictionary.value == 1 && $this.dictionary.active == 1
          ? true
          : false;

      // Set Active highlight Links
      $this.highlightLinks = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-highlight-links"
      );
      $this.activeHighlightLinks =
        $this.highlightLinks.value == 1 && $this.highlightLinks.active == 1
          ? true
          : false;

      // Set Active Line Height
      $this.lineHeight = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-line-height"
      );
      $this.activeLineHeight =
        $this.lineHeight.value == 1 && $this.lineHeight.active == 1
          ? true
          : false;

      // Set Active Line Height
      $this.saturation = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-saturation"
      );
      $this.activeSaturation =
        $this.saturation.value == 1 && $this.saturation.active == 1
          ? true
          : false;

      // Set Active Bigger Text
      $this.biggerText = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-bigger-text"
      );
      $this.activeBiggerText =
        $this.biggerText.value == 1 && $this.biggerText.active == 1
          ? true
          : false;

      // Set Active Dyslexia
      $this.dyslexia = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-dyslexia"
      );
      $this.activeDyslexia =
        $this.dyslexia.value == 1 && $this.dyslexia.active == 1 ? true : false;

      // Set Active Pause Animation
      $this.pauseAnimation = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-pause-animation"
      );
      $this.activePauseAnimation =
        $this.pauseAnimation.value == 1 && $this.pauseAnimation.active == 1
          ? true
          : false;

      // Set Active Text Align
      $this.textAlign = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-text-align"
      );
      $this.activeTextAlign =
        $this.textAlign.value == 1 && $this.textAlign.active == 1
          ? true
          : false;

      // Set Active Reading Mode
      $this.readingMode = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-reading-mode"
      );
      $this.activeReadingMode =
        $this.readingMode.value == 1 && $this.readingMode.active == 1
          ? true
          : false;

      // Set Active Tooltip
      $this.tooltip = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-tooltip"
      );
      $this.activeTooltip =
        $this.tooltip.value == 1 && $this.tooltip.active == 1 ? true : false;

      // Set Active Cursor
      $this.cursor = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-cursor"
      );
      $this.activeCursor =
        $this.cursor.value == 1 && $this.cursor.active == 1 ? true : false;

      // Set Active Text Spacing
      $this.textSpacing = $this.addons.features.find(
        (feature) => feature.name === "acc-addons-main-menu-text-spacing"
      );
      $this.activeTextSpacing =
        $this.textSpacing.value == 1 && $this.textSpacing.active == 1
          ? true
          : false;

      // Set Active Translate
      $this.activeTranslate = true;

      // Set Features In Object SDK
      $this.TamkinSDKAccessibility = {
        Contrast: $this.activeContrast ? new Contrast() : null,
        SmartContrast: $this.activeSmartContrast
          ? new SmartContrast()
          : null,
        PageStructure: $this.activePageStructure
          ? new PageStructure()
          : null,
        HideImages: $this.activeHideImages ? new HideImages() : null,
        HighlightLinks: $this.activeHighlightLinks
          ? new HighlightLinks()
          : null,
        LineHeight: $this.activeLineHeight ? new LineHeight() : null,
        Saturation: $this.activeSaturation ? new Saturation() : null,
        BiggerText: $this.activeBiggerText ? new BiggerText() : null,
        Dyslexia: $this.activeDyslexia ? new Dyslexia() : null,
        PauseAnimation: $this.activePauseAnimation
          ? new PauseAnimation()
          : null,
        TextAlign: $this.activeTextAlign ? new TextAlign() : null,
        ReadingMode: $this.activeReadingMode ? new ReadingMode() : null,
        Tooltip: $this.activeTooltip ? new Tooltip() : null,
        Cursor: $this.activeCursor ? new Cursor() : null,
        Dictionary: $this.activeDictionary ? new Dictionary() : null,
        ScreenReader: $this.activeScreenReader
          ? new ScreenReader()
          : null,
        TextSpacing: $this.activeTextSpacing ? new TextSpacing() : null,
        VoiceNavigation: $this.activeVoiceNavigation
          ? new VoiceNavigation()
          : null,
        Translate: $this.activeTranslate ? new Translate() : null,
        ZoomLens:  new ZoomLens(),

        // Reset All
        Reset() {
          Object.values(this).forEach((feature) => {
            if (feature && typeof feature.Disable === "function") {
              feature.Disable();
            }
          });
        },
      };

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
