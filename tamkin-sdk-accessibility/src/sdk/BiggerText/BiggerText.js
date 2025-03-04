import "./BiggerText.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class BiggerText {
  constructor() {
    this.tag_name = "tamkin-acc-bigger-text";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "bigger-text-1": () => this.BiggerText1(),
      "bigger-text-2": () => this.BiggerText2(),
      "bigger-text-3": () => this.BiggerText3(),
      "bigger-text-4": () => this.BiggerText4()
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

  BiggerText1() {
    const val = "bigger-text-1"
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  BiggerText2() {
    const val = "bigger-text-2"
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  BiggerText3() {
    const val = "bigger-text-3"
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  BiggerText4() {
    const val = "bigger-text-4"
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default BiggerText;
