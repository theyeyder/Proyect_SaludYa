const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();

const controller = require("./factura.controller");

router.get("/", asyncRoute(controller.obtenerFacturas));

router.get("/:id", asyncRoute(controller.obtenerFacturaPorId));

router.get(
  "/paciente/:pacienteId",
  asyncRoute(controller.obtenerFacturasPorPaciente)
);

router.post("/", asyncRoute(controller.crearFactura));

router.patch(
  "/:id/estado",
  asyncRoute(controller.cambiarEstadoFactura)
);

module.exports = router;