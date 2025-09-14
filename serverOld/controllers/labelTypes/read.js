const { models } = require.main.require('./db/setup')

exports.getAll = async (req, res) => {
  const labelTypes = await models.subredditLT.findAll();
  res.status(200).json(labelTypes);
}
