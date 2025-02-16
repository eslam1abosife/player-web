const colors = require('tamkin-sdk-character');

const chosenColor = colors.getRandomColor();
console.log(`You should use ${chosenColor.name} on your website. It's HTML code is ${chosenColor.code}`);
//s


import "./src/player_files/bootstrap-scoped.css";
import "@riotjs/hot-reload";
 
import * as riot from "riot";
// import prin from "./src/principalApp.riot";
// riot.register("tamkin-player-sdk", prin);
// riot.mount("tamkin-player-sdk");
