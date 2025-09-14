const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let labelType = data
  let labelTypeToDelete = await models.subredditLT.findByPk(labelType.name)
  // what to do with labels with this labeltype
  let LTAsToChangeToNone = await models.subredditLTA.findAll({ where: { subredditLTName: labelType.name}})
  await asyncForEach(LTAsToChangeToNone, async LTA => {
    let subredditLName = LTA.subredditLName
    await LTA.destroy()
    await models.subredditLTA.create({ subredditLName: subredditLName, subredditLTName: 'none'})
  })
  await labelTypeToDelete.destroy()
}
