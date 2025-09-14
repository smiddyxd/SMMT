let { Op } = require('sequelize')
let { v4: uuid } = require('uuid')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, splitBulkCreate } = require('../../../../utils')
const { models } = require('../../../../db/setup')
module.exports = async (uniqueFormattedQSs, domain) => {
  let existingQSs = await models.queryString.findAll({ where: { domainName: domain } })
  let updatedQSs = []
  
  uniqueFormattedQSs.forEach(qs => {
    let dupInDB = existingQSs.find(item => item.queryString === qs.queryString)
    if (dupInDB) { updatedQSs.push({ ...dupInDB.dataValues, count: dupInDB.dataValues.count + qs.count }) }
    else { updatedQSs.push(qs) }
  })
  
  // let updatedQSs = require('../tests/saveData/saveQSs/updatedQSs_19-12-45.json').map(qs => {
  //   if (qs.uuid === undefined) return {...qs, uuid: uuid()}
  //   return qs
  // })
  // writeToFile(`./app/crawl/tests/saveData/saveQSs/updatedQSs_${getCurrentTimeString()}.json`, updatedQSs)
  await splitBulkCreate(models.queryString, updatedQSs, { updateOnDuplicate: ["count"] }, 100)

  // await models.queryString.bulkCreate(updatedQSs, { updateOnDuplicate: ["count"] }).catch(err => writeToFile(`./app/crawl/Crawler/tests/saveData/create-err_${getCurrentTimeString()}.json`, err))
  await deleteNullQSs()
}

const deleteNullQSs = async () => {
  let nullQSs = await models.queryString.findAll({ where: { queryString: { [Op.is]: null } } })
  await asyncForEach(nullQSs, async qs => {
    await qs.destroy()
  })
}
