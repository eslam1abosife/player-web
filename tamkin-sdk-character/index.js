import * as riot from "riot";


import characterRiot from "./src/character.riot";
riot.register("tamkin-sdk-character", characterRiot);
riot.mount("tamkin-sdk-character");
   
export default characterRiot;