import api from "./api.js";

export default async function apiGetVoiceCommands(lang) {
    const response = await api(`/Widget/VoiceCommands?lang=${lang}`);

    return response;
}
