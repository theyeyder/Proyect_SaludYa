const asyncRoute = require("../../utils/asyncRoute");
const router = require("express").Router();
const controller = require("./auth.controller");

router.post("/login", asyncRoute(controller.login));

module.exports = router;