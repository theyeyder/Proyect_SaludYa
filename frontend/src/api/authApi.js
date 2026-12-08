import { apiUrl } from "./config.js";
const BASE_URL = apiUrl("auth");

export async function login(data) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}