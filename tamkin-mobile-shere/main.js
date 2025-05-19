import * as riot from "riot";
import TamkinWord from "./src/tamkin-mobile-shere-word.riot.html";

riot.register("tamkin-mobile-shere-word", TamkinWord);
riot.mount("tamkin-mobile-shere-word");

export const component = TamkinWord;