import { apiUrl } from "./config.js";
export async function listarOrdenes(){ return fetch(apiUrl("ordenes")); }