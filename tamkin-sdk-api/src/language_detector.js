import api from "./api.js";

let inMemoryCache = null;
let inFlightRequest = null;

export default async function apiGetLanguageDetector(options = {}) {
  // Check if already fetched in-memory
  if (inMemoryCache) {
    return inMemoryCache;
  }

  // Check if already stored in sessionStorage
  const sessionData = sessionStorage.getItem("tamkin_api_language_detector");
  if (sessionData) {
    inMemoryCache = JSON.parse(sessionData);
    return inMemoryCache;
  }

  // If request already in progress, wait for it
  if (inFlightRequest) {
    return inFlightRequest;
  }

  // Make API request
  inFlightRequest = api(`/Widget/LanguageDetector`, options).then((response) => {
    inMemoryCache = response;
    sessionStorage.setItem("tamkin_api_language_detector", JSON.stringify(response));
    inFlightRequest = null;
    return response;
  });

  return inFlightRequest;
}
