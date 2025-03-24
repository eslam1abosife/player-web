class Translate {
  initGoogleTranslate() {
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

    this.loadGoogleTranslate();
  }
  loadGoogleTranslate() {
    let script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.head.appendChild(script);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Translate;
