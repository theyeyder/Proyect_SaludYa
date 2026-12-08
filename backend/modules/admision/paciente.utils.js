/**
 * Campos obligatorios para el registro
 * y actualizacion de pacientes.
 */
const CAMPOS_OBLIGATORIOS = [
  "nombres",
  "tipoIdentificacion",
  "numeroIdentificacion",
  "ciudad",
  "direccion",
  "fechaNacimiento",
  "sexo",
];

/**
 * Verifica que los campos obligatorios
 * del paciente esten completos.
 *
 * @param {Object} data Datos del paciente.
 * @returns {boolean}
 */
function validarCamposObligatorios(data) {
  return CAMPOS_OBLIGATORIOS.every(
    (campo) => Boolean(data[campo])
  );
}

/**
 * Calcula la edad a partir de la fecha
 * de nacimiento del paciente.
 *
 * @param {string} fecha Fecha de nacimiento.
 * @returns {number}
 */
function calcularEdad(fecha) {
  if (!fecha) return 0;

  const hoy = new Date();
  const nacimiento = new Date(fecha);

  let edad =
    hoy.getFullYear() - nacimiento.getFullYear();

  const mes =
    hoy.getMonth() - nacimiento.getMonth();

  if (
    mes < 0 ||
    (mes === 0 &&
      hoy.getDate() < nacimiento.getDate())
  ) {
    edad--;
  }

  return edad >= 0 ? edad : 0;
}

/**
 * Prepara los datos del paciente antes
 * de su almacenamiento.
 *
 * @param {Object} data Datos del paciente.
 * @returns {Object}
 */
function prepararDatosPaciente(data) {
  const datos = { ...data };

  datos.edad = calcularEdad(datos.fechaNacimiento);

  if (datos.alergico === "No") {
    datos.detalleAlergia = "";
  }

  return datos;
}

module.exports = {
  validarCamposObligatorios,
  calcularEdad,
  prepararDatosPaciente,
};