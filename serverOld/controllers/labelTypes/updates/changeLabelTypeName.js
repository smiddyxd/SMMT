const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let {prevName, updatedLabelType} = data

  let labelTypeInDB = await models.subredditLT.findByPk(prevName)
  let relevantLTAs = await models.subredditLTA.findAll({where: {subredditLTName: prevName}})

  LTALabels = relevantLTAs.map(lta => lta.subredditLName)
  
  await asyncForEach(relevantLTAs, async lta => {
    await lta.destroy()
  })
  await labelTypeInDB.destroy()
  
  await models.subredditLT.create(updatedLabelType)
  await asyncForEach(LTALabels, async label => {
    await models.subredditLTA.create({ subredditLName: label, subredditLTName: updatedLabelType.name })
  })
  // console.log('data', data)
  // let labelInDB = await models.subredditL.findByPk(prevName)
  // // get LTA to recreate later
  // let LTAInDB = await models.subredditLTA.findAll({ where: { subredditLName: prevName } })
  // LTAInDB = LTAInDB[0]
  // let relevantLAs = await models.subredditLA.findAll({ where: { subredditLName: prevName } })
  // let LAsSubs = relevantLAs.map(la => la.subredditName)
  // // delete old label and its type assignment
  // await LTAInDB.destroy()
  // await labelInDB.destroy()
  // await asyncForEach(relevantLAs, async la => {
  //   await la.destroy()
  // })

  // // recreate label and type assignment
  // await models.subredditL.create({ name: name })
  // await models.subredditLTA.create({ subredditLName: name, subredditLTName: type })
  // asyncForEach(LAsSubs, async sub => {
  //   await models.subredditLA.create({ subredditName: sub, subredditLName: name })
  // })
}
