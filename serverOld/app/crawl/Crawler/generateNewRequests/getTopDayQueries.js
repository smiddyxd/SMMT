const { asyncForEach } = require('../../../../utils')
const { models } = require('../../../../db/setup')

module.exports = async () => {
  let allSubsInDB = await models.subreddit.findAll()
  let subObjsToFetchTopDayFor = allSubsInDB.filter(subObj => subObj.fetchTopDayInterval !== null &&  subObj.fetchTopDayInterval !== 0 && Date.parse(subObj.topDayLastFetched) + subObj.fetchTopDayInterval < Date.now())
  await asyncForEach(subObjsToFetchTopDayFor, async sub => {
    sub.topDayLastFetched = Date.now()
    await sub.save()
  })
  let subStrings = subObjsToFetchTopDayFor.map(subObj => subObj.name)
  let topDayQueries = subStrings.map(sub => { return { subName: sub, requestType: 'topDay' } })
  return topDayQueries
}
