const storeName = "cardStore"; 

const cardStore = {
  isOpen: false,
  cardToggler() {
    this.isOpen = !this.isOpen;
    this.eventSubscribe()
  },

  /*================= Update State ================ */
  eventSubscribe() {
    document.dispatchEvent(new CustomEvent(`tamkin-update-${storeName}`, { bubbles: true }));
  },
  subscribe(callback) {
    document.addEventListener(`tamkin-update-${storeName}`, () => callback());
  },
};

export default cardStore;
