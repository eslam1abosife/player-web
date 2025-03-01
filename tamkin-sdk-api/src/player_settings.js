import api from "./api.js";

export default async function apiGetPlayerSettings(lang) {
    const response = await api(`/Widget/playerSettings?lang=${lang}`);

    return response;
}
