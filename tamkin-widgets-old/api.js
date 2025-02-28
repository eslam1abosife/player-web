export default async function api(url, options = {}) {
  // Base URL
  const baseUrl = process.env.API_URL;

  // Get User IP
  // let ipUser = "";
  // if(!ipUser) {
  //   await fetch("https://api64.ipify.org?format=json")
  //   .then((response) => response.json())
  //   .then((data) => (ipUser = data.ip))
  //   .catch((error) => console.error("Error fetching IP:", error));
  // }
  
  // Default Headers
  const defaultHeaders = {
    "Content-Type": "application/json",
    page_path: location.href,
    // user_ip: ipUser,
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
