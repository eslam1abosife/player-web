// Main Style
import './css/main.scss';

// Riot
import * as riot from "riot";

// Components
import widgetsSignLanguage from "./index.riot.html";
import controlsCard from "./components/controls.riot.html";
import btnOpen from "./components/btn-open.riot.html";
import character from "./components/character.riot.html";
import characterRiot from "tamkin-sdk-character";
 


// Components Registration
riot.register("tamkin-sdk-character", characterRiot);
riot.register("tamkin-character", character);
riot.register("btn-open", btnOpen);
riot.register("controls-card", controlsCard);
riot.register("tamkin-widgets-sign-language", widgetsSignLanguage);

riot.mount("tamkin-widgets-sign-language");
 
