import "./Saturation.scss";

class Saturation {
  constructor() {
    this.tag_name = "tamkin-acc-Saturation";
    this.tag = document.querySelector(`body`);
                  
    // Load Value In Loacalstorge
    this.#getLocalStorge();
  }

  ChangeAttr(val) {
    this.tag.setAttribute(`${this.tag_name}`, val);
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
      localStorage.removeItem(this.tag_name);
    }
  }

  LowSaturation() {
    this.ChangeAttr("low-saturation");
    this.#addLocalStorge("low-saturation");
  }

  HighSaturation() {
    this.ChangeAttr("high-saturation");
    this.#addLocalStorge("high-saturation");
  }

  Desaturate() {
    this.ChangeAttr("desaturate");
    this.#addLocalStorge("desaturate");
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
        
  #addLocalStorge(contentTag) {
    localStorage.setItem(this.tag_name, contentTag);
  }

  #getLocalStorge() {
    if (!localStorage.getItem(this.tag_name)) return;
    if (localStorage.getItem(this.tag_name) === "low-saturation") {
      this.LowSaturation();
    } else if (localStorage.getItem(this.tag_name) === "high-saturation") {
      this.HighSaturation();
    } else if (localStorage.getItem(this.tag_name) === "desaturate") {
      this.Desaturate();
    }
  }
}

export default Saturation;
