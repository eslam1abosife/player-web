import "./Tooltip.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import { notSelectChildTamkin } from "../../helpers/Globals.js";

class Tooltip {
  constructor() {
    this.tag_name = "tamkin-acc-tooltip";
    this.tag = document.querySelector(`body`);

    // Vars Logic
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
    this.elements = notSelectChildTamkin(document.querySelectorAll(this.attributesHover));

    // Store handlers per element
    this.tooltipHandlers = new Map();

    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      "true": () => this.Enable(),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    if (this.tag.hasAttribute(`${this.tag_name}`)) {
      this.tag.removeAttribute(`${this.tag_name}`);
    }

    this.localStorageHelper.remove();

    // Remove event listeners
    this.elements.forEach((element) => {
      const handler = this.tooltipHandlers.get(element);
      if (handler) {
        element.removeEventListener("mouseover", handler);
        this.tooltipHandlers.delete(element); // Clean up
      }
    });
  }

  Enable() {
    const val = "true";
    this.ChangeAttr(val);
    this.localStorageHelper.add(val);

    this.elements.forEach((element) => {
      let desc = "";
      this.attributesHover.split(',').some(attr => {
        let cleanAttr = attr.trim().replace(/[\[\] ]/g, '');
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

        // Save handler reference
        this.tooltipHandlers.set(element, handler);
      }
    });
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

    // Remove Tooltip when mouse leaves
    e.target.addEventListener("mouseleave", () => {
      tooltip.remove();
    }, { once: true }); // Add {once: true} to remove listener after one execution
  }

  CurrantValue() {
    return this.tag.getAttribute(this.tag_name);
  }
}

export default Tooltip;
