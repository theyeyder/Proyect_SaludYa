const asyncRoute = require("../../../utils/asyncRoute");
const router =
  require("express").Router();

const controller =
  require(
    "./tipoConsulta.controller"
  );

router.get(
  "/",
  asyncRoute(controller.obtener)
);

router.post(
  "/",
  asyncRoute(controller.crear)
);

router.put(
  "/:id",
  asyncRoute(controller.actualizar)
);

router.patch(
  "/:id/estado",
  asyncRoute(controller.cambiarEstado)
);

module.exports = router;