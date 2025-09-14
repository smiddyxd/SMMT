const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../../utils')
let { models } = require('../../../../../db/setup')
let { Op } = require('sequelize')

let first = false
let self = {
  rawRequests: [
    {
      subreddit: 'aww',
      query: 'service',
    },
    {
      subreddit: 'aww',
      query: 'than',
    },
    {
      subreddit: 'aww',
      query: 'like',
    },
    {
      subreddit: 'aww',
      query: 'aaasda',
    },
    {
      subreddit: 'qweqqweqw',
      query: 'like',
    }
],
  lastSessionRawRequests: [1]
}

const run = async () => {
  let unfinishedQueries = await models.processedQuery.findAll({ where: { unfetchedQueries: { [Op.not]: null } } })
  let unfetchedQueries = unfinishedQueries.flatMap(query => { return JSON.parse(query.unfetchedQueries) }) 
  // writeToFile(`./complementary/unfetchedQueries${getCurrentTimeString()}.json`, unfetchedQueries)
  let rawQueriesToReplace = first ? 'lastSessionRawRequests' : 'rawRequests'
  console.log(rawQueriesToReplace)
  self[rawQueriesToReplace] = self[rawQueriesToReplace].map(rq => { if (unfetchedQueries.find(ufq => ufq.subreddit === rq.subreddit && ufq.query === rq.query) !== undefined) return { ...rq, complementary: true }; return rq })
  writeToFile(`./complementary/complementaryQueries${getCurrentTimeString()}.json`, self[rawQueriesToReplace].filter(q => q.complementary === true))
}
run()
