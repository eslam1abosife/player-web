import "./Translate.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class Translate {
  constructor() {
    this.tag_name = "tamkin-acc-translate";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      'true': () => this.Enable(),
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
    this.fnTrans(lang);
  }

  fnGoogleDisable() {
    delete window.googleTranslateElementInit;
    delete window.google;
    document.cookie =
      "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    document.body.classList.add("notranslate");

    document.querySelectorAll(".skiptranslate")?.forEach((el) => el?.remove());
    document.querySelector("#google_translate_element")?.remove();
    document.querySelector("#google_translate_script")?.remove();
  }

  fnTrans(lan) {
    try {
      this.fnGoogleDisable();
      const googleTranslateElement = document.createElement("div");
      googleTranslateElement.id = "google_translate_element";
      document.body.prepend(googleTranslateElement);
      window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement(
          {
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element"
        );
      };

      document.body.classList.remove("notranslate");

        const googleTranslateScript = document.createElement("script");
        googleTranslateScript.id = "google_translate_script";
        googleTranslateScript.type = "text/javascript";
        googleTranslateScript.src =
          "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        document.body.appendChild(googleTranslateScript);

      document.cookie = `googtrans=/xx/${lan}; expires=${new Date(
        Date.now() + 86400000
      ).toUTCString()}; path=/`;
    } catch (e) {
      console.error("Error:", e);
    }
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Translate;
