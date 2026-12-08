import { test } from "node:test";
import assert from "node:assert/strict";
import { resolverBackend, apiUrl, DEFAULT_BACKEND } from "../src/api/config.js";
import { leerUsuario } from "../src/utils/session.js";

test("G05 - backend predeterminado se conserva", () => {
  assert.equal(resolverBackend(""), DEFAULT_BACKEND);
  assert.equal(apiUrl("citas"), `${DEFAULT_BACKEND}/api/citas`);
});
test("G06 - origen local configurable", () => {
  assert.equal(resolverBackend(" http://localhost:4000/ "), "http://localhost:4000");
});
test("G07 - configuraciones invalidas se rechazan", () => {
  for (const valor of ["ftp://localhost", "https://example.com/api", "https://user:pass@example.com"]) assert.throws(() => resolverBackend(valor));
});
test("G08 - sesion corrupta no interrumpe la interfaz", () => {
  assert.equal(leerUsuario({getItem: () => "{"}), null);
  assert.equal(leerUsuario({getItem: () => "[]"}), null);
  assert.equal(leerUsuario({getItem: () => null}), null);
});
test("G09 - sesion valida conserva el usuario", () => {
  const usuario = {nivelAcceso: "Administrador"};
  assert.deepEqual(leerUsuario({getItem: () => JSON.stringify(usuario)}), usuario);
});
