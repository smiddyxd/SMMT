const { asyncForEach } = require('../../../../../utils')
const { models } = require('../../../../../db/setup')
module.exports = async (QSsInDB) => {
  let updatedQSsInDB = QSsInDB.map(qs => {return {...qs.dataValues, processed: true}})
  await models.queryString.bulkCreate(updatedQSsInDB, {updateOnDuplicate: ["processed"]})
  // await asyncForEach(QSsInDB, async qs => {
  //   qs.processed = true
  //   await qs.save()
  // })
}
