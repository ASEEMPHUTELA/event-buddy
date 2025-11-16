// This is a global error handler
function errorHandler(err, req, res, next) {
  // Add this line to log errors to the terminal
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong..";

  return res.status(statusCode).json({ msg: message });
}

module.exports = errorHandler;
