const storeName = "cardStore";

const cardStore = {
  // States
  isOpen: false,
  loaderCharacter: true,
  // Methods
  cardToggler() {
    this.isOpen = !this.isOpen;
    this.eventSubscribe();
  },

  doneLoader() {
    this.loaderCharacter = false;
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

export default cardStore;
