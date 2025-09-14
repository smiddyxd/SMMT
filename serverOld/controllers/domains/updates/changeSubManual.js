const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {

  let { sub, domain } = data

  let DSA = await models.DSA.findAll({ where: { domainName: domain.name, subredditName: sub.name } })
  DSA[0].manual = sub.manual
  await DSA[0].save()
}
