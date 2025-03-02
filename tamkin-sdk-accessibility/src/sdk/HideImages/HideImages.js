import "./HideImages.scss";

class HideImages {
  constructor() {
    this.tag_name = "tamkin-acc-hide-images";
    this.tag = document.querySelector(`body`);
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(this.tag_name)) {
      this.tag.removeAttribute(this.tag_name);
    }
  }

  Enable() {
    this.ChangeAttr("true");
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default HideImages;
