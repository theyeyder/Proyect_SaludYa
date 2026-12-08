/** Reenvia excepciones y rechazos de controladores a Express 4. */
module.exports = function asyncRoute(handler) {
  return function (req, res, next) {
    return Promise.resolve().then(() => handler(req, res, next)).catch(next);
  };
};
