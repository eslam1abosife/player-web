import settingsStore from "./stores/settings.js";
export default class SignLanguageSDK {
  // Method Set Lang
  setLang(val) {
    settingsStore.setLang(val);
  }

  // Method Set Speed
  setSpeed(val) {
    settingsStore.setSpeed(val);
  }

  // Method Set Account
  setAccount(val) {
    settingsStore.setAccount(val);
  }

  // Method Set Position Desktop
  setPositionDesktop(val) {
    settingsStore.setPositionDesktop(val);
  }

  // Method Set Position Mobile
  setPositionMobile(val) {
    settingsStore.setPositionMobile(val);
  }

  // Method Set Position Mode
  setPositionMode(val) {
    settingsStore.setPositionMode(val);
  }

  // Method Set widget Desktop Active
  setWidgetDesktopActive(val) {
    settingsStore.setWidgetDesktopActive(val);
  }

  // Method Set widget Mobile Active
  setwidgetMobileActive(val) {
    settingsStore.setwidgetMobileActive(val);
  }

  // Method Set Sound Active
  setSoundActive(val) {
    settingsStore.setSoundActive(val);
  }

  // Method Set keyboard Active
  setKeyboardActive(val) {
    settingsStore.setKeyboardActive(val);
  }

  // Method Set Color
  setColor(val) {
    settingsStore.setColor(val);
  }

  // Method Set Btn Size
  setBtnSize(val) {
    settingsStore.setBtnSize(val);
  }

  // Method Set contrast
  setContrast(val) {
    settingsStore.setContrast(val);
  }

  // Method Set Background
  setBackground(val) {
    settingsStore.setBackground(val);
  }
}
