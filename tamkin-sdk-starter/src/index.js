import * as riot from "riot";

import startRiot from "./components/start.riot.html";
riot.register("tamkin-sdk-start", startRiot);
riot.mount("tamkin-sdk-start");

export default startRiot;
