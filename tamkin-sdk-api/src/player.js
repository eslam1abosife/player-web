import api from "./api.js";

export default async function apiGetPlayer(val,options = {}) {
    const response = await api(val ? `/Widget/GetPlayer?player_name=${val}` : `/Widget/GetPlayer`,options);

    return response;
}
