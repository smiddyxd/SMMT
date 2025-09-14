const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {

  let { sub, domain } = data
  // add DSA

  
  let createdDSA = await models.DSA.create({
    subredditName: sub.name,
    domainName: domain.name,
    manual: sub.manual,
    used: sub.used,
  }).catch(err => handleRequestError(err, res, 'creating DSA'))

  // add DSALinkedFroms if there are any

  if (sub.linkedFrom.length !== 0) {
    await asyncForEach(sub.linkedFrom, async lf => {
        await models.DSALinkedFrom.create({
          DSAId: createdDSA.id,
          domainName: lf
        }).catch(err => handleRequestError(err, res, 'creating DSALinkedFrom'))
    })
  }
}
