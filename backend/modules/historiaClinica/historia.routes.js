const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();

const controller = require("./historia.controller");



router.get(
  "/",
  asyncRoute(controller.obtenerHistorias)
);

router.get(
  "/paciente/:pacienteId",
  asyncRoute(controller.obtenerHistoriasPorPaciente)
);

router.get(
  "/:id",
  asyncRoute(controller.obtenerHistoriaPorId)
);

router.post(
  "/",
  asyncRoute(controller.crearHistoria)
);
router.put(
  "/:id",
  asyncRoute(controller.actualizarHistoria)
);

router.patch(
  "/:id/finalizar",
  asyncRoute(controller.finalizarHistoria)
);

module.exports = router;