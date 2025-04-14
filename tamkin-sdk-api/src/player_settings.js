import api from "./api.js";

let inMemoryCache = null;
let inFlightRequest = null;

export default async function apiGetPlayerSettings(lang) {
  // Check if already fetched in-memory
  if (inMemoryCache) {
    return inMemoryCache;
  }

  // Check if already stored in sessionStorage
  const sessionData = sessionStorage.getItem("tamkin_api_get_player_settings");
  if (sessionData && JSON.parse(sessionData).lang === lang) {
    inMemoryCache = JSON.parse(sessionData);
    return inMemoryCache;
  }

  // If request already in progress, wait for it
  if (inFlightRequest) {
    return await inFlightRequest;
  }

  // Make API request
  if (lang) {
    inFlightRequest = api(`/Widget/playerSettings?lang=${lang}`).then(
      (response) => {
        response.lang = lang;
        inMemoryCache = response;
        sessionStorage.setItem(
          "tamkin_api_get_player_settings",
          JSON.stringify(response)
        );
        inFlightRequest = null;
        return response;
      }
    );

    return await inFlightRequest;
  }
}
