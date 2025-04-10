import api from "./api.js";

export default async function apiGetPlayer(val) {
    const response = await api(`/Widget/GetPlayer?player_name=${val}`);

    return response;
}
