// server/config/config.js
require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5001,
  JWT_SECRET: process.env.JWT_SECRET || "secret123",

  username: process.env.DB_USER || "event_user",
  password: process.env.DB_PASSWORD || "event123",
  database: process.env.DB_NAME || "eventbuddy",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  dialect: "postgres",

  Node_ENV: process.env.NODE_ENV || "development",
};
