const {sequelize, Sequelize} = require("../../config/db");
const TenantsModel = require("./tenants.model");
const UsersModel = require('./users.model')
const RolesModel = require('./roles.model')
const PermissionsModel = require('./permissions.model')
const ResourcesModel = require('./resources.model')
const UserRolesModel = require('./userRoles.model')
const UsersPermissionModel = require('./userPermission.model')

const db = { sequelize, Sequelize, TenantsModel, UsersModel, RolesModel, PermissionsModel, ResourcesModel, UserRolesModel, UsersPermissionModel };

module.exports = db;
