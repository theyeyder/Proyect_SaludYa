import { apiUrl } from "./config.js";
export async function listarFacturas(){ return fetch(apiUrl("facturas")); }