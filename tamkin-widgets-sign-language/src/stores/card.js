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
      "img,a,button,p,h1,h2,h3,h4,h5,h6,span,mark,li,td,th,label,legend,strong,em,b,pre,code,abbr,figcaption,address,cite,blockquote,q,dl,dt,dd";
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
              (el.textContent.trim() !== "" &&
                el.tagName !== "INPUT" &&
                !el.closest("input") &&
                !el.closest(".tamkin-widget")) ||
              (el.tagName === "IMG" &&
                el.alt.trim() !== "" &&
                !el.closest(".tamkin-widget"))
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
                const newElement =
                  el.tagName === "A"
                    ? document.createElement("a")
                    : document.createElement("button");
                newElement.classList.add("tamkin-toltip-link");

                if (el.hasAttribute("href")) {
                  newElement.setAttribute("href", el.getAttribute("href"));
                  // el.dataset.hreftamkin = el.getAttribute("href");
                  el.setAttribute("href", "javascript:void(0);");
                }
                if (el.hasAttribute("onclick")) {
                  newElement.setAttribute(
                    "onclick",
                    el.getAttribute("onclick")
                  );
                  // el.dataset.onclicktamkin = el.getAttribute("onclick");
                  el.removeAttribute("onclick");
                }
                if (el.hasAttribute("data-bs-toggle")) {
                  newElement.setAttribute(
                    "data-bs-toggle",
                    el.getAttribute("data-bs-toggle")
                  );
                  // el.dataset.data_bs_toggletamkin = el.getAttribute("data-bs-toggle");
                  el.removeAttribute("data-bs-toggle");
                }

                // Set Text Content
                newElement.textContent =
                  $this.settingsStore.playerSettings?.click_here_text;

                // Append
                if (
                  newElement.hasAttribute("href") ||
                  newElement.hasAttribute("onclick") ||
                  newElement.hasAttribute("data-bs-toggle")
                ) {
                  el.classList.add("parent-tamkin-toltip-link");
                  el.appendChild(newElement);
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
    window.addEventListener("tamkin-dom-stable", () => {
      eventHover(textSelector);
    });

    // Hover Selects
    eventHover(textSelector);

    // Click Selects
   
document.body.addEventListener("click", function (e) {
    const $el = e.target;


    if ($el.closest("[tamkin-sl-ignore], [tamkin-ignore]")) return;


    if (
      $el.matches(textSelector) &&
      $el.classList.contains("translatable-tamkin")
    ) {

      if (
        $el.hasAttribute("tamkin-sl-ignore") ||
        $el.hasAttribute("tamkin-ignore")
      ) return;


      if ($el.tagName === "IMG") {
        $this.handleTextClick($el.alt);
      } else {
        $this.handleTextClick($el.textContent);
      }
    }
  });

    // Leve Hover Selects
    document.body.addEventListener("mouseleave", function (e) {
      var el = e.target;
      if (!$this.loaderCharacter && $this.isOpen) {
        // Remove Classes Hover
        if (el.classList.contains("selector_highlight")) {
          el.classList.remove("selector_highlight");
        }
      }
    });

    // Leve Hover Links
    const links = document.querySelectorAll("a, button");
    links.forEach((el) => {
      el.addEventListener("mouseleave", function () {
        const tooltipLink = el.querySelector(".tamkin-toltip-link");
        if (tooltipLink) {
          if (tooltipLink.hasAttribute("href")) {
            el.setAttribute("href", tooltipLink.getAttribute("href"));
          }

          if (tooltipLink.hasAttribute("onclick")) {
            el.setAttribute("onclick", tooltipLink.getAttribute("onclick"));
          }

          if (tooltipLink.hasAttribute("data-bs-toggle")) {
            el.setAttribute(
              "data-bs-toggle",
              tooltipLink.getAttribute("data-bs-toggle")
            );
          }

          // Remove Class PArent
          el.classList.remove("parent-tamkin-toltip-link");

          // Remove Tooltip Link
          tooltipLink.remove();
        }
      });
      el.addEventListener("contextmenu", function (e) {
        const tooltipLink = el.querySelector(".tamkin-toltip-link");
        if (tooltipLink) {
          e.preventDefault();
          tooltipLink.click();
        }
      });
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
