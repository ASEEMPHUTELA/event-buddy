// server/src/connections/sequelize/index.js
const config = require("../../../config/config.js");
const env = process.env.NODE_ENV || "development";
const Sequelize = require("sequelize");

const sequelizeOptions = {
  host: config.host,
  port: config.port,
  dialect: config.dialect,
  logging: false,
};

// If production expects a single DATABASE_URL env var, the project would use:
// new Sequelize(process.env.DATABASE_URL, { ...sequelizeOptions, dialectOptions: { ssl: true }})
const sequelize =
  env === "production"
    ? new Sequelize(process.env[config.use_env_variable] || "", {
        ...sequelizeOptions,
        logging: false,
      })
    : new Sequelize(
        config.database,
        config.username,
        config.password,
        sequelizeOptions
      );

module.exports = sequelize;
