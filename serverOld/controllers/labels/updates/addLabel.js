const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let label = data
  await models.subredditL.create({ name: label.name })
  await models.subredditLTA.create({ subredditLName: label.name, subredditLTName: label.type })
}
