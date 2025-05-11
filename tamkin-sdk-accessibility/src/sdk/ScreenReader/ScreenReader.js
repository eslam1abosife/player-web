import "./ScreenReader.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import settingsStore from "../../../stores/settings.js";
import {notSelectChildTamkin} from '../../helpers/Globals.js'
class ScreenReader {
  constructor() {
    this.tag_name = "tamkin-acc-screen-reader";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);

    this.speed = 1;
    this.lang = settingsStore.lang;

    this.ClickEvent = this.ClickEvent.bind(this);
    this.speakText = this.speakText.bind(this);

    this.localStorageHelper.get({
      normal: () => this.Normal(null),
      fast: () => this.Fast(null),
      slow: () => this.Slow(null),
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
    document.removeEventListener("click", this.ClickEvent);
    // Stop Speak
    speechSynthesis.cancel();
    // Remove Highlighted
    const highlightedElement = document.querySelectorAll(".tamkin-acc-lang-highlight");
      if (highlightedElement) {
        highlightedElement.forEach(el=>el.classList.remove("tamkin-acc-lang-highlight"));
      }
  }

  Normal(lang = this.lang) {
    this.ChangeSpeed(lang, 1);
  }
  
  Fast(lang = this.lang) {
    this.ChangeSpeed(lang, 2);
  }
  
  Slow(lang = this.lang) {
    this.ChangeSpeed(lang, 0.5);
  }
  

  ChangeSpeed(lang, speed) {
    this.lang = lang;
    this.speed = speed;
    const speedType = speed === 1 ? "normal" : speed === 2 ? "fast" : "slow";
    this.ChangeAttr(speedType);
    this.localStorageHelper.add(speedType);
    
    document.removeEventListener("click", this.ClickEvent);
    document.addEventListener("click", this.ClickEvent);
  }

  speakText(text) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = this.lang;
    utterance.rate = this.speed;
    speechSynthesis.speak(utterance);

    utterance.onend = () => {
      const highlightedElement = document.querySelectorAll(".tamkin-acc-lang-highlight");
      if (highlightedElement) {
        highlightedElement.forEach(el=>el.classList.remove("tamkin-acc-lang-highlight"));
      }
    };
  }

  async ClickEvent(event) {
    const element = notSelectChildTamkin(event.target);
    if (!element) return;

    const text = element.textContent?.trim() || element.value?.trim() || element.alt?.trim();
    if (!text) return;

    element.classList.add("tamkin-acc-lang-highlight");
    this.speakText(text);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default ScreenReader;
