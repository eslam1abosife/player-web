import api from "./api.js";

let inMemoryCache = null;
let inFlightRequest = null;

export default async function apiGetPlayerSettings(lang) {
  // Check if already fetched in-memory
  if (inMemoryCache) {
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
        inFlightRequest = null;
        return response;
      }
    );

    return await inFlightRequest;
  }
}
