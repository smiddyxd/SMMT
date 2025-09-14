const { models } = require.main.require('./db/setup')
const { handleMissingParams, writeToFile } = require.main.require('./utils')
const { editMetaData } = require('../../app/crawl/data')

exports.setSaveCPsOnly = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'url', ['value'], 'crawl')
  if (parameterMissing) return

  let { value: valueAsString } = req.params
  console.log(valueAsString)
  console.log(typeof valueAsString)
  let value = valueAsString === 'true'
  console.log(value)

  await editMetaData({saveCPsOnly: value})
  res.status(200).end()
}
