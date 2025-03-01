import "./SmartContrast.scss";

class SmartContrast {
  constructor() {
    this.tag_name = "tamkin-acc-smart-contrast";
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
  Enable() {
    this.ChangeAttr("light-contrast");
  }
}

export default SmartContrast;
