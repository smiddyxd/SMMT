const { models } = require('../../../db/setup')
const { handleMissingParams } = require('../../../utils')

exports.getAll = async (req, res) => {
  const subreddits = await models.subreddit.findAll();
  const labelAssignments = await models.subredditLA.findAll();
  res.status(200).json({ subreddits, labelAssignments });
}
