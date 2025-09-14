const { models } = require.main.require('./db/setup')
const { handleMissingParams, handleRequestError } = require.main.require('./utils')

exports.create = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'body', ['name', 'labels'], 'subreddit')
  if (parameterMissing) return

  console.log(req.body)
  
  // let { name, labels } = req.body

  // if (name) await models.subreddit.create({ name }).catch(err => handleRequestError(err, res, 'creating subreddit'));

  // if (labels && labels.length !== 0) await models.subredditLA.bulkCreate(labels.map(labelName => {
  //   return {
  //     subredditName: name,
  //     subredditLName: labelName
  //   }
  // })).catch(err => handleRequestError(err, res, 'creating subredditLA'))
  // // console.log(req.body)
  // // if (Array.isArray(req.body))
  // res.status(201).end();
}
