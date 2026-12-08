import { apiUrl } from "./config.js";
export async function listarHistorias(){ return fetch(apiUrl("historias")); }