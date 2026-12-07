const { test } = require("node:test");
const assert = require("node:assert/strict");

function cargarConSimulacion(archivo, dependencia, simulacion) {
  const ruta = require.resolve(archivo);
  const rutaDependencia = require.resolve(dependencia);
  const original = require.cache[rutaDependencia];

  require.cache[rutaDependencia] = {
    id: rutaDependencia,
    filename: rutaDependencia,
    loaded: true,
    exports: simulacion,
  };

  delete require.cache[ruta];

  try {
    return require(ruta);
  } finally {
    if (original) {
      require.cache[rutaDependencia] = original;
    } else {
      delete require.cache[rutaDependencia];
    }
    delete require.cache[ruta];
  }
}

function respuesta() {
  return {
    codigo: 200,
    contenido: null,
    status(codigo) {
      this.codigo = codigo;
      return this;
    },
    json(contenido) {
      this.contenido = contenido;
      return this;
    },
  };
}

const paciente = {
  nombres: "Paciente de prueba",
  tipoIdentificacion: "CC",
  numeroIdentificacion: "999999",
  ciudad: "Ibague",
  direccion: "Direccion de prueba",
  fechaNacimiento: "2000-01-01",
  sexo: "Masculino",
  alergico: "No",
  detalleAlergia: "Dato de prueba",
};

function cargarAdmision(existente = null) {
  return cargarConSimulacion(
    "../modules/admision/paciente.controller",
    "../modules/admision/paciente.service",
    {
      buscarPacientePorDocumento: async () => existente,
      crearPaciente: async (data) => data,
      actualizarPaciente: async (id, data) => ({
        _id: id,
        ...data,
      }),
    }
  );
}

test("P01 - Registrar paciente correctamente", async () => {
  const controller = cargarAdmision();
  const res = respuesta();

  await controller.crearPaciente(
    { body: paciente },
    res
  );

  assert.equal(res.contenido.ok, true);
  assert.equal(res.codigo, 200);
});

test("P02 - Rechazar campos obligatorios vacios", async () => {
  const controller = cargarAdmision();
  const res = respuesta();

  await controller.crearPaciente(
    { body: { nombres: "" } },
    res
  );

  assert.equal(res.codigo, 400);
});

test("P03 - Rechazar paciente duplicado", async () => {
  const controller = cargarAdmision(paciente);
  const res = respuesta();

  await controller.crearPaciente(
    { body: paciente },
    res
  );

  assert.equal(res.codigo, 400);
});

test("P04 - Actualizar paciente correctamente", async () => {
  const controller = cargarAdmision();
  const res = respuesta();

  await controller.actualizarPaciente(
    {
      params: { id: "1" },
      body: paciente,
    },
    res
  );

  assert.equal(res.contenido.ok, true);
});

test("P05 - Calcular edad del paciente", async () => {
  const controller = cargarAdmision();
  const res = respuesta();
  const hoy = new Date();

  const nacimiento = new Date(
    hoy.getFullYear() - 25,
    hoy.getMonth(),
    hoy.getDate(),
    12
  );

  await controller.crearPaciente(
    {
      body: {
        ...paciente,
        fechaNacimiento: nacimiento.toISOString(),
      },
    },
    res
  );

  assert.equal(res.contenido.data.edad, 25);
});

test("P06 - Limpiar detalle de alergias", async () => {
  const controller = cargarAdmision();
  const res = respuesta();

  await controller.crearPaciente(
    { body: paciente },
    res
  );

  assert.equal(
    res.contenido.data.detalleAlergia,
    ""
  );
});

const cita = {
  fecha: "2026-12-15",
  hora: "10:00",
  medicoId: "medico-prueba",
};

function cargarCitas(conflicto = null) {
  const consultas = [];

  const servicio = cargarConSimulacion(
    "../modules/citas/cita.service",
    "../modules/citas/cita.model",
    {
      findOne: async (filtro) => {
        consultas.push(filtro);
        return conflicto;
      },
      create: async (data) => data,
      findById: async () => cita,
      findByIdAndUpdate: async (id, data) => ({
        _id: id,
        ...data,
      }),
    }
  );

  return { servicio, consultas };
}

test("P07 - Crear cita disponible", async () => {
  const { servicio } = cargarCitas();

  const resultado = await servicio.crear(cita);

  assert.deepEqual(resultado, cita);
});

test("P08 - Rechazar cita en horario ocupado", async () => {
  const { servicio } = cargarCitas(cita);

  await assert.rejects(
    () => servicio.crear(cita),
    /Ya existe una cita/
  );
});

test("P09 - Editar cita medica", async () => {
  const { servicio, consultas } = cargarCitas();

  const resultado = await servicio.editar("1", cita);

  assert.equal(resultado._id, "1");
  assert.deepEqual(
    consultas[0]._id,
    { $ne: "1" }
  );
});

test("P10 - Reprogramar cita medica", async () => {
  const { servicio } = cargarCitas();

  const resultado = await servicio.reprogramar(
    "1",
    "2026-12-16",
    "11:00"
  );

  assert.equal(resultado.estado, "Reprogramada");
  assert.equal(resultado.hora, "11:00");
});

test("P11 - Rechazar reprogramacion ocupada", async () => {
  const { servicio } = cargarCitas(cita);

  await assert.rejects(
    () => servicio.reprogramar(
      "1",
      cita.fecha,
      cita.hora
    ),
    /Ya existe otra cita/
  );
});

test("P12 - Excluir citas canceladas del filtro", async () => {
  const { servicio, consultas } = cargarCitas();

  await servicio.crear(cita);

  assert.deepEqual(
    consultas[0].estado,
    { $ne: "Cancelada" }
  );
});