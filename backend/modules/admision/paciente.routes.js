const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();
const controller = require("./paciente.controller");

// CREAR
router.post("/", asyncRoute(controller.crearPaciente));

// 🔥 LISTAR TODOS (ESTO TE FALTABA)
router.get("/", asyncRoute(controller.obtenerPacientes));

// BUSCAR POR DOCUMENTO
router.get(
  "/documento/:tipoIdentificacion/:numeroIdentificacion",
  asyncRoute(controller.buscarPacientePorDocumento)
);

// ACTUALIZAR
router.put("/:id", asyncRoute(controller.actualizarPaciente));

module.exports = router;


