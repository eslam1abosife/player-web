import api from "./api.js";

export default async function apiGetLanguageDetector(options = {}) {
    const response = await api(`/Widget/LanguageDetector`, options);

    return response;
}
