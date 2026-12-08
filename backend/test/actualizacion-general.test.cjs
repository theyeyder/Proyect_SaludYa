const { test } = require("node:test");
const assert = require("node:assert/strict");
const asyncRoute = require("../utils/asyncRoute");

test("G01 - controlador conserva argumentos y respuesta", async () => {
  const req = {}, res = {};
  let called = false;
  await asyncRoute((r, s, n) => {
    assert.equal(r, req); assert.equal(s, res); assert.equal(typeof n, "function"); called = true;
  })(req, res, assert.fail);
  assert.equal(called, true);
});
test("G02 - excepcion sincronica llega a next", async () => {
  const error = new Error("prueba");
  let received;
  await asyncRoute(() => { throw error; })({}, {}, e => { received = e; });
  assert.equal(received, error);
});
test("G03 - rechazo asincrono llega a next", async () => {
  const error = new Error("prueba");
  let received;
  await asyncRoute(async () => { throw error; })({}, {}, e => { received = e; });
  assert.equal(received, error);
});
test("G04 - login rechaza objetos antes de consultar usuarios", async () => {
  const model = require.resolve("../modules/configuracion/usuario.model");
  const jwt = require.resolve("../utils/jwt");
  const previous = [require.cache[model], require.cache[jwt]];
  require.cache[model] = { exports: { findOne: () => assert.fail("No debe consultar") } };
  require.cache[jwt] = { exports: { generarToken: () => assert.fail("No debe generar token") } };
  const controller = require.resolve("../modules/auth/auth.controller");
  delete require.cache[controller];
  try {
    const { login } = require(controller);
    for (const body of [{username: {$ne:null}, password: "x"}, {username:"x",password:{$ne:null}}, {}]) {
      let status, result;
      await login({body}, {status(n){status=n;return this;},json(v){result=v;return this;}});
      assert.equal(status,400); assert.equal(result.ok,false);
    }
  } finally {
    delete require.cache[controller];
    [model,jwt].forEach((p,i) => { if(previous[i]) require.cache[p]=previous[i]; else delete require.cache[p]; });
  }
});
