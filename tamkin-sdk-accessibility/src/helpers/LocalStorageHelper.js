export default class LocalStorageHelper {
    constructor(tagName) {
      this.storageKey = 'tamkin-acc';
      this.tagName = tagName;
    }
  
    // Add In Local Storge
    add(contentTag) {
      let storageData = localStorage.getItem(this.storageKey) 
        ? JSON.parse(localStorage.getItem(this.storageKey)) 
        : {};
  
      storageData[this.tagName] = contentTag;
      localStorage.setItem(this.storageKey, JSON.stringify(storageData));
    }
  
    // Check in Local Storge And Get Data
    get(callbacks) {
      if (!localStorage.getItem(this.storageKey)) return;
  
      let storageData = JSON.parse(localStorage.getItem(this.storageKey));
      if (!storageData[this.tagName]) return;
  
      let storedValue = storageData[this.tagName];
      if (callbacks[storedValue]) {
        callbacks[storedValue](); 
      }
    }
  
    // Remove In Local Storge
    remove() {
      if (!localStorage.getItem(this.storageKey)) return;
  
      let storageData = JSON.parse(localStorage.getItem(this.storageKey));
      if (storageData[this.tagName]) {
        delete storageData[this.tagName];
        localStorage.setItem(this.storageKey, JSON.stringify(storageData));
      }
    }
  
    // Remove All In Local Storge
    removeAll() {
      if (!localStorage.getItem(this.storageKey)) return;
  
      localStorage.removeItem(this.storageKey)
    }
  }
  