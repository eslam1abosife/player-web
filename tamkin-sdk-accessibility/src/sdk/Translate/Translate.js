import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import "./Translate.scss";
class Translate {
  constructor() {
    this.tag_name = "tamkin-acc-translate";
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
  }

  LoadGoogleTranslate() {
    if (document.getElementById("tamkin_google_translate_script")) {
      return;
    }

    let options = {
      pageLanguage: "auto",
      autoDisplay: false,
      multilanguagePage: true,
    };
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement(
        options,
        "tamkin_google_translate_element"
      );
    };

    let script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.id = "tamkin_google_translate_script";

    document.head.appendChild(script);
  }

  setLanguage(lang) {
    const setLang = setInterval(() => {
      let select = document.querySelector(".goog-te-combo");
      if (select) {
        select.value = lang;
        select.dispatchEvent(new Event("change"));
        this.localStorageHelper.add(lang);
        clearInterval(setLang);
      }
    }, 100);
    
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Translate;
