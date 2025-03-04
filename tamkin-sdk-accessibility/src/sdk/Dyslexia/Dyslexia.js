import "./Dyslexia.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
class Dyslexia {
  constructor() {
    this.tag_name = "tamkin-acc-dyslexia";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "dyslexia-friendly": () => this.DyslexiaFriendly(),
      "legible-fonts": () => this.LegibleFonts(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(`${this.tag_name}`, val);
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }
    this.localStorageHelper.remove();
  }

  DyslexiaFriendly() {
    const val = "dyslexia-friendly";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  LegibleFonts() {
    const val = "legible-fonts";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Dyslexia;
