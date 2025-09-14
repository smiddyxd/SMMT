const { models } = require.main.require('./db/setup')
const { handleMissingParams, writeToFile } = require.main.require('./utils')

exports.deactivateDomain = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'url', ['domain'], 'crawl')
  if (parameterMissing) return

  let { domain } = req.params
  
  console.log(domain)
  
  let domainInDB = await models.domain.findByPk(domain)
  domainInDB.active = false
  await domainInDB.save()
  res.status(200).end()
}
