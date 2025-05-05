import { apiPostQuestionBot } from "tamkin-sdk-api";
import {
  apiGetWidgetInfoSettings,
} from "tamkin-sdk-api";
const storeName = "settingsStore";
const settingsStore = {
  /*================= States ================ */
  doneLoading: false,
  chatData: [],
  WidgetLangs: [],
  WidgetLangsLoading: false,
  lang: 'ar',
  /*================= Methods ================ */
  // Get Data From Api
  async getData() {
    const $this = this;
    try {
      // Fetch Data
      const res = await apiPostQuestionBot({
        method: "POST",
        body: {
          question: null,
          next_step: true,
        },
      });

      // Set Data To State
      $this.chatData = res.data;
      console.log($this.chatData);
      // Set Done Loading
      $this.doneLoading = true;
      $this.eventSubscribe();
    } catch (error) {
      console.log(error);
      $this.eventSubscribe();
    }
  },

  // Get Child Data
  async updateData(question, next_step = true) {
    const $this = this;
    console.log(question);
    try {
      const res = await apiPostQuestionBot({
        method: "POST",
        body: {
          question: question,
          next_step: next_step,
        },
      });

      return res;
    } catch (error) {
      console.log(error);
    } finally {
      $this.eventSubscribe();
    }
  },

    // Get Langs From Api
    async getwidgetLangs() {
      try {
        const res = await apiGetWidgetInfoSettings(this.lang);
        this.WidgetLangsLoading = true;
        this.WidgetLangs = res.data;
      } catch (error) {
        console.log(error);
      } finally {
        this.eventSubscribe();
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
