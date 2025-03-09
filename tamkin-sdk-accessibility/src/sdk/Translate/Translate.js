import "./Translate.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class Translate {
  constructor() {
    this.initGoogleTranslate();
    this.tag_name = "tamkin-acc-translate";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      true: () => this.Enable(),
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

  async Enable(lang = "ar") {
    const val = "true";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }
  initGoogleTranslate () {
  let options = {
    pageLanguage: "auto", 
    autoDisplay: false,
    multilanguagePage: true
};
window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement(options, "tamkin_google_translate_element");
};

    this.loadGoogleTranslate();
}
loadGoogleTranslate () {
  let script = document.createElement("script");
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.head.appendChild(script);
}

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Translate;
