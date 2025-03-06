import "./ReadingMask.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class ReadingMask {
  constructor() {
    this.tag_name = "tamkin-acc-reading-mask";
    this.tag = document.querySelector(`body`);

    this.topMask = null;
    this.bottomMask = null;
    this.readingMaskListener = this.#readingMaskListener.bind(this);

    // LocalStorageHelper
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "true": () => this.Enable(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(this.tag_name)) {
      this.tag.removeAttribute(this.tag_name);
    }
    this.localStorageHelper.remove();
    this.RemoveReadingMask();
  }

  Enable() {
    const val = "true";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);

    this.RemoveReadingMask();

    this.topMask = document.createElement("div");
    this.topMask.id = "tamkin-top-mask";
    this.topMask.className = "tamkin-reading-mask";

    this.bottomMask = document.createElement("div");
    this.bottomMask.id = "tamkin-bottom-mask";
    this.bottomMask.className = "tamkin-reading-mask";

    document.body.appendChild(this.topMask);
    document.body.appendChild(this.bottomMask);

    document.addEventListener("mousemove", this.readingMaskListener);
  }

  #readingMaskListener(e) {
    if (!this.topMask || !this.bottomMask) return;

    let maskHeight = 100;
    let topMaskHeight = e.clientY - maskHeight / 2;
    let bottomMaskHeight = window.innerHeight - e.clientY - maskHeight / 2;

    this.topMask.style.height = `${Math.max(0, topMaskHeight)}px`;
    this.topMask.style.bottom = `${e.clientY + maskHeight / 2}px`;

    this.bottomMask.style.height = `${Math.max(0, bottomMaskHeight)}px`;
    this.bottomMask.style.top = `${e.clientY + maskHeight / 2}px`;
  }

  RemoveReadingMask() {
    if (this.topMask) {
      this.topMask.remove();
      this.topMask = null;
    }
    if (this.bottomMask) {
      this.bottomMask.remove();
      this.bottomMask = null;
    }
    document.removeEventListener("mousemove", this.readingMaskListener);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default ReadingMask;
