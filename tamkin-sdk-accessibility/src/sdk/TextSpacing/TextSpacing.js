import "./TextSpacing.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class TextSpacing {
  constructor() {
    this.tag_name = "tamkin-acc-text-spacing";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "light-spacing": () => this.LightSpacing(),
      "moderate-spacing": () => this.ModerateSpacing(),
      "heavy-spacing": () => this.HeavySpacing(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(`${this.tag_name}`, val);
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }
    this.localStorageHelper.remove()
  }

  LightSpacing() {
    const val = "light-spacing";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  ModerateSpacing() {
    const val = "moderate-spacing";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  HeavySpacing() {
    const val = "heavy-spacing";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default TextSpacing;
