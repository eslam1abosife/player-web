import api from "./api.js";

let inMemoryCache = null;
let inFlightRequest = null;

export default async function apiGetWidgetInfoSettings(lang) {
  // Check if already fetched in-memory
  if (inMemoryCache && inMemoryCache.inMemoryCache === lang) {
    return inMemoryCache;
  }

  // If request already in progress, wait for it
  if (inFlightRequest) {
    return inFlightRequest;
  }

  // Make API request
  inFlightRequest = api(`/Widget/WidgetInfoSettings?lang=${lang}`).then((response) => {
    inMemoryCache = response.lang = lang;
    inFlightRequest = null;
    return response;
  });

  return inFlightRequest;
}
