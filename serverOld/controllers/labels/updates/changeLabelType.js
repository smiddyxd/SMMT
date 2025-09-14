const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let { name, type } = data
  console.log('data', data)
  let LTAInDB = await models.subredditLTA.findAll({ where: { subredditLName: name}})
  LTAInDB = LTAInDB[0]
  await LTAInDB.destroy()
  await models.subredditLTA.create({ subredditLName: name, subredditLTName: type})
}
