import api from "./api.js";

export default async function apiPostQuestionBot(options = {}) {
    const response = await api(`/Widget/QuestionBot`, options);

    return response;
}