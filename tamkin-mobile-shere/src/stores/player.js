const storeName = "playerStore";

const playerStore = {
  // States
  speed: 1,

  // Methods
  translate(text) {
    window.getAdAnimate(text, this.speed);
    window.state_animation = "Read Running";
    this.eventSubscribe();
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
