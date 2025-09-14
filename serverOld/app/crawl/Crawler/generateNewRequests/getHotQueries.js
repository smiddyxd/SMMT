const { asyncForEach } = require('../../../../utils')
const { models } = require('../../../../db/setup')

module.exports = async () => {
  let allSubsInDB = await models.subreddit.findAll()
  let subObjsToFetchHotFor = allSubsInDB.filter(subObj => subObj.fetchHotInterval !== null && subObj.fetchHotInterval !== 0 && Date.parse(subObj.hotLastFetched) + subObj.fetchHotInterval < Date.now())
  console.log(subObjsToFetchHotFor.length)
  await asyncForEach(subObjsToFetchHotFor, async sub => {
    sub.hotLastFetched = Date.now()
    await sub.save()
  })
  let subStrings = subObjsToFetchHotFor.map(subObj => subObj.name)
  let hotQueries = subStrings.map(sub => { return { subName: sub, requestType: 'hot' } })
  return hotQueries
}
