import api from "./api.js";

export default async function apiPostIncreaseAccessibility(options = {}) {
  const response = await api(`/Statistic/increaseAccessibility`, options);

  return response;
}
