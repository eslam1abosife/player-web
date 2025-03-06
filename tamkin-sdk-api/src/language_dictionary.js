import api from "./api.js";

export default async function apiGetLanguageDictionary(options = {}) {
    const response = await api(`/Widget/LanguageDictionary`, options);

    return response;
}
