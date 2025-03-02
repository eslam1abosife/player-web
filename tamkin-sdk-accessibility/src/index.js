// Imports Features
import Contrast from "./sdk/Contrast/Contrast.js";
import SmartContrast from "./sdk/SmartContrast/SmartContrast.js";
import PageStructure from "./sdk/PageStructure/PageStructure.js";
import HideImages from "./sdk/HIdeImages/HIdeImages.js";
import HighlightLinks from "./sdk/HighlightLinks/HighlightLinks.js";
import LineHeight from "./sdk/LineHeight/LineHeight.js";

// Set Features In Object SDK
const TamkinSDKAccessibility = {
  Contrast: new Contrast(),
  SmartContrast: new SmartContrast(),
  PageStructure: new PageStructure(),
  HideImages: new HideImages(),
  HighlightLinks: new HighlightLinks(),
  LineHeight: new LineHeight(),
};

export default TamkinSDKAccessibility;
