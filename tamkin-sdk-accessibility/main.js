// Import Store
import settingsStore from "./stores/settings.js";

const tamkinSDKAccessibility = (async () => {
  await settingsStore.getData(); // Get All Data From API
  return settingsStore.TamkinSDKAccessibility;
})();

export default tamkinSDKAccessibility;
