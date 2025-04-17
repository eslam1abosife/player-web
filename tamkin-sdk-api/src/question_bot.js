import api from "./api.js";

export default async function apiPostQuestionBot(data) {
    const response = await api(`/Widget/QuestionBot`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    return response;
}