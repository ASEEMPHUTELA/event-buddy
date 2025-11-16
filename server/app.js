const express = require("express");
const cors = require("cors");
const config = require("./config/config");
const authRouter = require("./src/routes/auth.route");
const eventsRouter = require("./src/routes/events.route");
const registerEventRouter = require("./src/routes/registerEvent.route"); // Be sure this file is named exactly this!
const ticketRouter = require("./src/routes/ticket.route");
const adminRouter = require("./src/routes/admin.route");
const sequelize = require("./src/connections/sequelize");
const errorHandler = require("./src/middleware/errorHandler");
const cookieParser = require("cookie-parser");

const app = express(); // <<<<<< Initialization must be before any use of app!

app.use(express.json());
app.use(cookieParser());

const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
};
app.use(cors(corsOptions));

app.get("/", (req, res) => {
  res.send("Server is up. Use /api/... routes");
});

app.use("/api/auth", authRouter);
app.use("/api/events", eventsRouter);
app.use("/api/registrationevents", registerEventRouter); // <<<<<< This matches your frontend and your backend filename
app.use("/api/ticket", ticketRouter);
app.use("/api/admin", adminRouter);

app.use(errorHandler);

const PORT = config.PORT || 8000;
sequelize
  .sync({ alter: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync DB or start server:", err);
    process.exit(1);
  });

module.exports = app;
