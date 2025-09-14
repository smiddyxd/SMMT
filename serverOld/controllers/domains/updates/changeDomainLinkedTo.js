const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {

  let { name, linkedTo } = data

  // console.log('changeSubLinkedFrom')
  // console.log(name, sub.name, sub.linkedFrom)
  // console.log({ subredditName: sub.name, domainName: name })
  console.log('name', name)

  let relevantDomainLinkedTos = await models.domainLinkedTo.findAll({ where: { domainName: name } })
  // console.log('relevantDSA', relevantDSA[0].id, relevantDSA[0].domainName, relevantDSA[0].subredditName)

  // let relevantDSALinkedFroms = await models.DSALinkedFrom.findAll({ where: { DSAId: relevantDSA[0].id } })
  console.log('relevantDomainLinkedTos.length', relevantDomainLinkedTos.length)
  relevantDomainLinkedTos.forEach((a, i) => {
    console.log(i, a.domainName, a.linkedToDomainName)
  })

  //delete linkedFroms
  await asyncForEach(relevantDomainLinkedTos, async lt => {
    let ltInUpdatedLinkedTos = linkedTo.find(lt2 => lt2 === lt.linkedToDomainName)
    if (!ltInUpdatedLinkedTos) {
      console.log(1)
      console.log(lt.domainName, lt.linkedToDomainName)
      await lt.destroy()
    }
  })

  //add linkedFroms
  await asyncForEach(linkedTo, async lt => {
    let alreadyExistingDomainLinkedTo = relevantDomainLinkedTos.find(item => item.linkedToDomainName === lt)
    if (!alreadyExistingDomainLinkedTo) {
      console.log(2)
      await models.domainLinkedTo.create({ domainName: name, linkedToDomainName: lt }).catch(err => handleRequestError(err, res, 'creating DSA'))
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
