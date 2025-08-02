const express = require('express');
const router = express.Router({ mergeParams: true });
const UserController = require('../controllers/user.controller');

router.post('/', UserController.createUser);
router.get('/:userId', UserController.getUser);
router.put('/:userId/roles', UserController.assignRoles);
router.get('/:userId/permissions', UserController.getUserPermissions);

module.exports = router;