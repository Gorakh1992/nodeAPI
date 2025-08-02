const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/db");

const Users = sequelize.define(
  "users",
  {
    user_Id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tenant_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tenants',
        key: 'id',
      }
    }
  },
  {
    timestamps: true,
  }
);

module.exports = Users;
