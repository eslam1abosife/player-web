import { apiPostQuestionBot } from "tamkin-sdk-api";

const storeName = "settingsStore";
const settingsStore = {
  /*================= States ================ */
  doneLoading: false,
  chatData: [],

  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
      // Fetch Data
      const res = await apiPostQuestionBot();

      // Set Data To State
      $this.chatData = res.data;
      console.log($this.chatData);
      // Set Done Loading
      $this.doneLoading = true;
      $this.eventSubscribe()
    } catch (error) {
      console.log(error);
      $this.eventSubscribe()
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

export default settingsStore;
