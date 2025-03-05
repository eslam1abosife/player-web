import "./Cursor.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";

class Cursor {
  constructor() {
    this.tag_name = "tamkin-acc-cursor";
    this.tag = document.querySelector(`body`);

    // Reading Mask
    this.topMask = null;
    this.bottomMask = null;
    this.readingMaskListener = this.#readingMaskListener.bind(this);

    // Reading Guide
    this.readingGuide = null;
    this.marker = null;
    this.readingGuideListener = this.#readingGuideListener.bind(this);

    // LocalStorageHelper
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "white-big-cursor": () => this.WhiteBigCursor(),
      "black-big-cursor": () => this.BlackBigCursor(),
      "reading-mask": () => this.ReadingMask(),
      "reading-guide": () => this.ReadingGuide(),
    });
  }

  ChangeAttr(val) {
    if (val !== "reading-mask") {
      this.RemoveReadingMask();
    }
    if (val !== "reading-guide") {
      this.RemoveReadingGuide();
    }

    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(this.tag_name)) {
      this.tag.removeAttribute(this.tag_name);
    }
    this.localStorageHelper.remove();
    this.RemoveReadingMask();
    this.RemoveReadingGuide();
  }

  WhiteBigCursor() {
    const val = "white-big-cursor";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  BlackBigCursor() {
    const val = "black-big-cursor";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);
  }

  ReadingMask() {
    const val = "reading-mask";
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

  ReadingGuide() {
    const val = "reading-guide";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);

    this.RemoveReadingGuide();

    this.readingGuide = document.createElement("div");
    this.readingGuide.id = "tamkin-reading-guide";
    this.readingGuide.className = "tamkin-reading-guide";

    this.marker = document.createElement("div");
    this.marker.className = "tamkin-marker";

    this.readingGuide.appendChild(this.marker);

    document.body.appendChild(this.readingGuide);

    document.addEventListener("mousemove", this.readingGuideListener);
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

  #readingGuideListener(e) {
    if (!this.readingGuide || !this.marker) return;
    const guideWidth = this.readingGuide.offsetWidth;
    const windowWidth = window.innerWidth;

    const guideLeft = Math.max(
      0,
      Math.min(windowWidth - guideWidth, e.clientX - guideWidth / 2)
    );

    this.readingGuide.style.top = `${e.clientY - 20}px`;
    this.readingGuide.style.left = `${guideLeft}px`;

    this.marker.style.top = `${e.clientY - 20 + 4}px`;
    this.marker.style.left = `${e.clientX}px`;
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

  RemoveReadingGuide() {
    if (this.readingGuide) {
      this.readingGuide.remove();
      this.readingGuide = null;
    }
    if (this.marker) {
      this.marker.remove();
      this.marker = null;
    }
    document.removeEventListener("mousemove", this.readingGuideListener);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Cursor;
