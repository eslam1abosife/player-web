import "./Tooltip.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import { notSelectChildTamkin } from "../../helpers/Globals.js";

class Tooltip {
  constructor() {
    this.tag_name = "tamkin-acc-tooltip";
    this.tag = document.querySelector(`body`);

    this.HoverEvent = this.HoverEvent.bind(this);
    this.attributesHover = `
      [alt],
      [title],
      [aria-label],
      [aria-describedby],
      img[longdesc],
      [data-title],
      [data-label],
      [data-describedby],
      [data-description]
    `;

    this.tooltipHandlers = new Map();
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);

    // ربط معالج تغيير الراوت مرة واحدة فقط
    this._routeChangeHandler = () => {
      this.cleanupTooltips();
      this.updateElements();
    };
    window.addEventListener("tamkin-dom-stable", this._routeChangeHandler);

    // عند الإنشاء، تحقق من حالة التفعيل
    this.localStorageHelper.get({
      true: () => this.Enable(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  cleanupTooltips() {
    this.tooltipHandlers.forEach((handler, element) => {
      element.removeEventListener("mouseover", handler);
    });
    this.tooltipHandlers.clear();
  }

  updateElements() {
    this.elements = notSelectChildTamkin(
      document.querySelectorAll(this.attributesHover)
    );

    this.elements.forEach((element) => {
      let desc = "";
      this.attributesHover.split(",").some((attr) => {
        let cleanAttr = attr.trim().replace(/[\[\] ]/g, "");
        let value = element.getAttribute(cleanAttr);
        if (value) {
          desc = value;
          return true;
        }
        return false;
      });

      if (desc) {
        const handler = (event) => this.HoverEvent(event, desc);
        element.addEventListener("mouseover", handler);
        this.tooltipHandlers.set(element, handler);
      }
    });
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }

    this.localStorageHelper.remove();
    this.cleanupTooltips();
    window.removeEventListener("tamkin-dom-stable", this._routeChangeHandler);
  }

  Enable() {
    this.ChangeAttr("true");
    this.localStorageHelper.add("true");

    this.cleanupTooltips();
    this.updateElements();
  }

  HoverEvent(e, desc) {
    const tooltip = document.createElement("div");
    tooltip.className = "tamkin-tooltip";
    tooltip.innerText = desc;

    tooltip.style.pointerEvents = "none";
    document.body.appendChild(tooltip);

    const margin = 10;

    const tooltipWidth = tooltip.offsetWidth;
    const tooltipHeight = tooltip.offsetHeight;
    const screenWidth = window.innerWidth + window.scrollX;
    const screenHeight = window.innerHeight + window.scrollY;

    let x = e.pageX + margin;
    let y = e.pageY + margin;

    if (x + tooltipWidth > screenWidth) {
      x = e.pageX - tooltipWidth - margin;
    }

    if (y + tooltipHeight > screenHeight) {
      y = e.pageY - tooltipHeight - margin;
    }

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;

    e.target.addEventListener(
      "mouseleave",
      () => {
        tooltip.remove();
      },
      { once: true }
    );
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Tooltip;
