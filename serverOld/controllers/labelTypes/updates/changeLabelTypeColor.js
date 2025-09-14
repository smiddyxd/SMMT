const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let { name, color } = data
  let LTInDB = await models.subredditLT.findAll({ where: { name: name}})
  LTInDB = LTInDB[0]
  LTInDB.color = color
  await LTInDB.save()
}
