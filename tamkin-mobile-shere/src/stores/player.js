import { apiGetAnimation } from "tamkin-sdk-api";

const storeName = "playerStore";

const playerStore = {
  // States
  speed: 1,

  // Methods
  translate(text) {
    const event = new CustomEvent("tamkin-mobile-shere-animated");
    window.dispatchEvent(event);
    if (window.state_animation === "Running") {
      window.stopAllAnimations();
    }
    window.getAdAnimate(text, this.speed);
    window.state_animation = "Read Running";
    this.eventSubscribe();
  },

  async getAnimation(text, lang) {
    try {
      const res = await apiGetAnimation({
        method: "POST",
        body: {
          text: text,
          lang: lang,
        },
      });
      return res.data;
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

export default playerStore;
