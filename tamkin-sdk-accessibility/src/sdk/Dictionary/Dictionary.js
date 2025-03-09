import { apiGetLanguageDictionary } from "tamkin-sdk-api";
import "./Dictionary.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class Dictionary {
  constructor() {
    this.tag_name = "tamkin-dictionary";
    this.tag = document.querySelector(`body`);

    this.ClickEvent = this.ClickEvent.bind(this);

    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      true: () => this.Enable(),
    });

    document.addEventListener("tamkin-dictionary", function (event) {
      console.log(event.detail.message);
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

  Enable(lang) {
    const val = "true";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);

    document.addEventListener("mouseup", ()=>{
      this.ClickEvent(lang)
    });
  }

  async ClickEvent(lang = 'ar') {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText) {
      try {
        const res = await apiGetLanguageDictionary({
          method: "POST",
          body: {
            lang: lang,
            text: selectedText,
          },
        });

        
      let myEvent = new CustomEvent("tamkin-dictionary", {
        detail: { message: res.data },
      });
      document.dispatchEvent(myEvent);
        
      } catch (error) {
        console.log(error);
      }
    }
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Dictionary;
