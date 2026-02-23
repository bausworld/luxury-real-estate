// Email verification for spec sheet leads is handled in leadController
// This middleware is kept as a pass-through for legacy route compatibility
module.exports.checkEmailVerification = (req, res, next) => next();