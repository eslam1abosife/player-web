import "./LineHeight.scss";

class LineHeight {
  constructor() {
    this.tag_name = "tamkin-acc-line-height";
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

  LineHeight1() {
    this.ChangeAttr("line-height-1");
  }

  LineHeight2() {
    this.ChangeAttr("line-height-2");
  }

  LineHeight3() {
    this.ChangeAttr("line-height-3");
  }
  
  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default LineHeight;
