const { models } = require('../../../../db/setup')
const { Op } = require('sequelize')

module.exports = async (QSs, DSAs) => {
  let queryStrings = QSs.map(qs => qs.queryString)
  let subs = DSAs.map(DSA => DSA.subredditName)
  
  let dupsInDB = await models.processedQuery.findAll({ where: { [Op.and]: [{ subredditName: subs }, { queryString: queryStrings }, { fetchedAt: { [Op.gt]: Date.now() - 1000 * 60 * 60 * 24 * 30}}]}})
  let dupsInDBDataValues = dupsInDB.map(dup => dup.dataValues)
  return dupsInDBDataValues
}
