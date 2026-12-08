const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();
const controller = require("./documento.controller");

router.get("/", asyncRoute(controller.obtenerDocumentos));
router.get("/:tipoDocumento/:numeroDocumento", asyncRoute(controller.buscarDocumentosPaciente));
router.post("/", asyncRoute(controller.crearDocumento));

module.exports = router;
