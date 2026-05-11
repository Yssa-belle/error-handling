const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());



// =========================
// SUCCESS ROUTE
// =========================

app.get("/success", (req, res) => {
  res.json({
    success: true,
    message: "Request successful"
  });
});



// =========================
// ERROR ROUTE (INTENTIONAL)
// =========================

app.get("/error", (req, res) => {
  throw new Error("This is a test error!");
});



// =========================
// 404 ROUTE HANDLER
// =========================

app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});



// =========================
// ERROR MIDDLEWARE (GLOBAL)
// =========================

const errorMiddleware = require("./middleware/errorMiddleware");

app.use(errorMiddleware);



// =========================
// START SERVER
// =========================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});