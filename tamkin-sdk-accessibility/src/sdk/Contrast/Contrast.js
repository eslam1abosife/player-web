import "./Contrast.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class Contrast {
  constructor() {
    this.tag_name = "tamkin-acc-contrast";
    this.tag = document.querySelector(`html`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "invert-colors": () => this.InvertColors(),
      "dark-contrast": () => this.DarkContrast(),
      "light-contrast": () => this.LightContrast(),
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

  InvertColors() {
    const val = "invert-colors";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  DarkContrast() {
    const val = "dark-contrast";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  LightContrast() {
    const val = "light-contrast";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Contrast;
