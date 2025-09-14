const { models } = require.main.require('./db/setup')
const { asyncForEach, handleRequestError } = require.main.require('./utils')

module.exports = async (data, res) => {
  let sub = data
  await models.subreddit.create({ name: sub.name })
  if (sub.labels.length !== 0) {
    sub.labels.forEach(label => {
      models.subredditLA.create({subredditName: sub.name, subredditLName: label})
    })
  }
}
