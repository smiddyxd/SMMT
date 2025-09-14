const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let sub = data
  
  let subInDB = await models.subreddit.findByPk(sub.name)
  subInDB.selfInserted = sub.selfInserted
  await subInDB.save()
}
