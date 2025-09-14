const { Op } = require("sequelize");
const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let { name } = data
  // add DSA
  let domainToDelete = await models.domain.findByPk(name)
  await domainToDelete.destroy()

  let domainLinkedTosToDelete = await models.domainLinkedTo.findAll({where: {linkedToDomainName: name}})
  asyncForEach(domainLinkedTosToDelete, async item => {
    await item.destroy()
  })
}
