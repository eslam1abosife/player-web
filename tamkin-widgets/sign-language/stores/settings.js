const storeName = "settingsStore";

const settingsStore = {
  // States
  doneloading: false,
  widgetData: [],
  positionMobile: "",
  positionDesktop: "",
  mode: "",

  // Methods
  async getData() {
    try {
      const res = await fetch(
        "https://api.tamkin.app/v1/api/Widget/GetAccessibility"
      );
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      console.log("Data fetched successfully:", data);
      // Set Done Loading
      this.doneloading = true;

      // Set Data To State
      this.widgetData = data.data;

      // Set Position Mobile
      this.positionMobile = this.widgetData.list.find(
        (item) =>
          item.name ===
          "deaf-customize-button-location-sign-language-button-location-mobile"
      ).value;

      // Set Position Desktop
      this.positionDesktop = this.widgetData.list.find(
        (item) =>
          item.name ===
          "deaf-customize-button-location-sign-language-button-location-desktop"
      ).value;
      
      // Set Mode
      this.mode = this.widgetData.list.find(
        (item) =>
          item.name ===
          "deaf-customize-sign-language-mode-move-/-hide-sign-language-player"
      ).value;
      
      console.log(this.mode);

      // Set Position Desktop
      this.positionDesktop = this.widgetData.list.find(
        (item) =>
          item.name ===
          "deaf-customize-button-location-sign-language-button-location-desktop"
      ).value;
      
    } catch {
      console.log("error", error);
    }

    this.eventSubscribe();
  },

  /*================= Update State ================ */
  eventSubscribe() {
    document.dispatchEvent(
      new CustomEvent(`tamkin-update-${storeName}`, { bubbles: true })
    );
  },
  subscribe(callback) {
    document.addEventListener(`tamkin-update-${storeName}`, () => callback());
  },
};

export default settingsStore;
