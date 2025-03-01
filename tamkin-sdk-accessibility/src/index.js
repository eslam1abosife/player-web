import Contrast from "./sdk/Contrast/Contrast.js";
import SmartContrast from "./sdk/SmartContrast/SmartContrast.js";

const TamkinSDKAccessibility = {
  Contrast: new Contrast(),
  SmartContrast: new SmartContrast(),
};

export default TamkinSDKAccessibility;
