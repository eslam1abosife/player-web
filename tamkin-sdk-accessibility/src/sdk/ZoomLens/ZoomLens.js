import "./ZoomLens.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import { notSelectChildTamkin } from "../../helpers/Globals.js";

class ZoomLens {
  constructor() {
    this.tag_name = "tamkin-acc-zoomLens";
    this.tag = document.querySelector(`body`);

    this.HoverEvent = this.HoverEvent.bind(this);

    this.tooltipHandlers = new Map();
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);

    // this._routeChangeHandler = () => {
    //   this.cleanupTooltips();
    //   this.updateElements();
    // };

    // window.addEventListener("tamkin-dom-stable", this._routeChangeHandler);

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
    this.elements = [
      ...notSelectChildTamkin(
        document.querySelectorAll("body *:not(script):not(style):not(svg)"),
      ),
    ].filter(
      (el) =>
        el.tagName.toLowerCase() !== "script" &&
        el.tagName.toLowerCase() !== "style" &&
        !(el.tagName.toLowerCase() === "style" && el.closest("svg"))
    );

    this.elements.forEach((element) => {
      const handler = (event) => this.HoverEvent(event);
      element.addEventListener("mouseover", handler);
      this.tooltipHandlers.set(element, handler);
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

  HoverEvent(e) {
    function getGrandchildrenCount(element) {
      let count = 0;
      for (let child of element.children) {
        count += child.children.length;
      }
      return count;
    }

    const desc = e.target.textContent.trim().replace(/\s+/g, " ");
    if (!desc || getGrandchildrenCount(e.target) > 2) return;

    const tooltip = document.createElement("div");
    tooltip.className = "tamkin-zoomLens";
    tooltip.innerText = desc;

    tooltip.style.pointerEvents = "none";

    if (document.querySelector(".tamkin-zoomLens")) {
      document.querySelector(".tamkin-zoomLens").remove();
    }

    document.body.appendChild(tooltip);

    const setPosition = (e) => {
      const offsetX = 12;
      const offsetY = 10;
      const tooltipWidth = tooltip.offsetWidth;
      const tooltipHeight = tooltip.offsetHeight;

      let left = e.clientX + offsetX;
      let top = e.clientY + offsetY;

      if (left + tooltipWidth > window.innerWidth) {
        left = e.clientX - tooltipWidth - offsetX;
      }

      if (left < 0) {
        left = offsetX;
      }

      if (top + tooltipHeight > window.innerHeight) {
        top = e.clientY - tooltipHeight - offsetY;
      }

      if (top < 0) {
        top = offsetY;
      }

      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    };

    setPosition(e);
    e.target.addEventListener("mousemove", setPosition);

    const hide = () => {
      if (tooltip) {
        tooltip.remove();
      }
      e.target.removeEventListener("mousemove", setPosition);
      e.target.removeEventListener("mouseleave", hide);
    };
    e.target.addEventListener("mouseleave", hide);
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default ZoomLens;
