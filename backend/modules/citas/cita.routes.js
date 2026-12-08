const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();

const controller = require("./cita.controller");

router.post("/", asyncRoute(controller.crearCita));

router.get("/", asyncRoute(controller.obtenerCitas));

router.put("/:id/estado", asyncRoute(controller.actualizarEstado));

router.put("/:id/reprogramar", asyncRoute(controller.reprogramarCita));
router.put("/:id", asyncRoute(controller.editarCita));
module.exports = router;
