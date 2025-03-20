import "./Dictionary.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import {notSelectChildTamkin} from '../../helpers/Globals.js';
class Dictionary {
  constructor() {
    this.tag_name = "tamkin-acc-dictionary";
    this.tag = document.querySelector(`body`);

    this.ClickEvent = this.ClickEvent.bind(this);

    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      true: () => this.Enable(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }

    this.localStorageHelper.remove();

    document.removeEventListener("mouseup", this.ClickEvent);
  }

  Enable() {
    const val = "true";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);

    document.addEventListener("mouseup", this.ClickEvent);
  }

  async ClickEvent(event) {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText && notSelectChildTamkin(event.target)) {
      let myEvent = new CustomEvent("tamkin-acc-dictionary", {
        detail: { text: selectedText },
      });
      document.dispatchEvent(myEvent);
    }
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Dictionary;
