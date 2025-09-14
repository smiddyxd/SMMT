const { models } = require('../../../../db/setup')
const { asyncForEach, handleRequestError } = require('../../../../utils')

module.exports = async (data, res) => {
  let domain = data
  await models.domain.create({name: domain.name, description: domain.description})
}
