// Import Store
import settingsStore from "../stores/settings.js";

// Imports Features
import Contrast from "./sdk/Contrast/Contrast.js";
import SmartContrast from "./sdk/SmartContrast/SmartContrast.js";
import PageStructure from "./sdk/PageStructure/PageStructure.js";
import HideImages from "./sdk/HideImages/HideImages.js";
import HighlightLinks from "./sdk/HighlightLinks/HighlightLinks.js";
import LineHeight from "./sdk/LineHeight/LineHeight.js";
import Saturation from "./sdk/Saturation/Saturation.js";
import BiggerText from "./sdk/BiggerText/BiggerText.js";
import Dyslexia from "./sdk/Dyslexia/Dyslexia.js";
import PauseAnimation from "./sdk/PauseAnimation/PauseAnimation.js";
import TextAlign from "./sdk/TextAlign/TextAlign.js";
import ReadingMode from "./sdk/ReadingMode/ReadingMode.js";
import Cursor from "./sdk/Cursor/Cursor.js";
import ReadingMask from "./sdk/ReadingMask/ReadingMask.js";
import TextSpacing from "./sdk/TextSpacing/TextSpacing.js";
import Tooltip from "./sdk/Tooltip/Tooltip.js";
import Dictionary from "./sdk/Dictionary/Dictionary.js";
import ScreenReader from "./sdk/ScreenReader/ScreenReader.js";
import Translate from "./sdk/Translate/Translate.js";
import VoiceNavigation from "./sdk/VoiceNavigation/VoiceNavigation.js";

(async () => {
  await settingsStore.getData(); // Get All Data In Api
  
  // Set Features In Object SDK
  const TamkinSDKAccessibility = {
    Contrast: settingsStore.activeContrast ? new Contrast() : null,
    SmartContrast: settingsStore.activeSmartContrast ? new SmartContrast() : null,
    PageStructure: settingsStore.activePageStructure ? new PageStructure() : null,
    HideImages: settingsStore.activeHideImages ? new HideImages() : null,
    HighlightLinks: settingsStore.activeHighlightLinks ? new HighlightLinks() : null,
    LineHeight: settingsStore.activeLineHeight ? new LineHeight() : null,
    Saturation: settingsStore.activeSaturation ? new Saturation() : null,
    BiggerText: settingsStore.activeBiggerText ? new BiggerText() : null,
    Dyslexia: settingsStore.activeDyslexia ? new Dyslexia() : null,
    PauseAnimation: settingsStore.activePauseAnimation ? new PauseAnimation() : null,
    TextAlign: settingsStore.activeTextAlign ? new TextAlign() : null,
    ReadingMode: settingsStore.activeReadingMode ? new ReadingMode() : null,
    Tooltip: settingsStore.activeTooltip ? new Tooltip() : null,
    Cursor: settingsStore.activeCursor ? new Cursor() : null,
    ReadingMask: settingsStore.activeReadingMask ? new ReadingMask() : null,
    Dictionary: settingsStore.activeDictionary ? new Dictionary() : null,
    ScreenReader: settingsStore.activeScreenReader ? new ScreenReader() : null,
    TextSpacing: settingsStore.activeTextSpacing ? new TextSpacing() : null,
    VoiceNavigation: settingsStore.activeVoiceNavigation ? new VoiceNavigation() : null,
    Translate: settingsStore.activeTranslate ? new Translate() : null,

    // Reset All
    Reset() {
      Object.values(this).forEach((feature) => {
        if (feature && typeof feature.Disable === "function") {
          feature.Disable();
        }
      });
    },
  };

  window.TamkinSDKAccessibility = TamkinSDKAccessibility;
})();
