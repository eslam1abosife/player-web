import "./PauseAnimation.scss";

class PauseAnimation {
  constructor() {
    this.tag_name = "tamkin-pause-animation";
    this.tag = document.querySelector(`body`);
                
    // Load Value In Loacalstorge
    this.#getLocalStorge();
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(this.tag_name)) {
      this.tag.removeAttribute(this.tag_name);
      localStorage.removeItem(this.tag_name);
    }
  }

  Enable() {
    this.ChangeAttr("true");
    this.#addLocalStorge("true");
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }

    
  #addLocalStorge(contentTag) {
    localStorage.setItem(this.tag_name, contentTag);
  }

  #getLocalStorge() {
    if (!localStorage.getItem(this.tag_name)) return;
    this.Enable();
  }
}

export default PauseAnimation;
