import "./ScreenReader.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class ScreenReader {
  constructor() {
    this.tag_name = "tamkin-acc-screen-reader";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);

    this.speed = 1;
    this.lang = 'en';

    this.ClickEvent = this.ClickEvent.bind(this);

    this.localStorageHelper.get({
      normal: () => this.Normal(false, true),
      fast: () => this.Fast(false, true),
      slow: () => this.Slow(false, true),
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
  }

  Normal(lang, local) {
    this.ChangeSpeed(lang, 1, "Tamkin screen reader normal speed", local);
  }

  Fast(lang, local) {
    this.ChangeSpeed(lang, 2, "Tamkin screen reader fast speed", local);
  }

  Slow(lang, local) {
    this.ChangeSpeed(lang, 0.5, "Tamkin screen reader slow speed", local);
  }

  ChangeSpeed(lang, speed, message, local) {
    this.lang = lang;
    this.speed = speed;
    this.ChangeAttr(speed === 1 ? "normal" : speed === 2 ? "fast" : "slow");
    this.localStorageHelper.add(speed === 1 ? "normal" : speed === 2 ? "fast" : "slow");

    if (!local) {
      this.speakText(message);
    }

    document.removeEventListener("click", this.ClickEvent);
    document.addEventListener("click", this.ClickEvent);
  }

  speakText(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    utterance.voice = voices.find((voice) => voice.lang.startsWith(this.lang)) || null;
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
    speechSynthesis.cancel();

    const element = event.target;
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
