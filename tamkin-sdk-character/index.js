import * as riot from "riot";

import characterRiot from "./src/character.riot.html";
riot.register("tamkin-sdk-character", characterRiot);
riot.mount("tamkin-sdk-character");

//import define from "@riotjs/custom-elements";
//define("tamkin-sdk-web-character", character);

export default characterRiot;
export { characterRiot as character };
