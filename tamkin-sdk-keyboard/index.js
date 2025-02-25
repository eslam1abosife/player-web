import * as riot from "riot";

import keyboardRiot from "./src/keyboard.riot.html";
riot.register("tamkin-sdk-keyboard", keyboardRiot);
riot.mount("tamkin-sdk-keyboard");

export default keyboardRiot;
