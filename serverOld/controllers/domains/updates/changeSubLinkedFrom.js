const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {

  let { sub, domain } = data

  // console.log('changeSubLinkedFrom')
  // console.log(domain.name, sub.name, sub.linkedFrom)
  // console.log({ subredditName: sub.name, domainName: domain.name })

  let relevantDSA = await models.DSA.findAll({where: {subredditName: sub.name, domainName: domain.name}})
  // console.log('relevantDSA', relevantDSA[0].id, relevantDSA[0].domainName, relevantDSA[0].subredditName)

  let relevantDSALinkedFroms = await models.DSALinkedFrom.findAll({ where: { DSAId: relevantDSA[0].id }})
  // console.log('relevantDSALinkedFroms.length', relevantDSALinkedFroms.length)

  //delete linkedFroms
  await asyncForEach(relevantDSALinkedFroms, async lf => {
    let lfInUpdatedLinkedFroms = sub.linkedFrom.find(lf2 => lf2 === lf.domainName)
    if (!lfInUpdatedLinkedFroms) {
      // console.log(1)
      // console.log(lf.DSAId, lf.domainName)
      await lf.destroy()
    }
  })
  
  //add linkedFroms
  await asyncForEach(sub.linkedFrom, async lf => {
    let alreadyExistingDSALinkedFrom = relevantDSALinkedFroms.find(item => item.domainName === lf)
    if (!alreadyExistingDSALinkedFrom) {
      // console.log(2)
      await models.DSALinkedFrom.create({ DSAId: relevantDSA[0].id, domainName: lf}).catch(err => handleRequestError(err, res, 'creating DSA'))
    }
  })
  
  // const DSAs = await models.DSA.findAll()

  // let existingDSA = DSAs.find(DSA => DSA.subredditName === subredditName && DSA.domainName === domainName)
  // if (existingDSA) { 
  //   existingDSA.manual = true
  //   await existingDSA.save()
  //   res.status(200).json(`updated ${subredditName} on ${domainName}`)
  //   return }

  // await models.DSA.create(req.body).catch(err => handleRequestError(err, res, 'creating DSA'))
}
