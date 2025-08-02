
require("dotenv").config();
const { sequelize, PermissionsModel, TenantsModel, ResourcesModel } = require("../models");

const run = async () => {
  await sequelize.sync();

  const tenant = [
    { id: 1, name: "Acme Corp" },
    { id: 2, name: "Beta Industries" }
 
  ]

  for (const perm of tenant) {
    const exists = await TenantsModel.findOne({ where: perm });
    if (!exists) {
      await TenantsModel.create(perm);
      console.log("Inserted:", perm.name);
    } else {
      console.log("Already exists:", perm.name);
    }
  }

  const resources = [
  { id: 1, tenant_id: 1, type: "users", name: "User Management" },
  { id: 2, tenant_id: 1, type: "reports", name: "Financial Reports" },
  { id: 3, tenant_id: 1, type: "content", name: "Content Library" }
  ];

  for (const perm of resources) {
    const exists = await ResourcesModel.findOne({ where: perm });
    if (!exists) {
      await ResourcesModel.create(perm);
      console.log("Inserted:", perm.name);
    } else {
      console.log("Already exists:", perm.name);
    }
  }

  const permissions = [
    { tenant_id: 1, name: "users:read", action: "read", resource_type: "users", resource_id: 1 },
    { tenant_id: 1, name: "users:create", action: "create", resource_type: "users", resource_id: 1 },
    { tenant_id: 1, name: "reports:read", action: "read", resource_type: "reports", resource_id: 2 },
    { tenant_id: 1, name: "content:*", action: "*", resource_type: "content", resource_id:3 }
  ];

  for (const perm of permissions) {
    const exists = await PermissionsModel.findOne({ where: perm });
    if (!exists) {
      await PermissionsModel.create(perm);
      console.log("Inserted:", perm.name);
    } else {
      console.log("Already exists:", perm.name);
    }
  }

  process.exit();
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
