import "./ReadingMode.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class ReadingMode {
  constructor() {
    this.tag_name = "tamkin-acc-reading-mode";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "light-mode": () => this.LightMode(),
      "dark-mode": () => this.DarkMode(),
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
    if(document.querySelector('.title-reading-mode')) {
      document.querySelector('.title-reading-mode').remove();
    }
  }

  LightMode() {
    const val = "light-mode";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
    if(document.querySelector('.title-reading-mode')) return;
    this.tag.insertAdjacentHTML('afterbegin', 
    `<h1 class="title-reading-mode" style="border-bottom:1px solid #888 !important; margin-bottom:50px !important; padding-bottom:10px !important;">${document.title}</h1>`);
  }

  DarkMode() {
    const val = "dark-mode";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
    if(document.querySelector('.title-reading-mode')) return;
    this.tag.insertAdjacentHTML('afterbegin', 
    `<h1 class="title-reading-mode" style="border-bottom:1px solid #888 !important; margin-bottom:50px !important; padding-bottom:10px !important;">${document.title}</h1>`);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default ReadingMode;
