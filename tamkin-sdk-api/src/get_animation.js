import api from "./api.js";

export default async function apiGetAnimation(options = {}) {
    const response = await api(`/ai/GetAnimation`, options);

    return response;
}
