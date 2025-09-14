const { models } = require.main.require('./db/setup')
const { getAllFilesInDir, readJsonFile, asyncForEach } = require.main.require('./utils')

exports.getAll = async (req, res) => {
  let CPs = await models.contentPiece.findAll()
  let queries = await models.processedQuery.findAll()
  res.status(200).json({ CPs, queries })
}
