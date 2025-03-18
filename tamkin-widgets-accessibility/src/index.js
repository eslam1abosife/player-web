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

riot.register("tamkin-widget-accessibility", widgetsAccessibility);
riot.register("tamkin-accessibility-card", tamkinAccessibility);
riot.register("tamkin-btn-open", btnOpen);
riot.register("tamkin-screen-reader", screenReader);
riot.register("tamkin-page-structure", pageStructure);
riot.register("tamkin-modal-page-structure", modalPageStructure);
riot.register("tamkin-voice-navigation", voiceNavigation);
riot.register("tamkin-modal-voice-navigation", modalVoiceNavigation);
riot.register("tamkin-reset", tamkinReset);

riot.mount("tamkin-widget-accessibility");
