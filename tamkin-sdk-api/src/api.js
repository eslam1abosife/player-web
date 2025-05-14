export default async function api(url, options = {}) {
  // Base URL
  const baseUrl = process.env.API_URL;
  
  // Default Headers
  const defaultHeaders = {
    "Content-Type": "application/json",
    "page-path": location.href,
  };

  const config = {
    method: "GET", // Default Method
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers, // Merge More Headers
    },
  };

  // Convert Body To JSON
  if (config.body && typeof config.body !== "string") {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${baseUrl}${url}`, config);

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
}
