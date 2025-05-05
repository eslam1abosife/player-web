import * as riot from "riot";

import tamkinChatBot from "./tamkin-chat-bot.riot.html";
import tamkinCard from "./components/tamkin-card.riot.html";
import btnOpenChat from "./components/tamkin-btn-open.riot.html";
import tamkinBoxes from "./components/tamkin-boxes.riot.html";
import characterRiot from "tamkin-sdk-character";

riot.register("tamkin-chat-bot", tamkinChatBot);
riot.register("tamkin-card", tamkinCard);
riot.register("tamkin-chat-btn-open", btnOpenChat);
riot.register("tamkin-boxes", tamkinBoxes);
riot.register("tamkin-sdk-character", characterRiot);

riot.mount("tamkin-chat-bot");
