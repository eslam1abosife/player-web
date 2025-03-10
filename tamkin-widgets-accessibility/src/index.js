import * as riot from "riot";

import widgetsAccessibility from "./tamkin-widget-accessibility.riot.html";
import tamkinAccessibility from "./components/tamkin-accessibility-card.riot.html";

riot.register("tamkin-accessibility-card", tamkinAccessibility);
riot.register("tamkin-widget-accessibility", widgetsAccessibility);

riot.mount("tamkin-widget-accessibility");
