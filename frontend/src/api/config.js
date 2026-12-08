/** Direccion del backend configurable sin editar cada modulo. */
export const DEFAULT_BACKEND = "https://proyect-saludya-backend.onrender.com";

export function resolverBackend(valor) {
  const base = (valor || "").trim().replace(/\/+$/, "") || DEFAULT_BACKEND;
  const url = new URL(base);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("VITE_API_BASE_URL debe ser un origen HTTP(S), sin ruta ni credenciales");
  }
  return url.origin;
}

export const API_ORIGIN = resolverBackend(import.meta.env?.VITE_API_BASE_URL);
export const apiUrl = (ruta) => `${API_ORIGIN}/api/${ruta.replace(/^\/+/, "")}`;
