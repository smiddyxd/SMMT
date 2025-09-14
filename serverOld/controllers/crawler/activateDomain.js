const { models } = require.main.require('./db/setup')
const { handleMissingParams, writeToFile } = require.main.require('./utils')

exports.activateDomain = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'url', ['domain'], 'crawl')
  if (parameterMissing) return

  let { domain } = req.params

  let domainInDB = await models.domain.findByPk(domain)
  domainInDB.active = true
  await domainInDB.save()
  res.status(200).end()
}
