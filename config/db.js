const { Sequelize } = require("sequelize");
require("dotenv").config();

const db = {};

// const Sequelize = require("sequelize");
const sequelize = new Sequelize("node", "root", "root", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

db.Sequelize = Sequelize;
db.sequelize = sequelize;

module.exports = db;
