import { apiUrl } from "./config.js";
export async function listarCitas(){ return fetch(apiUrl("citas")); }