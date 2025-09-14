const { handleMissingParams, asyncForEach } = require.main.require('./utils')
const addLabel = require('./updates/addLabel')
const deleteLabel = require('./updates/deleteLabel')
const changeLabelType = require('./updates/changeLabelType')
const changeLabelName = require('./updates/changeLabelName')

exports.processUpdates = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'body', ['updates'], 'subredditLabelUpdate')
  if (parameterMissing) return

  // console.log('req.body', req.body)

  console.log(0)
  const { updates } = req.body
  await asyncForEach(updates, async update => {
    switch (update.type) {
      case 'addLabel':
        console.log(1)
        await addLabel(update.data, res)
        break
      case 'deleteLabel':
        console.log(2)
        await deleteLabel(update.data, res)
        break
      case 'changeLabelType':
        console.log(3)
        await changeLabelType(update.data, res)
        break
      case 'changeLabelName':
        console.log(4)
        await changeLabelName(update.data, res)
        break
    }
  })

  res.status(200).json('success'/* `${subredditName} added to ${domainName}` */)
}
