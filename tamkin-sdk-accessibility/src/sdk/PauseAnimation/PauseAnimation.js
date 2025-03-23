import "./PauseAnimation.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class PauseAnimation {
  constructor() {
    this.tag_name = "tamkin-acc-pause-animation";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "true": () => this.Enable(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(this.tag_name)) {
      this.tag.removeAttribute(this.tag_name);
    }
    this.localStorageHelper.remove()
  }

  Enable() {
    const val = "true"
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default PauseAnimation;
