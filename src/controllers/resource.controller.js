const {ResourcesModel} = require('../models')
exports.createResource = async (req, res) => {
  const { tenantId } = req.params;
  const { name, type } = req.body;

  if (!name || !type) {
    return res.status(400).json({ status: false, message: 'Missing required fields: name and type.' });
  }

  try {
    const existing = await ResourcesModel.findOne({
      where: { name, type, tenant_id: tenantId }
    });

    if (existing) {
      return res.status(400).json({ status: false, message: 'Resource already exists for this tenant.' });
    }

    const resource = await ResourcesModel.create({ name, type, tenant_id: tenantId });

    return res.status(201).json({ status: true, data: resource });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};

exports.listResources = async (req, res) => {
  const { tenantId } = req.params;

  try {
    const resources = await ResourcesModel.findAll({
      where: { tenant_id: tenantId },
      attributes: ['id', 'name', 'type']
    });

    return res.status(200).json({ status: true, data: resources });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, message: 'Internal server error.' });
  }
};
