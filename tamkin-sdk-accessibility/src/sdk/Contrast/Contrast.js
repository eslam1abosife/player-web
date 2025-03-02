import "./Contrast.scss";

class Contrast {
  constructor() {
    this.tag_name = "tamkin-acc-contrast";
    this.tag = document.querySelector(`body`);
  }

  ChangeAttr(val) {
    this.tag.setAttribute(`${this.tag_name}`, val);
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }
  }

  InvertColors() {
    this.ChangeAttr("invert-colors");
  }

  DarkContrast() {
    this.ChangeAttr("dark-contrast");
  }

  LightContrast() {
    this.ChangeAttr("light-contrast");
  }
  
  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Contrast;
