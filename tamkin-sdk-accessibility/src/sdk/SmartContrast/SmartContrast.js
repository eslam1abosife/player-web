import "./SmartContrast.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import { notSelectChildTamkin } from "../../helpers/Globals.js";
class SmartContrast {
  constructor() {
    this.tag_name = "tamkin-acc-smart-contrast";
    this.tag = document.querySelector(`body`);
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      true: () => this.Enable(),
    });
  }

  #getBrightness(r, g, b) {
    return (r * 299 + g * 587 + b * 114) / 1000;
  }

  #getEffectiveBackgroundColor(element) {
    let bgColor;
    while (element && element !== document.documentElement) {
      const style = getComputedStyle(element);
      bgColor = style.backgroundColor;

      const match = bgColor.match(/\d+/g);
      if (match && match.length >= 3) {
        const alpha = match.length === 4 ? parseFloat(match[3]) : 1;
        if (alpha > 0) {
          return match.map(Number);
        }
      }

      element = element.parentElement;
    }

    return [255, 255, 255];
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    const elements = document.querySelectorAll(
      `.tamkin-text-white ,.tamkin-text-black`
    );
    if (elements) {
      elements.forEach((element) => {
        // Remove Class White Text
        if (element.classList.contains("tamkin-text-white")) {
          element.classList.remove("tamkin-text-white");
        }
        // Remove Class Black Text
        if (element.classList.contains("tamkin-text-black")) {
          element.classList.remove("tamkin-text-black");
        }
      });
    }

    // Remove Value Smart Contrast
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }

    this.localStorageHelper.remove();

    // Is Spa
    if (this._routeChangeHandler) {
      window.removeEventListener(
        "tamkin-dom-stable",
        this._routeChangeHandler
      );
      this._routeChangeHandler = null;
    }
  }

  Enable() {
    // Is Spa
  if (!this._routeChangeHandler) {
    this._routeChangeHandler = () => {
      this.Enable();
    };
    window.addEventListener("tamkin-dom-stable", this._routeChangeHandler);
  }

    notSelectChildTamkin(
      document.querySelectorAll("body *:not(script):not(style)")
    ).forEach((element) => {
      const [r, g, b] = this.#getEffectiveBackgroundColor(element);
      const brightness = this.#getBrightness(r, g, b);
      // Add Class Coloe
      element.style.color =
        brightness < 128
          ? element.classList.add("tamkin-text-white")
          : element.classList.add("tamkin-text-black");
    });

    // Add Value Smart Contrast
    const val = "true";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default SmartContrast;
