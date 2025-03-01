import api from "./api.js";

export default async function apiGetAccessibility() {
    const response = await api(`/Widget/GetAccessibility`);

    return response;
}
