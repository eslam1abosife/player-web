import api from "./api.js";

export default async function apiPostTranslationData(options = {}) {
    const response = await api(`/Widget/TranslationData`, options);

    return response;
}
