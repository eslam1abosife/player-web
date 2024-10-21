


import * as riot from "riot";


import characterRiot from "./src/character.riot";
 riot.register("tamkin-sdk-web-character", characterRiot);


//import define from "@riotjs/custom-elements";

//define("tamkin-sdk-web-character", character);

// //riot.mount("tamkin-sdk-web-character");
export  const character = characterRiot;
