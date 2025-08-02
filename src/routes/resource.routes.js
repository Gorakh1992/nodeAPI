const express = require('express');
const router = express.Router({ mergeParams: true });
const resourceController = require('../controllers/resource.controller');

router.post('/', resourceController.createResource);
router.get('/', resourceController.listResources);


module.exports = router;