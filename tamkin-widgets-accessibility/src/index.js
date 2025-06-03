import * as riot from "riot";

import widgetsAccessibility from "./tamkin-widget-accessibility.riot.html";
import tamkinAccessibility from "./components/tamkin-accessibility-card.riot.html";
import btnOpen from "./components/tamkin-btn-open.riot.html";
import tamkinLang from "./components/tamkin-lang.riot.html";
import tamkinProfiles from "./components/tamkin-profiles.riot.html";
import screenReader from "./components/features/tamkin-screen-reader.riot.html";
import pageStructure from "./components/features/tamkin-page-structure.riot.html";
import modalPageStructure from "./components/tamkin-modal-page-structure.riot.html";
import voiceNavigation from "./components/features/tamkin-voice-navigation.riot.html";
import modalVoiceNavigation from "./components/tamkin-modal-voice-navigation.riot.html";
import tamkinReset from "./components/features/tamkin-reset.riot.html";
import tamkinHideImages from "./components/features/tamkin-hide-images.riot.html";
import tamkinSmartContrast from "./components/features/tamkin-smart-contrast.riot.html";
import tamkinDictionary from "./components/features/tamkin-dictionary.riot.html";
import tamkinModalDictionary from "./components/tamkin-modal-dictionary.riot.html";
import tamkinHighlightLinks from "./components/features/tamkin-highlight-links.riot.html";
import tamkinLineHeight from "./components/features/tamkin-line-height.riot.html";
import tamkinSaturation from "./components/features/tamkin-saturation.riot.html";
import tamkinBiggerText from "./components/features/tamkin-bigger-text.riot.html";
import tamkinDyslexia from "./components/features/tamkin-dyslexia.riot.html";
import tamkinPauseAnimation from "./components/features/tamkin-pause-animation.riot.html";
import tamkinTextAlign from "./components/features/tamkin-text-align.riot.html";
import tamkinReadingMode from "./components/features/tamkin-reading-mode.riot.html";
import tamkinTooltip from "./components/features/tamkin-tooltip.riot.html";
import tamkinCursor from "./components/features/tamkin-cursor.riot.html";
import tamkinTextSpacing from "./components/features/tamkin-text-spacing.riot.html";
import tamkinContrast from "./components/features/tamkin-contrast.riot.html";
import tamkinZoomLens from "./components/features/tamkin-zoom-lens.riot.html";
import tamkinMode from "./components/tamkin-mode.riot.html";
import tamkinSize from "./components/tamkin-size.riot.html";
import tamkinAccessibilityCardLang from "./components/tamkin-accessibility-card-lang.riot.html";

riot.register("tamkin-widget-accessibility", widgetsAccessibility);
riot.register("tamkin-accessibility-card", tamkinAccessibility);
riot.register("tamkin-btn-open", btnOpen);
riot.register("tamkin-lang", tamkinLang);
riot.register("tamkin-profiles", tamkinProfiles);
riot.register("tamkin-screen-reader", screenReader);
riot.register("tamkin-page-structure", pageStructure);
riot.register("tamkin-modal-page-structure", modalPageStructure);
riot.register("tamkin-voice-navigation", voiceNavigation);
riot.register("tamkin-modal-voice-navigation", modalVoiceNavigation);
riot.register("tamkin-reset", tamkinReset);
riot.register("tamkin-hide-images", tamkinHideImages);
riot.register("tamkin-smart-contrast", tamkinSmartContrast);
riot.register("tamkin-dictionary", tamkinDictionary);
riot.register("tamkin-modal-dictionary", tamkinModalDictionary);
riot.register("tamkin-highlight-links", tamkinHighlightLinks);
riot.register("tamkin-line-height", tamkinLineHeight);
riot.register("tamkin-saturation", tamkinSaturation);
riot.register("tamkin-bigger-text", tamkinBiggerText);
riot.register("tamkin-dyslexia", tamkinDyslexia);
riot.register("tamkin-pause-animation", tamkinPauseAnimation);
riot.register("tamkin-text-align", tamkinTextAlign);
riot.register("tamkin-reading-mode", tamkinReadingMode);
riot.register("tamkin-tooltip", tamkinTooltip);
riot.register("tamkin-cursor", tamkinCursor);
riot.register("tamkin-text-spacing", tamkinTextSpacing);
riot.register("tamkin-contrast", tamkinContrast);
riot.register("tamkin-zoom-lens", tamkinZoomLens);
riot.register("tamkin-mode", tamkinMode);
riot.register("tamkin-size", tamkinSize);
riot.register("tamkin-accessibility-card-lang", tamkinAccessibilityCardLang);

riot.mount("tamkin-widget-accessibility");

import cardStore from "./stores/card.js";
const checkLoadingSdkAccessibility = setInterval(() => {
  if (cardStore.sdk) {
    class TamkinSDKAccessibility {
        constructor() {
            Object.assign(this, cardStore.sdk);
        }
    }
    window.TamkinSDKAccessibility = new TamkinSDKAccessibility();
    clearInterval(checkLoadingSdkAccessibility);
  }
}, 100);
