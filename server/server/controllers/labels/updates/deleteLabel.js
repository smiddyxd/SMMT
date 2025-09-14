const { models } = require('../../../../db/setup')
const { asyncForEach, handleRequestError } = require('../../../../utils')

module.exports = async (data, res) => {
  let label = data
  let labelToDelete = await models.subredditL.findByPk(label.name)
  let labelTypeAssignmentsToDelete = await models.subredditLTA.findAll({where: {subredditLName: label.name}})
  await labelTypeAssignmentsToDelete[0].destroy()
  await labelToDelete.destroy()
}
