import { apiGetAccessibility } from "tamkin-sdk-api";

const storeName = "settingsStore";
const settingsStore = {
  /*================= States ================ */
  doneLoading: false,
  widgetData: [],
  addons: null,
  screenReader: null,
  activeScreenReader: false,

  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
      var res = "";
      if (sessionStorage.getItem("tamkin-all-data-widget")) {
        res = await JSON.parse(
          sessionStorage.getItem("tamkin-all-data-widget")
        );
      } else {
        res = await apiGetAccessibility();
        sessionStorage.setItem("tamkin-all-data-widget", JSON.stringify(res));
      }

      // Set Data To State
      $this.widgetData = res.data;

      // Set Done Loading
      $this.doneLoading = true;

      // Set Data Adons
      $this.addons = $this.widgetData.features
      .find(
        (feature) =>
          feature.name === "acc-addons-main-menu"
      );

      // Set Active Screen Reader
      $this.screenReader = $this.addons.features.find(
        (feature) =>
          feature.name === "acc-addons-main-menu-screen-reader"
      );
      $this.activeScreenReader = $this.screenReader.value == 1 && $this.screenReader.active == 1 ? true : false;
      
    } catch (error) {
      console.log(error);
    }
  },
};

export default settingsStore;
