function errorMiddleware(err, req, res, next) {

  console.log("Error:", err.message);

  const statusCode = err.status || 500;

  res.status(statusCode).json({
    success: false,
    status: statusCode,
    message: err.message || "Internal Server Error"
  });

}

module.exports = errorMiddleware;