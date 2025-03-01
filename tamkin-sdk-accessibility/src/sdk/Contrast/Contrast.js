import "./Contrast.scss";

class Contrast {
  constructor() {
    this.tag_name = "tamkin-acc-contrast";
  }

  ChangeAttr(val) {
    const slct = document.querySelector(`body`);

    slct.setAttribute(`${this.tag_name}`, val);
  }

  Disable() {
    const slct = document.querySelector(`body`);
    if (slct.hasAttribute(`${this.tag_name}`)) {
      slct.removeAttribute(`${this.tag_name}`);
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
}

export default Contrast;
