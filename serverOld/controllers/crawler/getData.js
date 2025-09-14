const { handleMissingParams, readJsonFile } = require.main.require('./utils')

exports.getData = async (req, res) => {
  let domainsInDB = await models.domain.findAll()
  let metaData = await readJsonFile('./app/crawl/meta.json')
  let stats = await readJsonFile('./app/crawl/stats.json')
  res.json({
    activeDomains: domainsInDB.map(d => {return {name: d.dataValues.name, active: d.dataValues.active}}),
    metaData,
    stats
  }).end()
}
