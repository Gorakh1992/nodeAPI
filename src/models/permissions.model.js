const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/db");

const PermissionsModel = sequelize.define(
  "permissions",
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
    action: {
        type: DataTypes.STRING,
        allowNull: false
    },
    resource_type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    resource_id: {
        type: DataTypes.STRING,
        allowNull: true
    }
  },
  {
    timestamps: true,
  }
);

module.exports = PermissionsModel;
