const express = require('express');
const router = express.Router({ mergeParams: true });
const roleController = require('../controllers/role.controller');

router.post('/', roleController.createRole);
router.get('/', roleController.listRoles);
router.put('/:roleId/permissions', roleController.assignPermissions);

module.exports = router;