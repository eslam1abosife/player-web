import "./ScreenReader.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class ScreenReader {
  constructor() {
    this.tag_name = "tamkin-acc-screen-reader";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "normal": () => this.Normal(false,true),
      "fast": () => this.Fast(false,true),
      "slow": () => this.Slow(false,true),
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
    document.removeEventListener("mouseup", this.ClickEvent);
  }

  Normal(lang, local) {
    const val = "normal";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
    const speed = 1;
    if(!local) {
      this.speakText(lang, speed, "Tamkin screen reader normal speed");
    }
    document.addEventListener("mouseup", ()=> {
      this.ClickEvent(lang, speed)
    });
}

  Fast(lang, local) {
    const val = "fast";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
    const speed = 2;
    if(!local) {
      this.speakText(lang, speed, "Tamkin screen reader fast speed");
    }
    document.addEventListener("mouseup", ()=> {
      this.ClickEvent(lang, speed)
    });
}

  Slow(lang, local) {
    const val = "slow";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
    const speed = 0.5;
    if(!local) {
      this.speakText(lang, speed, "Tamkin screen reader slow speed");
    }
    document.addEventListener("mouseup", ()=> {
      this.ClickEvent(lang, speed)
    });
}

speakText(lang, speed = 1, text,) {
    const utterance = new SpeechSynthesisUtterance(text);

    speechSynthesis.onvoiceschanged = () => {
        const voices = speechSynthesis.getVoices();
        utterance.voice = voices.find((voice) => voice.lang.startsWith(lang)) || null;
        utterance.rate = speed;
        speechSynthesis.speak(utterance);
    };

    if (speechSynthesis.getVoices().length > 0) {
        const voices = speechSynthesis.getVoices();
        utterance.voice = voices.find((voice) => voice.lang.startsWith(lang)) || null;
        utterance.rate = speed;
        speechSynthesis.speak(utterance);
    }
}

async ClickEvent(lang, speed) {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText) {
      this.speakText(lang, speed, selectedText);

    }
  }


  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default ScreenReader;
