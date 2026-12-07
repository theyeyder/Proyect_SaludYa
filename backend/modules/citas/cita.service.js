const Cita = require("./cita.model");

/**
 * Busca conflictos de disponibilidad de citas medicas.
 *
 * @async
 * @param {Object} datos Datos de disponibilidad.
 * @param {string} [idExcluir] Identificador de la cita actual.
 * @returns {Promise<Object|null>} Cita coincidente.
 */
async function buscarConflictoCita(
  { fecha, hora, medicoId },
  idExcluir
) {
  const filtro = {
    fecha,
    hora,
    medicoId,
    estado: { $ne: "Cancelada" },
  };

  if (idExcluir !== undefined) {
    filtro._id = { $ne: idExcluir };
  }

  return Cita.findOne(filtro);
}

/**
 * Registra una nueva cita medica.
 *
 * @async
 * @param {Object} data Informacion de la cita.
 * @returns {Promise<Object>} Cita registrada.
 */
exports.crear = async (data) => {
  const existe = await buscarConflictoCita(data);

  if (existe) {
    throw new Error(
      "Ya existe una cita en esa fecha y hora"
    );
  }

  return Cita.create(data);
};

/**
 * Lista las citas medicas.
 */
exports.listar = async (fecha) => {
  if (fecha) {
    return Cita.find({ fecha }).sort({ hora: 1 });
  }

  return Cita.find().sort({ createdAt: -1 });
};

/**
 * Actualiza el estado de una cita.
 */
exports.actualizarEstado = async (id, estado) => {
  return Cita.findByIdAndUpdate(
    id,
    { estado },
    { new: true }
  );
};

/**
 * Reprograma una cita medica existente.
 */
exports.reprogramar = async (id, fecha, hora) => {
  const citaActual = await Cita.findById(id);

  if (!citaActual) {
    throw new Error("Cita no encontrada");
  }

  const existe = await buscarConflictoCita(
    {
      fecha,
      hora,
      medicoId: citaActual.medicoId,
    },
    id
  );

  if (existe) {
    throw new Error(
      "Ya existe otra cita en esa fecha y hora"
    );
  }

  return Cita.findByIdAndUpdate(
    id,
    {
      fecha,
      hora,
      estado: "Reprogramada",
    },
    { new: true }
  );
};

/**
 * Edita los datos de una cita medica.
 */
exports.editar = async (id, data) => {
  const existe = await buscarConflictoCita(
    data,
    id
  );

  if (existe) {
    throw new Error(
      "Ya existe otra cita en esa fecha y hora"
    );
  }

  return Cita.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );
};