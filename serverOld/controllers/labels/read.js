const { models } = require.main.require('./db/setup')

exports.getAll = async (req, res) => {
  const labels = await models.subredditL.findAll();
  const labelTypeAssignments = await models.subredditLTA.findAll();
  res.status(200).json({ labels, labelTypeAssignments });
}
