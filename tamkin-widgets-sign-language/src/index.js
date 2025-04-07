// Riot
import * as riot from "riot";

// Components
import widgetsSignLanguage from "./tamkin-widget-sign-language.riot.html";
import controlsCard from "./components/controls-card.riot.html";
import rate from "./components/rate.riot.html";
import btnsSettings from "./components/btns-settings.riot.html";
import btnOpen from "./components/btn-open.riot.html";
import character from "./components/tamkin-character.riot.html";
import characterRiot from "tamkin-sdk-character";
import tamkinKeyboard from "tamkin-sdk-keyboard";

// Components Registration
riot.register("tamkin-sdk-character", characterRiot);
riot.register("tamkin-sdk-keyboard", tamkinKeyboard);
riot.register("tamkin-rate", rate);
riot.register("tamkin-character", character);
riot.register("btn-open", btnOpen);
riot.register("btns-settings", btnsSettings);
riot.register("controls-card", controlsCard);
riot.register("tamkin-widgets-sign-language", widgetsSignLanguage);

riot.mount("tamkin-widgets-sign-language");

import SignLanguageSDK from "./sdk.js";

const TamkinSDKSignLanguage = {
  SignLanguage: new SignLanguageSDK(),
};

window.TamkinSDKSignLanguage = TamkinSDKSignLanguage;
