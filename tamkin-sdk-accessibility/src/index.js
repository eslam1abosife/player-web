// Imports Features
import Contrast from "./sdk/Contrast/Contrast.js";
import SmartContrast from "./sdk/SmartContrast/SmartContrast.js";
import PageStructure from "./sdk/PageStructure/PageStructure.js";
import HideImages from "./sdk/HideImages/HideImages.js";
import HighlightLinks from "./sdk/HighlightLinks/HighlightLinks.js";
import LineHeight from "./sdk/LineHeight/LineHeight.js";
import Saturation from "./sdk/Saturation/Saturation.js";
import BiggerText from "./sdk/BiggerText/BiggerText.js";
import Dyslexia from "./sdk/Dyslexia/Dyslexia.js";
import PauseAnimation from "./sdk/PauseAnimation/PauseAnimation.js";
import TextAlign from "./sdk/TextAlign/TextAlign.js";
import ReadingMode from "./sdk/ReadingMode/ReadingMode.js";
import Cursor from "./sdk/Cursor/Cursor.js";
import TextSpacing from "./sdk/TextSpacing/TextSpacing.js";

// Set Features In Object SDK
const TamkinSDKAccessibility = {
  Contrast: new Contrast(),
  SmartContrast: new SmartContrast(),
  PageStructure: new PageStructure(),
  HideImages: new HideImages(),
  HighlightLinks: new HighlightLinks(),
  LineHeight: new LineHeight(),
  Saturation: new Saturation(),
  BiggerText: new BiggerText(),
  Dyslexia: new Dyslexia(),
  PauseAnimation: new PauseAnimation(),
  TextAlign: new TextAlign(),
  ReadingMode: new ReadingMode(),
  Cursor: new Cursor(),
  TextSpacing: new TextSpacing(),

  // Reseat All
  reset() {
    Object.values(this).forEach((feature) => {
      if (feature && typeof feature.Disable === "function") {
        feature.Disable();
      }
    });
  },
};

export default TamkinSDKAccessibility;
