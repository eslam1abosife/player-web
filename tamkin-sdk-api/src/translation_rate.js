import api from "./api.js";

export default async function apiGetTranslationRate(options = {}) {
    const response = await api(`/Widget/TranslationRate`, options);

    return response;
}
