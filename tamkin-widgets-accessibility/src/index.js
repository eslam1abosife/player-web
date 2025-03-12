import * as riot from "riot";

import widgetsAccessibility from "./tamkin-widget-accessibility.riot.html";
import tamkinAccessibility from "./components/tamkin-accessibility-card.riot.html";
import btnOpen from "./components/btn-open.riot.html";
import screenReader from "./components/features/screen-reader.riot.html";
import pageStructure from "./components/features/page-structure.riot.html";
import modalPageStructure from "./components/modal-page-structure.riot.html";

riot.register("tamkin-widget-accessibility", widgetsAccessibility);
riot.register("tamkin-accessibility-card", tamkinAccessibility);
riot.register("btn-open", btnOpen);
riot.register("screen-reader", screenReader);
riot.register("page-structure", pageStructure);
riot.register("modal-page-structure", modalPageStructure);

riot.mount("tamkin-widget-accessibility");
