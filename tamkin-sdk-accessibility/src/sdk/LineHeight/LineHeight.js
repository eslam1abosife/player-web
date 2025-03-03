import "./LineHeight.scss";

class LineHeight {
  constructor() {
    this.tag_name = "tamkin-acc-line-height";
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

  LineHeight1() {
    this.ChangeAttr("line-height-1");
    this.#addLocalStorge("line-height-1");
  }

  LineHeight2() {
    this.ChangeAttr("line-height-2");
    this.#addLocalStorge("line-height-2");
  }

  LineHeight3() {
    this.ChangeAttr("line-height-3");
    this.#addLocalStorge("line-height-3");
  }
  
  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
      
  #addLocalStorge(contentTag) {
    localStorage.setItem(this.tag_name, contentTag);
  }

  #getLocalStorge() {
    if (!localStorage.getItem(this.tag_name)) return;
    if (localStorage.getItem(this.tag_name) === "line-height-1") {
      this.LineHeight1();
    } else if (localStorage.getItem(this.tag_name) === "line-height-2") {
      this.LineHeight2();
    } else if (localStorage.getItem(this.tag_name) === "line-height-3") {
      this.LineHeight3();
    }
  }
}

export default LineHeight;
