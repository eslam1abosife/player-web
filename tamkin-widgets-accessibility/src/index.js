import * as riot from "riot";

import widgetsAccessibility from "./tamkin-widget-accessibility.riot.html";
import tamkinAccessibility from "./components/tamkin-accessibility-card.riot.html";
import btnOpen from "./components/tamkin-btn-open.riot.html";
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

riot.register("tamkin-widget-accessibility", widgetsAccessibility);
riot.register("tamkin-accessibility-card", tamkinAccessibility);
riot.register("tamkin-btn-open", btnOpen);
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

riot.mount("tamkin-widget-accessibility");
