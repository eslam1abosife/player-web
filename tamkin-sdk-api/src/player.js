import api from "./api.js";

export default async function apiGetPlayer(val) {
    const response = await api(val ? `/Widget/GetPlayer?player_name=${val}` : `/Widget/GetPlayer`);

    return response;
}
