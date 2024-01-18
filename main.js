import "./src/style.css";
import "./src/player_files/bootstrap.css";
import "./src/player_files/talk-plugin.css";
import "./src/player_files/keyboard.css";


import "@riotjs/hot-reload";
import { mount } from "riot";


import * as riot from 'riot'
//import App from './app.riot'
// import  './src/player_files/jquery-3.5.1.min.js'
import *  as lottie from './src/player_files/lottie-player.js'
import *  as jqueryUI from './src/player_files/jquery-ui-custom.min.js'


 
 //import TaminSDK from './src/tamkin-sdk.riot'
 import main from './src/main.riot'


//riot.register('tamkin-sdk', TaminSDK)
riot.register('main', main)





 //riot.mount('my-test')
 riot.mount('events')
 riot.mount('tamkin-sdk')
 riot.mount('Side-Menu')
 riot.mount('main')
