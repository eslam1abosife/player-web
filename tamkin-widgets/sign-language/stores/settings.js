const storeName = "settingsStore"; 

const settingsStore = {
  // States
  loading: false,
  data: [],
  
  // Methods
  async getData () {
    try{
        const res = await fetch('https://api.tamkin.app/v1/api/Widget/GetAccessibility');
        this.loading = true;
    } catch {
        console.log("error", error);
    }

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

export default settingsStore;
