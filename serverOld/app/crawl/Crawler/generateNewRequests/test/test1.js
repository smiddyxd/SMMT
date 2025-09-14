let { models } = require('../../../../../db/setup')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../../utils')

let { getQSsForRawQueries, getMaxQueriesToGenerate, getDupQueries, getNextRawQueries } = require('../index')

let lastSessionRawQueries = []
let currentDomain = 'all'

const run1 = async () => {
  let DSAsOfCurrentDomain = await models.DSA.findAll({ where: { domainName: currentDomain } })
  console.log('DSAsOfCurrentDomain.length', DSAsOfCurrentDomain.length)
  let maxQueriesToGenerate = getMaxQueriesToGenerate([], DSAsOfCurrentDomain, [], true)
  let QSsForRawQueries = await getQSsForRawQueries(currentDomain, maxQueriesToGenerate)
  console.log('QSsForRawQueries.length', QSsForRawQueries.length)

  let nextRawQueries = await getNextRawQueries(DSAsOfCurrentDomain, QSsForRawQueries, this.currentDomain)
  writeToFile(`./results/nextRawQueries${getCurrentTimeString()}.json`, nextRawQueries)
  let usedSubs = nextRawQueries.reduce((subs, query) => { if (!subs.includes(query.subreddit)) return [...subs, query.subreddit]; return subs }, [])
  console.log('usedSubs', usedSubs)
  /* let dupQueries = await getDupQueries(QSsForRawQueries, DSAsOfCurrentDomain)
  // console.log('QSsForRawQueries', QSsForRawQueries.map(qs => { return { qs: qs.queryString, count: qs.count } }))
  // console.log('dupQueries', dupQueries[0])
  console.log(5)
  // filter out dups from nextNawQueries 
  // console.log('nextRawQueries', nextRawQueries.length)
  let filteredNextRawQueries = nextRawQueries.filter(q => dupQueries.find(dup => dup.subredditName === q.subreddit && dup.queryString === q.query) === undefined) */
}

run()


/* 
let generateNewQueries = async(first) => {
  // check for new intervallic hot and topday queries
  console.log(1)
  let hotQueries = await getHotQueries()
  let topDayQueries = await getTopDayQueries()
  // console.log('this.currentDomain', this.currentDomain)
  // get unfetched queries
  console.log(2)
  let unfinishedQueries = await models.processedQuery.findAll({ where: { unfetchedQueries: { [Op.not]: null } } })
  let unfetchedQueries = unfinishedQueries.flatMap(query => { return JSON.parse(query.unfetchedQueries) })
  let unfetchedQueriesWithComplementary = unfetchedQueries.map(q => { return { ...q, complementary: true } })
  let filteredUnfetchedQueries = unfetchedQueriesWithComplementary.filter(q => lastSessionRawQueries.find(rq => rq.subreddit === q.subreddit && rq.query === q.query) === undefined)
  // fill raw queries
  console.log(3)
  let DSAsOfCurrentDomain = await models.DSA.findAll({ where: { domainName: currentDomain } })
  let maxQueriesToGenerate = getMaxQueriesToGenerate(lastSessionRawQueries, DSAsOfCurrentDomain, rawQueries, first)
  // console.log('DSAsOfCurrentDomain.length', DSAsOfCurrentDomain.length)
  // console.log('maxQueriesToGenerate', maxQueriesToGenerate)
  console.log(4)

  let QSsForRawQueries = await getQSsForRawQueries(this.currentDomain, maxQueriesToGenerate)
  let dupQueries = await getDupQueries(QSsForRawQueries, DSAsOfCurrentDomain)
  // console.log('QSsForRawQueries', QSsForRawQueries.map(qs => { return { qs: qs.queryString, count: qs.count } }))
  // console.log('dupQueries', dupQueries[0])
  console.log(5)
  // filter out dups from nextNawQueries 
  let nextRawQueries = await getNextRawQueries(DSAsOfCurrentDomain, QSsForRawQueries, this.currentDomain)
  // console.log('nextRawQueries', nextRawQueries.length)
  let filteredNextRawQueries = nextRawQueries.filter(q => dupQueries.find(dup => dup.subredditName === q.subreddit && dup.queryString === q.query) === undefined)
  // console.log(6)
  // console.log('filteredNextRawQueries', filteredNextRawQueries[0])
  // console.log('this.lastSessionRawQueries', this.lastSessionRawQueries[0])
  // console.log('hotQueries', hotQueries[0])
  // console.log('topDayQueries', topDayQueries[0])
  // console.log('filteredNextRawQueries', filteredNextRawQueries[0])
  // writeToFile(`./app/crawl/Crawler/tests/generateNewQueries/this.rawQueries${getCurrentTimeString()}.json`, {
  //   filteredUnfetchedQueries: filteredUnfetchedQueries[0],
  //   lastSessionRawQueries: this.lastSessionRawQueries[0],
  //   hotQueries: hotQueries[0],
  //   topDayQueries: topDayQueries[0],
  //   filteredNextRawQueries: filteredNextRawQueries[0],
  // })
  let rawQueries = [
    ...filteredUnfetchedQueries,
    ...(first ? this.lastSessionRawQueries : []),
    ...hotQueries,
    ...topDayQueries,
    ...filteredNextRawQueries
  ]
  writeToFile(`./app/crawl/Crawler/tests/generateNewQueries/this.rawQueries${getCurrentTimeString()}.json`, {

} */
























// const getSubsToFetchTopDayFor_test = async () => {
//   let subsToFetchTopDayFor = await getSubsToFetchTopDayFor()
//   writeToFile(`./results/getSubsToFetchTopDayFor${getCurrentTimeString()}.json`, subsToFetchTopDayFor)
// }
// const getSubsToFetchHotFor_test = async () => {
//   let subsToFetchHotFor = await getSubsToFetchHotFor()
//   writeToFile(`./results/getSubsToFetchHotFor${getCurrentTimeString()}.json`, subsToFetchHotFor)
// }

// getSubsToFetchHotFor_test()
// getSubsToFetchTopDayFor_test()
