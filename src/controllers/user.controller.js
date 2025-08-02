const {UsersModel, RolesModel, PermissionsModel} = require('../models')

exports.createUser = async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { name, email } = req.body;

    if (!name || !email) {
      return res
        .status(400)
        .json({ status: false, message: "Name and email are required." });
    }

    try {
      const existing = await UsersModel.findOne({
        where: { email, tenant_id: tenantId },
      });
      if (existing) {
        return res
          .status(400)
          .json({
            status: false,
            message: "User already exists in this tenant.",
          });
      }

      const user = await UsersModel.create({
        name,
        email,
        tenant_id: tenantId,
      });
      return res.status(201).json({ status: true, data: user });
    } catch (err) {
      console.error(err);
      return res
        .status(500)
        .json({ status: false, message: "Internal server error." });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

exports.getUser = async (req, res) => {
  const { tenantId, userId } = req.params;

  try {
    const user = await UsersModel.findOne({
      where: { id: userId, tenant_id: tenantId },
      include: [{ model: RolesModel, through: { attributes: [] }, attributes: ['id', 'name'] }]
    });

    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found in this tenant.' });
    }

    const roleIds = user.roles.map(role => role.name);

    return res.status(200).json({
      status: true,
      data: {
        id: user.id,
        tenantId: user.tenant_id,
        email: user.email,
        name: user.name,
        roles: roleIds
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

exports.assignRoles = async (req, res) => {
  const { tenantId, userId } = req.params;
  const { roles } = req.body; // expecting an array of role IDs

  if (!Array.isArray(roles) || roles.length === 0) {
    return res.status(400).json({ status: false, message: 'Roles must be a non-empty array.' });
  }

  try {
    const user = await UsersModel.findOne({ where: { id: userId, tenant_id: tenantId } });
    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found in this tenant.' });
    }

    const validRoles = await RolesModel.findAll({
      where: {
        id: roles,
        tenant_id: tenantId
      }
    });

    if (validRoles.length !== roles.length) {
      return res.status(400).json({ status: false, message: 'One or more roles are invalid or not in the tenant.' });
    }

    await user.setRoleModels(validRoles); // set associations (many-to-many)

    return res.status(200).json({ status: true, message: 'Roles assigned successfully.', roles });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

exports.getUserPermissions = async (req, res) => {
  const { tenantId, userId } = req.params;

  try {
    const user = await UsersModel.findOne({
      where: { id: userId, tenant_id: tenantId },
      include: {
        model: RolesModel,
        include: {
          model: PermissionsModel,
          attributes: ['name'],
          through: { attributes: [] }
        },
        through: { attributes: [] }
      }
    });

    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found in this tenant.' });
    }

    const roles = user.RoleModels || [];
    const effectivePermissions = [];

    roles.forEach(role => {
      if (role.permissions) {
        role.permissions.forEach(perm => {
          effectivePermissions.push({
            permission: perm.name,
            grantedBy: role.id
          });
        });
      }
    });

    return res.status(200).json({
      status: true,
      userId: user.id,
      roles: roles.map(r => r.id),
      effectivePermissions
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

exports.checkPermission = async (req, res) => {
  const { tenantId } = req.params;
  const { userId, action, resourceType, resourceId } = req.body;

  if (!userId || !action || !resourceType) {
    return res.status(400).json({ status: false, message: 'Missing required fields: userId, action, resourceType' });
  }

  try {
    const user = await UsersModel.findOne({
      where: { id: userId, tenant_id: tenantId },
      include: {
        model: RolesModel,
        include: {
          model: PermissionsModel,
          through: { attributes: [] }
        },
        through: { attributes: [] }
      }
    });

    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found in this tenant.' });
    }

    const roles = user.roles || [];
    const grantedBy = [];
    let allowed = false;

    roles.forEach(role => {
      if (role.permissions) {
        role.permissions.forEach(perm => {
          const matchesAction = perm.action === action || perm.action === '*';
          const matchesType = perm.resource_type === resourceType;
          const matchesId = !resourceId || !perm.resource_id || perm.resource_id === resourceId;

          if (matchesAction && matchesType && matchesId) {
            allowed = true;
            grantedBy.push(role.id);
          }
        });
      }
    });

    return res.status(200).json({
      allowed,
      reason: allowed ? 'Permission granted by role(s).' : 'Permission denied.',
      grantedBy
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};


