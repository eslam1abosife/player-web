import settingsStore from "../../../stores/settings.js";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import "./Translate.scss";

class Translate {
  constructor() {
    this.tag_name = "tamkin-acc-translate";
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
  }

LoadGoogleTranslate() {
     document.querySelectorAll("[tamkin-access-ignore],[tamkin-ignore]").forEach(el => {
      el.classList.add("notranslate");
      el.setAttribute("translate", "no");
    });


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

    const element = document.createElement("div");
    element.id = "tamkin_google_translate_element";
    document.body.appendChild(element);

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.id = "tamkin_google_translate_script";

    document.head.appendChild(script);
  }


  setHighlight() {
    if(settingsStore.highlightLang) {
      // Set highlight
    document
      .querySelectorAll("body *:not(div.notranslate *)")
      .forEach(function (el) {
        if (el.children.length === 0 && el.textContent.trim() !== "") {
          el.classList.add("tamkin-acc-highlight-translate");
        }
      });
    // Remove highlight
    setTimeout(() => {
      document
        .querySelectorAll(".tamkin-acc-highlight-translate")
        .forEach(function (el) {
          el.classList.remove("tamkin-acc-highlight-translate");
        });
    }, 1500);
    }
  }

  SetLanguage(lang) {
    this.setHighlight();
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

  ResetTranslation() {
    this.setHighlight();
    const checkSelect = setInterval(() => {
      var select = document
        .getElementById(":1.container")
        .contentDocument.getElementById(":1.restore");
      if (select) {
        select.click();
        clearInterval(checkSelect);
      }
    }, 100);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Translate;
