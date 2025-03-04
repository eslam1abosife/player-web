import "./LineHeight.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
class LineHeight {
  constructor() {
    this.tag_name = "tamkin-acc-line-height";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "line-height-1": () => this.LineHeight1(),
      "line-height-2": () => this.LineHeight2(),
      "line-height-3": () => this.LineHeight3(),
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

  LineHeight1() {
    const val = "line-height-1";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  LineHeight2() {
    const val = "line-height-2";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  LineHeight3() {
    const val = "line-height-3";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }
  
  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default LineHeight;
