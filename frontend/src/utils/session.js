/** Recupera la sesion local sin bloquear la interfaz si el JSON es invalido. */
export function leerUsuario(storage = globalThis.localStorage) {
  try {
    const usuario = JSON.parse(storage.getItem("usuario") || "null");
    return usuario && typeof usuario === "object" && !Array.isArray(usuario) ? usuario : null;
  } catch {
    return null;
  }
}
