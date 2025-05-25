import fileAudio from "../../assets/audio/open_audio.mp3";
import settingsStore from "../stores/settings.js";
import { apiPostTranslationData } from "tamkin-sdk-api";

const storeName = "cardStore";

const cardStore = {
  settingsStore,

  // States
  activeCharacter: false,
  loaderCharacter: true,
  isOpen: false,
  isOpenSettings: false,
  isOpenRate: false,
  loaddingTranslate: false,
  stop: false,
  running: false,
  doneFirstTranslate: false,
  lastTranslatetText: "",

  // Methods
  cardToggler() {
    this.isOpen = !this.isOpen;
    setTimeout(() => {
      this.activeCharacter = true;
      this.eventSubscribe();
    }, 290);
    if (this.isOpen === false) {
      window.getAdAnimate("", this.settingsStore.speed);
      window.state_animation = "idle";
      window.stopAllAnimations();
      this.loaddingTranslate = false;
      this.running = false;
    }
    this.eventSubscribe();
    if (
      this.settingsStore.sound.active == 1 &&
      this.settingsStore.sound.value == 1
    ) {
      const audio = new Audio(fileAudio);
      audio.play();
    }
  },
  settingsToggler() {
    this.isOpenSettings = !this.isOpenSettings;
    this.eventSubscribe();
  },
  rateToggler() {
    this.isOpenRate = !this.isOpenRate;
    this.eventSubscribe();
  },
  doneLoader() {
    this.loaderCharacter = false;
    this.eventSubscribe();
  },

  toggleStopPlayer() {
    if (this.stop) {
      window.changeSpeed(this.settingsStore.speed);
    } else {
      window.changeSpeed(0);
    }
    this.stop = !this.stop;
    this.eventSubscribe();
  },

  handleTextClick(text) {
    window.getAdAnimate(text, this.settingsStore.speed);
    this.loaddingTranslate = true;
    window.state_animation = "Read Running";
    const checkplayAnimate = setInterval(() => {
      if (window.state_animation === "Running") {
        this.loaddingTranslate = false;
        this.running = true;
        this.eventSubscribe();
      } else if (window.state_animation === "Read Running") {
        this.eventSubscribe();
      } else {
        this.loaddingTranslate = false;
        this.running = false;
        if (window.state_animation === "Finished") {
          this.doneFirstTranslate = true;
          this.lastTranslatetText = text;
        }
        clearInterval(checkplayAnimate);
        this.eventSubscribe();
      }
    }, 100);
    this.eventSubscribe();
  },

  attachPlayerListeners() {
    var $this = this;

    // Selects
    var textElemSelector =
      "a,button,p,h1,h2,h3,h4,h5,h6,span,mark,li,td,th,label,legend,strong,em,b,pre,code,abbr,figcaption,address,cite,blockquote,q,dl,dt,dd";
    textElemSelector += ",div,header,aside,main,footer,nav,section,article";
    var textClassSelector = ".transWrap";
    var textSelector = textElemSelector + "," + textClassSelector;

    // Method Add Classes Hover
    function eventHover(textsSelector) {
      document.querySelectorAll(textsSelector).forEach((element) => {
        element.addEventListener("mouseenter", function (e) {
          var el = e.target;

          if (!$this.loaderCharacter && $this.isOpen) {
            // Remove Classes Hover
            document
              .querySelectorAll(
                ".translatable-tamkin, .non-translatable-tamkin, .selector_highlight-tamkin"
              )
              .forEach((element) => {
                element.classList.remove(
                  "translatable-tamkin",
                  "non-translatable-tamkin",
                  "selector_highlight-tamkin"
                );
              });

            // Set Classes Hover
            if (
              el.textContent.trim() !== "" &&
              el.tagName !== "INPUT" &&
              !el.closest("input") &&
              !el.closest(".tamkin-widget")
            ) {
              if (
                $this.settingsStore.showSelectorTranslate.value == 1 &&
                $this.settingsStore.showSelectorTranslate.active == 1
              ) {
                el.classList.add("selector_highlight-tamkin");
              }
              el.classList.add("translatable-tamkin");

              // Is Element Button
              if (
                el.tagName === "A" ||
                el.tagName === "BUTTON" ||
                el.closest("a, button")
              ) {
                // Element or parent is inactive
                if (el.hasAttribute("href")) {
                  el.dataset.hreftamkin = el.getAttribute("href");
                  el.setAttribute("href", "javascript:void(0);");
                }
                if (el.hasAttribute("onclick")) {
                  el.dataset.onclicktamkin = el.getAttribute("onclick");
                  el.removeAttribute("onclick");
                }
                if (el.hasAttribute("data-bs-toggle")) {
                  el.dataset.data_bs_toggletamkin =
                    el.getAttribute("data-bs-toggle");
                  el.removeAttribute("data-bs-toggle");
                }
              }
            } else {
              // Is Danger Hover
              el.classList.add("non-translatable-tamkin");
            }
          }
        });
      });
    }

    // Is Spa
    if (!window.__tamkin_route_listening__) {
      window.__tamkin_route_listening__ = true;

      const rerun = () => setTimeout(() => eventHover(textSelector), 100);

      const patchHistory = (method) => {
        const original = history[method];
        history[method] = function () {
          const result = original.apply(this, arguments);
          window.dispatchEvent(new Event("tamkin-route-change"));
          return result;
        };
      };

      patchHistory("pushState");
      patchHistory("replaceState");

      window.addEventListener("popstate", rerun);
      window.addEventListener("tamkin-route-change", rerun);
    }

    // Hover Selects
    eventHover(textSelector);

    // Click Selects
    document.body.addEventListener("click", function (e) {
      var $el = e.target;
      if (
        $el.matches(textSelector) &&
        $el.classList.contains("translatable-tamkin")
      ) {
        $this.handleTextClick($el.textContent);
      }
    });

    // Leve Hover Selects
    document.body.addEventListener("mouseleave", function (e) {
      var el = e.target;
      if (
        el.classList.contains("translatable-tamkin") &&
        !$this.loaderCharacter &&
        $this.isOpen
      ) {
        el.classList.remove("translatable-tamkin");
        if (el.classList.contains("selector_highlight")) {
          el.classList.remove("selector_highlight");
        }

        if (e.relatedTarget && e.relatedTarget.closest(el.parentElement)) {
          el.parentElement.dispatchEvent(new Event("mouseenter"));
        }
        // Restore Href
        if (el.dataset.hreftamkin) {
          el.setAttribute("href", el.dataset.hreftamkin);
        } else {
          const closestEl = el.closest("a, button");
          if (closestEl && closestEl.dataset.hreftamkin) {
            closestEl.setAttribute("href", closestEl.dataset.hreftamkin);
          }
        }

        if (el.dataset.onclicktamkin) {
          el.setAttribute("onclick", el.dataset.onclicktamkin);
        } else {
          const closestEl = el.closest("a, button");
          if (closestEl && closestEl.dataset.onclicktamkin) {
            closestEl.setAttribute("onclick", closestEl.dataset.onclicktamkin);
          }
        }

        if (el.dataset.data_bs_toggletamkin) {
          el.setAttribute("data-bs-toggle", el.dataset.data_bs_toggletamkin);
        } else {
          const closestEl = el.closest("a, button");
          if (closestEl && closestEl.dataset.data_bs_toggletamkin) {
            closestEl.setAttribute(
              "data-bs-toggle",
              closestEl.dataset.data_bs_toggletamkin
            );
          }
        }
      }
    });
  },

  async rateText(rate) {
    try {
      const res = await apiPostTranslationData({
        method: "POST",
        body: {
          rate: rate,
          text: this.lastTranslatetText,
        },
      });
    } catch (error) {
      console.log(error);
    }
  },

  /*================= Update State ================ */
  eventSubscribe() {
    document.dispatchEvent(
      new CustomEvent(`tamkin-update-${storeName}`, { bubbles: true })
    );
  },
  subscribe(callback) {
    let timeout = null;

    document.addEventListener(`tamkin-update-${storeName}`, () => {
      if (!timeout) {
        timeout = setTimeout(() => {
          callback();
          timeout = null;
        }, 50);
      }
    });
  },
};

export default cardStore;
