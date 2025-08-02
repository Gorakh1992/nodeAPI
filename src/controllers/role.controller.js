
const {PermissionsModel, RolesModel, Sequelize} = require('../models')
exports.createRole = async (req, res) => {
  const { tenantId } = req.params;
  const { name, parentRoleId, permissions } = req.body;

  if (!name) {
    return res.status(400).json({ status: false, message: 'Role name is required.' });
  }

  try {
    const role = await RolesModel.create({
      name,
      tenant_id: tenantId,
      parent_role_id: parentRoleId || null
    });

    if (Array.isArray(permissions) && permissions.length > 0) {
      const permissionRecords = await PermissionsModel.findAll({
        where: {
          tenant_id: tenantId,
          [Sequelize.Op.or]: permissions.map(p => ({
            action: p.action,
            resource_type: p.resourceType,
            ...(p.resourceId ? { resource_id: p.resourceId } : {})
          }))
        }
      });
      await role.setPermissionModels(permissionRecords);
    }

    return res.status(201).json({
      status: true,
      data: {
        id: role.id,
        name: role.name,
        parentRoleId: role.parent_role_id
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

exports.listRoles = async (req, res) => {
  const { tenantId } = req.params;

  try {
    const roles = await RolesModel.findAll({
      where: { tenant_id: tenantId },
      attributes: ['id', 'name', 'parent_role_id']
    });

    return res.status(200).json({
      status: true,
      data: roles.map(role => ({
        id: role.id,
        name: role.name,
        parentRoleId: role.parent_role_id
      }))
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

exports.assignPermissions = async (req, res) => {
  const { tenantId, roleId } = req.params;
  const { permissions } = req.body; // expecting array of permission objects

  if (!Array.isArray(permissions) || permissions.length === 0) {
    return res.status(400).json({ status: false, message: 'Permissions must be a non-empty array.' });
  }

  try {
    const role = await RolesModel.findOne({ where: { id: roleId, tenant_id: tenantId } });
    if (!role) {
      return res.status(404).json({ status: false, message: 'Role not found in this tenant.' });
    }

    const permissionRecords = await PermissionsModel.findAll({
      where: {
        tenant_id: tenantId,
        [Sequelize.Op.or]: permissions.map(p => ({
          action: p.action,
          resource_type: p.resourceType,
          ...(p.resourceId ? { resource_id: p.resourceId } : {})
        }))
      }
    });

    await role.setPermissionModels(permissionRecords);

    return res.status(200).json({ status: true, message: 'Permissions assigned successfully.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

