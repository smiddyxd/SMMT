const { Op } = require("sequelize");
const { models } = require('../../../../db/setup')
const { asyncForEach, handleRequestError } = require('../../../../utils')

module.exports = async (data, res) => {
  let { sub, domain } = data
  let DSAToDelete = await models.DSA.findAll({where: {[Op.and]: [{domainName: domain.name}, {subredditName: sub.name}]}})
  let DSALinkedFromsToDelete = await models.DSALinkedFrom.findAll({ where: { DSAId: DSAToDelete[0].id}})
  await DSAToDelete[0].destroy()
  asyncForEach(DSALinkedFromsToDelete, async item => {
    await item.destroy()
  })
}
