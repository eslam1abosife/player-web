import * as riot from "riot";

import tamkinChatBot from "./tamkin-chat-bot.riot.html";
import tamkinCard from "./components/tamkin-card.riot.html";
import btnOpen from "./components/tamkin-btn-open.riot.html";

riot.register("tamkin-chat-bot", tamkinChatBot);
riot.register("tamkin-card", tamkinCard);
riot.register("tamkin-btn-open", btnOpen);

riot.mount("tamkin-chat-bot");
