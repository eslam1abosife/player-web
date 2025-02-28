import * as riot from "riot";

import startRiot from "./src/tamkin-sdk-api.riot.html";
riot.register("tamkin-sdk-api", startRiot);
riot.mount("tamkin-sdk-api");

export default startRiot;
