const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();
const controller = require("./usuario.controller");

router.get("/", asyncRoute(controller.obtenerUsuarios));
router.post("/", asyncRoute(controller.crearUsuario));
router.get("/medicos", asyncRoute(controller.obtenerMedicos));

router.patch("/:id/estado", asyncRoute(controller.cambiarEstadoUsuario));
router.patch("/:id/password", asyncRoute(controller.cambiarPassword));

router.patch(
  "/:id/reset-password",
  asyncRoute(controller.resetPassword)
);

module.exports = router;