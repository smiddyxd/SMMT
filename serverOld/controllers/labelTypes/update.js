const { handleMissingParams, asyncForEach } = require.main.require('./utils')
const addLabelType = require('./updates/addLabelType')
const deleteLabelType = require('./updates/deleteLabelType')
const changeLabelTypeColor = require('./updates/changeLabelTypeColor')
const changeLabelTypeName = require('./updates/changeLabelTypeName')

exports.processUpdates = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'body', ['updates'], 'subredditLabelUpdate')
  if (parameterMissing) return

  // console.log('req.body', req.body)

  console.log(0)
  const { updates } = req.body
  await asyncForEach(updates, async update => {
    switch (update.type) {
      case 'addLabelType':
        console.log(1)
        await addLabelType(update.data, res)
        break
      case 'deleteLabelType':
        console.log(2)
        await deleteLabelType(update.data, res)
        break
      case 'changeLabelTypeColor':
        console.log(3)
        await changeLabelTypeColor(update.data, res)
        break
      case 'changeLabelTypeName':
        console.log(3)
        await changeLabelTypeName(update.data, res)
        break
    }
  })

  res.status(200).json('success'/* `${subredditName} added to ${domainName}` */)
}
