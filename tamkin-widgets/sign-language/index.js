import * as riot from "riot";

import widgetsSignLanguage from "./index.riot.html";
import controlsCard from "./comp/controls.riot.html";
import btnOpen from "./comp/btn-open.riot.html";
import character from "./comp/character.riot.html";
import characterRiot from "tamkin-sdk-character";
 


riot.register("tamkin-sdk-character", characterRiot);
riot.register("tamkin-character", character);
riot.register("btn-open", btnOpen);
riot.register("controls-card", controlsCard);
riot.register("tamkin-widgets-sign-language", widgetsSignLanguage);

riot.mount("tamkin-widgets-sign-language");
 
