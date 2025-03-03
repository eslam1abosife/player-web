import "./Dyslexia.scss";

class Dyslexia {
  constructor() {
    this.tag_name = "tamkin-acc-dyslexia";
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

  DyslexiaFriendly() {
    this.ChangeAttr("dyslexia-friendly");
    this.#addLocalStorge("dyslexia-friendly");
  }

  LegibleFonts() {
    this.ChangeAttr("legible-fonts");
    this.#addLocalStorge("legible-fonts");
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
    
  #addLocalStorge(contentTag) {
    localStorage.setItem(this.tag_name, contentTag);
  }

  #getLocalStorge() {
    if (!localStorage.getItem(this.tag_name)) return;
    if (localStorage.getItem(this.tag_name) === "dyslexia-friendly") {
      this.DyslexiaFriendly();
    } else if (localStorage.getItem(this.tag_name) === "dark-contrast") {
      this.DarkContrast();
    } else if (localStorage.getItem(this.tag_name) === "legible-fonts") {
      this.LegibleFonts();
    }
  }
}

export default Dyslexia;
