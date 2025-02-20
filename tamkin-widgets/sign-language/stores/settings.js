const storeName = "settingsStore";

const settingsStore = {
  // States
  doneloading: false,
  widgetData: [],
  positionMobile: "",
  positionDesktop: "",
  mode: "",
  activeMode: "",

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
      // Set Done Loading
      this.doneloading = true;

      // Set Data To State
      this.widgetData = data.data;
      console.log(this.widgetData);
      // Set Position Mobile
      this.positionMobile = this.widgetData.features.
      find(feature => feature.name === "deaf-customize-button-location")
      ?.features.find(el => el.name == "deaf-customize-button-location-sign-language-button-location-mobile");

      // Set Position Desktop
      this.positionDesktop = this.widgetData.features.
      find(feature => feature.name === "deaf-customize-button-location")
      ?.features.find(el => el.name == "deaf-customize-button-location-sign-language-button-location-desktop");

      // Set Mode
      this.mode = this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-sign-language-mode")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-mode-move-/-hide-sign-language-player"
        );

        // Set Active Mode
      this.activeMode = this.widgetData.features
        .find((feature) => feature.name === "deaf-customize-sign-language-mode")
        ?.features.find(
          (el) =>
            el.name ==
            "deaf-customize-sign-language-mode-move-/-hide-sign-language-player-button"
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
