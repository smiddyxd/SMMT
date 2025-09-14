const { models } = require.main.require('./db/setup')
const { handleMissingParams } = require.main.require('./utils')

exports.getAll = async (req, res) => {
  const domains = await models.domain.findAll()
  const linkedToAssignments = await models.domainLinkedTo.findAll();
  const DSA = await models.DSA.findAll();
  const DSALinkedFrom = await models.DSALinkedFrom.findAll();
  res.status(200).json({ domains, linkedToAssignments, DSA, DSALinkedFrom });
}
