const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/db");

const usersRoles = sequelize.define(
  "users_roles",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'user_id',
      }
    },
    roleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'roles',
        key: 'id',
      }
    }
  },
  {
    timestamps: true,
  }
);

module.exports = usersRoles;
