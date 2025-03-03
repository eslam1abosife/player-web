import "./Contrast.scss";

class Contrast {
  constructor() {
    this.tag_name = "tamkin-acc-contrast";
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

  InvertColors() {
    this.ChangeAttr("invert-colors");
    this.#addLocalStorge("invert-colors");
  }

  DarkContrast() {
    this.ChangeAttr("dark-contrast");
    this.#addLocalStorge("dark-contrast");
  }

  LightContrast() {
    this.ChangeAttr("light-contrast");
    this.#addLocalStorge("light-contrast");
  }
  
  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
  
  #addLocalStorge(contentTag) {
    localStorage.setItem(this.tag_name, contentTag);
  }

  #getLocalStorge() {
    if (!localStorage.getItem(this.tag_name)) return;
    if (localStorage.getItem(this.tag_name) === "invert-colors") {
      this.InvertColors();
    } else if (localStorage.getItem(this.tag_name) === "dark-contrast") {
      this.DarkContrast();
    } else if (localStorage.getItem(this.tag_name) === "light-contrast") {
      this.LightContrast();
    }
  }
}

export default Contrast;
