const { handleMissingParams, asyncForEach } = require.main.require('./utils')
const addSubToDomain = require('./updates/addSubToDomain')
const changeSubLinkedFrom = require('./updates/changeSubLinkedFrom') 
const deleteDomain = require('./updates/deleteDomain')
const deleteSubredditFromDomain = require('./updates/deleteSubredditFromDomain')
const changeDomainLinkedTo = require('./updates/changeDomainLinkedTo')
const changeDomainDescription = require('./updates/changeDomainDescription')
const changeSubUsed = require('./updates/changeSubUsed')
const changeSubManual = require('./updates/changeSubManual')
const addDomain = require('./updates/addDomain') 


exports.processUpdates = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'body', ['updates'], 'domainUpdate')
  if (parameterMissing) return
  
  // console.log('req.body', req.body)
  
  const { updates } = req.body
  await asyncForEach(updates, async update => {
    switch (update.type) {
      case 'addSubToDomain':
        await addSubToDomain(update.data, res)
        break
      case 'changeSubLinkedFrom':
        await changeSubLinkedFrom(update.data, res)
        break
      case 'deleteDomain':
        await deleteDomain(update.data, res)
        break
      case 'deleteSubredditFromDomain':
        await deleteSubredditFromDomain(update.data, res)
        break
      case 'changeDomainLinkedTo':
        await changeDomainLinkedTo(update.data, res)
        break
      case 'changeDomainDescription':
        await changeDomainDescription(update.data, res)
        break
      case 'changeSubUsed':
        await changeSubUsed(update.data, res)
        break
      case 'changeSubManual':
        await changeSubManual(update.data, res)
        break
      case 'addDomain':
        await addDomain(update.data, res)
        break
    }
  })

  res.status(200).json('success'/* `${subredditName} added to ${domainName}` */)
}

// changeDomainLinkedTo
