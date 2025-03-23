import "./Saturation.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class Saturation {
  constructor() {
    this.tag_name = "tamkin-acc-Saturation";
    this.tag = document.querySelector(`html`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "low-saturation": () => this.LowSaturation(),
      "high-saturation": () => this.HighSaturation(),
      "desaturate": () => this.Desaturate(),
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

  LowSaturation() {
    const val = "low-saturation";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  HighSaturation() {
    const val = "high-saturation";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  Desaturate() {
    const val = "desaturate";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Saturation;
