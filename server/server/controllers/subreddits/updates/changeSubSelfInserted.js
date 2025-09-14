const { models } = require('../../../../db/setup')
const { asyncForEach, handleRequestError } = require('../../../../utils')

module.exports = async (data, res) => {
  let sub = data
  
  let subInDB = await models.subreddit.findByPk(sub.name)
  subInDB.selfInserted = sub.selfInserted
  await subInDB.save()
}
