const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/db");

const Resources = sequelize.define(
  "resources",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    tenant_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'tenants',
        key: 'id',
      }
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false
    },
  },
  {
    timestamps: true,
  }
);

module.exports = Resources;
