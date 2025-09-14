const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let sub = data
  
  let labelsInDB = await models.subredditLA.findAll({where: {subredditName: sub.name}})
  await asyncForEach(labelsInDB, async label => {
    if (!sub.labels.includes(label.subredditLName)) {
      await label.destroy()
    }
  })

  await asyncForEach(sub.labels, async label => {
    let LAInDB = labelsInDB.find(label2 => label2.subredditLName === label)
    if (!LAInDB) {
      await models.subredditLA.create({ subredditName: sub.name, subredditLName: label })
    }
  })
}
