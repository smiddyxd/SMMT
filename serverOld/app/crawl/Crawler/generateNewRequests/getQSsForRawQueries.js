const { models } = require('../../../../db/setup')
const { IndexHints, Op } = require('sequelize')

module.exports = async (domain, limit) => {
  let QSs = await models.queryString.findAll({
    where: { [Op.and]: [{ domainName: domain }, { processed: false }] },
    indexHints: [{ type: IndexHints.USE, values: ['by_count'] }], // test with and without 
    limit,
    order: [['count', 'DESC']]
  })
  return QSs
}
