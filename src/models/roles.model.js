const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/db");

const Roles = sequelize.define(
  "roles",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    tenant_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tenants',
        key: 'id',
      }
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    parent_role_id: {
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

module.exports = Roles;
