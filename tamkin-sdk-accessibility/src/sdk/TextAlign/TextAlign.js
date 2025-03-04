import "./TextAlign.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class TextAlign {
  constructor() {
    this.tag_name = "tamkin-acc-text-align";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "left": () => this.Left(),
      "right": () => this.Right(),
      "center": () => this.Center(),
      "justify": () => this.Justify(),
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

  Left() {
    const val = "left";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  Right() {
    const val = "right";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  Center() {
    const val = "center";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  Justify() {
    const val = "justify";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default TextAlign;
