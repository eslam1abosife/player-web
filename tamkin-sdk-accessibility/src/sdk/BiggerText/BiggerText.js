import "./BiggerText.scss";

class BiggerText {
  constructor() {
    this.tag_name = "tamkin-acc-bigger-text";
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

  BiggerText1() {
    this.ChangeAttr("bigger-text-1");
    this.#addLocalStorge("bigger-text-1");
  }

  BiggerText2() {
    this.ChangeAttr("bigger-text-2");
    this.#addLocalStorge("bigger-text-2");
  }

  BiggerText3() {
    this.ChangeAttr("bigger-text-3");
    this.#addLocalStorge("bigger-text-3");
  }

  BiggerText4() {
    this.ChangeAttr("bigger-text-4");
    this.#addLocalStorge("bigger-text-4");
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }

  #addLocalStorge(contentTag) {
    localStorage.setItem(this.tag_name, contentTag);
  }

  #getLocalStorge() {
    if (!localStorage.getItem(this.tag_name)) return;
    if (localStorage.getItem(this.tag_name) === "bigger-text-1") {
      this.BiggerText1();
    } else if (localStorage.getItem(this.tag_name) === "bigger-text-2") {
      this.BiggerText2();
    } else if (localStorage.getItem(this.tag_name) === "bigger-text-3") {
      this.BiggerText3();
    } else if (localStorage.getItem(this.tag_name) === "bigger-text-4") {
      this.BiggerText4();
    }
  }
}

export default BiggerText;
