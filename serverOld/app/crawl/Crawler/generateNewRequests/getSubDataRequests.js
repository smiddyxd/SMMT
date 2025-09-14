let { models } = require('../../../../db/setup')
let { asyncForEach, splitBulkCreate, writeToFile, getCurrentTimeString } = require('../../../../utils')

module.exports = async () => {
  let allSubsInDB = await models.subreddit.findAll()
  let subObjsToFetchDataFor = allSubsInDB.filter(subObj => {
    // adapt save to the cahgen with 9000
    // console.log('------------------')
    // console.log('subObj.name', subObj.name)
    // console.log('subObj.dataFetchedAt', subObj.dataFetchedAt)
    // console.log('Date.parse(subObj.dataFetchedAt)', Date.parse(subObj.dataFetchedAt))
    // console.log('subObj.postsPerHour', subObj.postsPerHour)
    // console.log('subObj.dataFetchedAt === null', subObj.dataFetchedAt === null)
    // console.log('postsPerHour > 9000 && dataFetchedAt later than 6 hours ago', subObj.postsPerHour > 9000 && Date.parse(subObj.dataFetchedAt) + 1000 * 60 * 60 * 6 < Date.now())
    // console.log('postsPerHour hasnt been fetched in 1 week', Date.parse(subObj.dataFetchedAt) + 1000 * 60 * 60 * 24 * 7 < Date.now())
    return (
      subObj.dataFetchedAt === null
      // || subObj.postsPerHour > 9000 && Date.parse(subObj.dataFetchedAt) + 1000 * 60 * 60 * 6 < Date.now() // currentlyBeingUpdated ever 6 hours
      || Date.parse(subObj.dataFetchedAt) + 1000 * 60 * 60 * 24 * 7 < Date.now()
    )
  })
  // writeToFile(`./app/crawl/Crawler/generateNewRequests/test/subsToFetchDataFor_${getCurrentTimeString()}.json`, subObjsToFetchDataFor)
  let subStrings = subObjsToFetchDataFor.map(subObj => subObj.name)
  // set dataFetchedAt, so subDataRequest dont get added again if they are currently due for saving
  let subsWithUpdatedDataFetchedAt = subObjsToFetchDataFor
  .map(sub => sub.dataValues)
  .map(sub => { return { ...sub, dataFetchedAt: Date.now() }})
  // writeToFile('./app/crawl/Crawler/tests/generateNewQueries/subsWithUpdatedDataFetchedAt.json', subsWithUpdatedDataFetchedAt)
  if (subsWithUpdatedDataFetchedAt.length !== 0) await splitBulkCreate(models.subreddit, subsWithUpdatedDataFetchedAt, { updateOnDuplicate: ["dataFetchedAt"] }, 100)
  // await new Promise(res => {})
  let dataRequests = subStrings.map(sub => { return { subName: sub, requestType: 'subData' } })
  return dataRequests
}
