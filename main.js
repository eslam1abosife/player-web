import "./src/style.css";
import "@riotjs/hot-reload";
import { mount } from "riot";


import * as riot from 'riot'
//import App from './app.riot'
 
 import TaminSDK from './src/tamkin-sdk.riot'
 
 
 riot.register('tamkin-sdk', TaminSDK)
 

 //riot.mount('my-test')
 riot.mount('tamkin-sdk')