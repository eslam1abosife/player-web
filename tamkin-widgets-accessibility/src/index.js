import * as riot from "riot";

import widgetsAccessibility from "./tamkin-widget-accessibility.riot.html";
import tamkinAccessibility from "./components/tamkin-accessibility-card.riot.html";
import btnOpen from "./components/btn-open.riot.html";

riot.register("tamkin-accessibility-card", tamkinAccessibility);
riot.register("btn-open", btnOpen);
riot.register("tamkin-widget-accessibility", widgetsAccessibility);

riot.mount("tamkin-widget-accessibility");
