
const asyncHandler = require('express-async-handler');

const sellerMiddleware = asyncHandler(async (req, res, next) => {
  if (req.user && req.user.role === 'seller') {
    next();
  } else {
    res.status(401);
    throw new Error('Not authorized as a seller');
  }
});

module.exports = { sellerMiddleware };