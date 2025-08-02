const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/db");

const usersPermission = sequelize.define(
  "users_permission",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "roles",
        key: "id",
      },
    },
    permission_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "permissions",
        key: "id",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = usersPermission;
