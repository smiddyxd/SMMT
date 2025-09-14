// subs
let { Op } = require('sequelize')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../utils')
const { v4: uuid } = require('uuid')
const { models } = require('../../../../db/setup')
// subsData
const getFormattedSubData = require('./subData/getFormattedSubData')
// subs
const getUniqueSubsFromQueries = require('./subs/getUniqueSubsFromQueries')
const getFormattedSubs = require('./subs/getFormattedSubs')
// usedQSsInDB
const getQSsFromQueries = require('./usedQSs/getQSsFromQueries')
const flagUsedQSsAsProcessed = require('./usedQSs/flagUsedQSsAsProcessed')
// queries
const getGroupedQueries = require('./queries/getGroupedQueries')
// cps
const getPostsFromQueries = require('./cps/getPostsFromQueries')
const { getOriginalPosts } = require('./cps/getOriginalPosts')
const getPostsWithEmbeddableMedia = require('./cps/getPostsWithEmbeddableMedia')
const getUniquePosts = require('./cps/getUniquePosts')
const getFormattedCPs = require('./cps/getFormattedCPs')
// QSs
const getIndividualWords = require('./QSs/getIndividualWords')
const getUniqueFormattedQSs = require('./QSs/getUniqueFormattedQSs')

module.exports = async (fetchedRequests, domain) => {
   // subData
  console.log(1)
  let subDataRequests = fetchedRequests.filter(request => request.requestType === 'subData')
  console.log(2)
  // writeToFile('./app/crawl/Crawler/tests/processQueries/queries/subDataRequests.json', subDataRequests)
  
  let subData = getFormattedSubData(subDataRequests)
   // // usedQSsInDB
  let start = Date.now()
  console.log(3)
  let usedQSs = getQSsFromQueries(fetchedRequests)
  console.log('usedQSs', usedQSs)
  // let usedQSs = require('../tests/processQueries/usedQSs/usedQSs_9-43-29.json')
  let usedQSsInDB = await models.queryString.findAll({ where: { [Op.and]: [{ queryString: usedQSs }, { domainName: domain }]} })
  await flagUsedQSsAsProcessed(usedQSsInDB)
  // // queries 
  console.log(4)
  let nonSearchQueries = fetchedRequests
  .filter(query => query.requestType === 'hot' || query.requestType === 'topDay')
  .map(query => {return {...query, subredditName: query.subName, subName: undefined, posts: query.fetchedData, fetchedData: undefined}})
  // add later to queries
  let searchQueries = fetchedRequests.filter(query => query.requestType === undefined)
  // writeToFile(`../tests/processQueries/queries/nonSearchQueries-${getCurrentTimeString()}.json`, nonSearchQueries)
  // writeToFile(`../tests/processQueries/queries/searchQueries.slice(0,2)-${getCurrentTimeString()}.json`, searchQueries.slice(0, 2))
  let groupedQueries = getGroupedQueries(searchQueries, usedQSsInDB) // using uuid
  .map(query => {return {...query, requestType: 'search'}})
  console.log('nonSearchQueries', nonSearchQueries.length)
  console.log('searchQueries', searchQueries.length)
  console.log('groupedQueries', groupedQueries.length)
  console.log('groupedQueries * 3', groupedQueries.length * 3)
  console.log('finished', groupedQueries.filter(q => q.finished === true).length)
  console.log('unfinished', groupedQueries.filter(q => q.finished === false).length)
  console.log('complementary', groupedQueries.filter(q => q.complementary === true).length)
  console.log('withUnfetched', groupedQueries.filter(q => q.unfetchedQueries !== undefined).length)
  
  
  console.log(5)
  let allQueries = [...nonSearchQueries, ...groupedQueries]
  // console.log('allQueries', allQueries.length)
  let queriesWithUUIDs = allQueries.map(q => {return {...q, uuid: uuid()}})
  // console.log('queriesWithUUIDs[0].uuid', queriesWithUUIDs[0].uuid)
  let queries = queriesWithUUIDs.map(query => { return { ...query, posts: JSON.stringify(query.posts.map(p => p.id)) } })
  // console.log('queries[0].posts', queries[0].posts)
  // writeToFile(`./app/crawl/tests/processQueries/queries/groupedQueriesWithUUIDs[0]-${getCurrentTimeString()}.json`, groupedQueriesWithUUIDs[0])
  // let GQsWithPostsBeingNonIterable = groupedQueriesWithUUIDs.filter(GQ => !Array.isArray(GQ.posts))
  // console.log('GQsWithPostsBeingNonIterable', GQsWithPostsBeingNonIterable.length)
  console.log(6)
  // writeToFile(`./app/crawl/tests/processQueries/queries/groupedQueriesWithUUIDs-${getCurrentTimeString()}.json`, groupedQueriesWithUUIDs)
  // let groupedQueriesWithUUIDs = require('../tests/processQueries/queries/groupedQueriesWithUUIDs-11-28-3.json')
  console.log(7)
  console.log(8)
  // // cps
  let rawPosts = getPostsFromQueries(queriesWithUUIDs)
  console.log(9)
  // let rawPosts = require('../tests/processQueries/cps/rawPosts-11-31-35.json')
  // writeToFile(`./app/crawl/tests/processQueries/cps/rawPosts-${getCurrentTimeString()}.json`, rawPosts)
  let originalPosts = getOriginalPosts(rawPosts)
  console.log(10)
  // let originalPosts = require('../tests/processQueries/cps/originalPosts-11-35-44.json')
  let postsWithEmbeddableUrls = await getPostsWithEmbeddableMedia(originalPosts)
  console.log(11)
  let postsWithUnviableOnesRemoved = postsWithEmbeddableUrls.filter(post => post !== null && post !== undefined)
  // writeToFile(`./app/crawl/Crawler/tests/processQueries/cps/postsWithEmbeddableUrls-${getCurrentTimeString()}.json`, postsWithUnviableOnesRemoved.map(post => [post.url, post.iframe_src, post.crossPostTitles]))
  console.log(12)
  // let postsWithUnviableOnesRemoved = require('../tests/processQueries/cps/postsWithUnviableOnesRemoved-12-41-8.json')
  let uniquePosts = getUniquePosts(postsWithUnviableOnesRemoved)
  console.log(13)
  // let uniquePosts = require('../tests/processQueries/cps/uniquePosts-12-48-54.json')

  let cps = getFormattedCPs(uniquePosts)
  console.log(14)
  // writeToFile(`./app/crawl/tests/processQueries/cps/cpsWithSubreddits_${getCurrentTimeString()}.json`, cpsWithSubreddits)
  // let cpsWithSubreddits = require('../tests/processQueries/cps/cpsWithSubreddits_14-30-39.json')
  console.log(15)
  // let cps = require('../tests/processQueries/cps/cps-12-57-14.json')
  // writeToFile(`./app/crawl/tests/processQueries/cps/cps-${getCurrentTimeString()}.json`, cps)
  // subs
  let newSubs = getUniqueSubsFromQueries(cps)
  console.log(16)
  // let newSubs = require('../tests/processQueries/subs/newSubs_13-16-11.json')
  // writeToFile(`./app/crawl/tests/processQueries/subs/newSubs_${getCurrentTimeString()}.json`, newSubs)
  let subs = getFormattedSubs(newSubs)
  console.log(17)
  // writeToFile(`./app/crawl/tests/processQueries/subs/subs_${getCurrentTimeString()}.json`, subs)
  // console.log(1)
  // // QSs

  // if there are queries from more than one domain...
  
  let titles = rawPosts.map(post => post.title).slice(0, 1000)
  console.log(18)
  // let { SCs, words } = getSCsAndWordsSeperated(titles)
  let individualWords = getIndividualWords(titles)
  console.log(19)
  // let words = require('../tests/processQueries/QSs/words-13-36-32.json')
  // let SCs = require('../tests/processQueries/QSs/SCs-13-36-32.json')
  let QSs = getUniqueFormattedQSs(individualWords, domain)
  console.log(20)
  // writeToFile(`./app/crawl/tests/processQueries/QSs/uniqueFormattedSCQSs-${getCurrentTimeString()}.json`, uniqueFormattedSCQSs)
  // writeToFile(`./app/crawl/tests/processQueries/QSs/uniqueFormattedWordQSs-${getCurrentTimeString()}.json`, uniqueFormattedWordQSs)
  console.log(22)

  // // // CPSAs
  // let CPSAs = getFormattedCPSAs(cpsWithSubreddits)
  // console.log(23)
  // // writeToFile(`./app/crawl/tests/processQueries/CPSAs/CPSAs-${getCurrentTimeString()}.json`, CPSAs)
  // // // CPPQAs
  // let CPPQAs = getFormattedCPPQAsFromPosts(cpsWithSubreddits)
  // console.log(24)
  // writeToFile(`./app/crawl/tests/processQueries/CPPQAs/CPPQAs-${getCurrentTimeString()}.json`, CPPQAs)
  // let processedData = { subs, QSs, cps, queries }
  // await asyncForEach(Object.keys(processedData), async key => {
  //   // let dataInChunks = splitIntoChunks(processedData[key], 1000)
  //   writeToFile(`../tests/processQueries/${key}.json`, processedData[key])
  //   // await asyncForEach(dataInChunks, async (chunk, i) => {
  //     // await new Promise(res => {
  //     // })
  //   // })
  // })
  console.log('process took:', Date.now() - start)  /*
  let subs = require('../tests/processQueries/subs.json')
  let QSs = require('../tests/processQueries/QSs.json')
  let cps = require('../tests/processQueries/cps.json')
  let queries = require('../tests/processQueries/queries.json')
  let subData = require('../tests/processQueries/subData.json')*/
  
  return { subs, QSs, cps, queries, subData } /**/
  // await new Promise(res => {})
  // writeToFile(`./app/crawl/tests/processQueries/usedQSs/usedQSs_${getCurrentTimeString()}.json`, usedQSs)
}
