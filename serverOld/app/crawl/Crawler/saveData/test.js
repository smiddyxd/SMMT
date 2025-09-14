let { Op } = require('sequelize')
let { writeToFile, getCurrentTimeString } = require('../../../../utils')
let { models } = require('../../../../db/setup')

let saveQueries = async (queries) => {
  // handle searchQueries
  let usedSubs = queries.reduce((subs, query) => { if (query.queryType === 'search' && !subs.includes(query.subredditName)) return [...subs, query.subredditName]; return subs }, [])
  let usedQSs = queries.reduce((QSs, query) => { if (query.queryType === 'search' && !QSs.includes(query.queryString)) return [...QSs, query.queryString]; return QSs }, [])

  // find equivalents in DB
  let relevantQueriesInDB = await models.processedQuery.findAll({ where: { [Op.and]: [{ subredditName: usedSubs }, { queryString: usedQSs }] } })
  let equivalentsInDB = relevantQueriesInDB.filter(q1 => queries.find(q2 => q1.subredditName === q2.subredditName && q1.queryString === q2.queryString))
  
    // what to do with equivalents?
    // tried queries that have equivlanets dffrent than those without equivlanets
    let finalQueries = []
    queries.forEach(query => {
      let equivalent = equivalentsInDB.find(q2 => query.subredditName === q2.subredditName && query.queryString === q2.queryString)
      if (query.queryType === 'search' && equivalent !== undefined) {
        let mergedPosts = JSON.parse(query.posts).concat(JSON.parse(equivalent.posts))
          .reduce((uniquePosts, postId) => { if (!uniquePosts.includes(postId)) return [...uniquePosts, postId]; return uniquePosts }, [])
        finalQueries.push({
          ...equivalent.dataValues,
          posts: JSON.stringify(mergedPosts),
          fetchedAt: Date.now(),
          updatedAt: Date.now(),
          unfetchedQueries: query.complementary === true ? null : equivalent.unfetchedQueries
        })
      } else {
        finalQueries.push(query)
      }
    })
  // writeToFile(`../tests/saveData/finalQueries_${getCurrentTimeString()}.json`, finalQueries)
    // console.log('finalQueries', finalQueries)
    // writeToFile(`../tests/saveData/queries_${getCurrentTimeString()}.json`, finalQueries)
    await models.processedQuery.bulkCreate(finalQueries, { updateOnDuplicate: ["fetchedAt", "updatedAt", "posts", "unfetchedQueries"] })
    .catch(err => writeToFile(`./app/crawl/Crawler/tests/saveData/create-err_${getCurrentTimeString()}.json`, err)) /**/
}

const run = async () => {
  let queries = require('../tests/saveData/sampleData-unfetchedQueries.json')
  await saveQueries(queries)
}

run()
