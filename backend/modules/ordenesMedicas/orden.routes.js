const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();

const controller = require("./orden.controller");

router.get("/", asyncRoute(controller.obtenerOrdenes));

router.get("/tipo/:tipo", asyncRoute(controller.obtenerOrdenesPorTipo));

router.get("/historia/:historiaId", asyncRoute(controller.obtenerOrdenesPorHistoria));

router.get("/paciente/:pacienteId", asyncRoute(controller.obtenerOrdenesPorPaciente));

router.get("/:id", asyncRoute(controller.obtenerOrdenPorId));

router.post("/", asyncRoute(controller.crearOrden));

router.patch("/:id/anular", asyncRoute(controller.anularOrden));

module.exports = router;