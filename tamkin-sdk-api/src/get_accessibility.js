import api from "./api.js";

let inMemoryCache = null;
let inFlightRequest = null;

export default async function apiGetAccessibility() {
    // Check if already fetched in-memory
    if (inMemoryCache) {
        return inMemoryCache;
    }

    // If request already in progress, wait for it
    if (inFlightRequest) {
        return inFlightRequest;
    }

    // Make API request
    inFlightRequest = api(`/Widget/GetAccessibility`).then(response => {
        inMemoryCache = response;
        inFlightRequest = null;
        return response;
    });

    return inFlightRequest;
}
