import * as riot from "riot";
import tamkinIndex from "./src/tamkin-mobile-shere.riot.html";
import TamkinWord from "./src/components/tamkin-word.riot.html";
import TamkinVideo from "./src/components/tamkin-video.riot.html";

riot.register("tamkin-mobile-shere", tamkinIndex);
riot.register("tamkin-word", TamkinWord);
riot.register("tamkin-video", TamkinVideo);

riot.mount("tamkin-mobile-shere");