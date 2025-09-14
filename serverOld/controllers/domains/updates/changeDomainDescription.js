const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {

  let { name, description } = data

  console.log('name', name)
  console.log('description', description)

  let domainInDB = await models.domain.findByPk(name)
  domainInDB.description = description
  await domainInDB.save()
}
