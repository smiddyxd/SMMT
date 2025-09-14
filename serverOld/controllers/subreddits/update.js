const { handleMissingParams, asyncForEach } = require.main.require('./utils')
const addSub = require('./updates/addSub')
const changeSubLabels = require('./updates/changeSubLabels')
const changeSubHotInterval = require('./updates/changeSubHotInterval')
const changeSubTopDayInterval = require('./updates/changeSubTopDayInterval')
const changeSubSelfInserted = require('./updates/changeSubSelfInserted')



exports.processUpdates = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'body', ['updates'], 'subredditUpdate')
  if (parameterMissing) return

  // console.log('req.body', req.body)

  const { updates } = req.body
  await asyncForEach(updates, async update => {
    switch (update.type) {
      case 'addSub':
        await addSub(update.data, res)
        break
      case 'changeSubLabels':
        await changeSubLabels(update.data, res)
        break
      case 'changeSubHotInterval':
        console.log(1)
        await changeSubHotInterval(update.data, res)
        break
      case 'changeSubTopDayInterval':
        console.log(2)
        await changeSubTopDayInterval(update.data, res)
        break
      case 'changeSubSelfInserted':
        console.log(2)
        await changeSubSelfInserted(update.data, res)
        break
    }
  })

  res.status(200).json('success'/* `${subredditName} added to ${domainName}` */)
}

// changeDomainLinkedTo
// changeSubHotInterval
// changeSubTopDayInterval
// changeSubSelfInserted
