let { Op } = require('sequelize')
// let { v4: uuid } = require('uuid')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, splitBulkCreate } = require('../../../../utils')
const { models } = require('../../../../db/setup')
module.exports = async (queries) => {
  // handle searchQueries
  let usedSubs = queries.reduce((subs, query) => { if (query.requestType === 'search' && !subs.includes(query.subredditName)) return [...subs, query.subredditName]; return subs}, [])
  let usedQSs = queries.reduce((QSs, query) => { if (query.requestType === 'search' && !QSs.includes(query.queryString)) return [...QSs, query.queryString]; return QSs}, [])
  // find equivalents in DB
  let relevantQueriesInDB = await models.processedQuery.findAll({where: {[Op.and]: [{subredditName: usedSubs}, {queryString: usedQSs}] }})
  let equivalentsInDB = relevantQueriesInDB.filter(q1 => queries.find(q2 => q1.subredditName === q2.subredditName && q1.queryString === q2.queryString))

  // what to do with equivalents?
  // tried queries that have equivlanets dffrent than those without equivlanets
  let finalQueries = []
  queries.forEach(query => {
    let equivalent = equivalentsInDB.find(q2 => query.subredditName === q2.subredditName && query.queryString === q2.queryString)
    if (query.requestType === 'search' && equivalent !== undefined) {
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
  // console.log('finalQueries', finalQueries)
  // writeToFile(`../tests/saveData/queries_${getCurrentTimeString()}.json`, finalQueries)
  await splitBulkCreate(models.processedQuery, finalQueries, { updateOnDuplicate: ["fetchedAt", "updatedAt", "posts", "unfetchedQueries"] }, 50)

  // await models.processedQuery.bulkCreate(finalQueries, { updateOnDuplicate: ["fetchedAt", "updatedAt", "posts", "unfetchedQueries"] })
    // .catch(err => writeToFile(`./app/crawl/Crawler/tests/saveData/create-err_${getCurrentTimeString()}.json`, err))
}


// let existingQSs = await models.queryString.findAll({ where: { domainName: domain } })
// let updatedQSs = []

// uniqueFormattedQSs.forEach(qs => {
//   let dupInDB = existingQSs.find(item => item.queryString === qs.queryString)
//   if (dupInDB) { updatedQSs.push({ ...dupInDB.dataValues, count: dupInDB.dataValues.count + qs.count }) }
//   else { updatedQSs.push(qs) }
// })

// // let updatedQSs = require('../tests/saveData/saveQSs/updatedQSs_19-12-45.json').map(qs => {
// //   if (qs.uuid === undefined) return {...qs, uuid: uuid()}
// //   return qs
// // })
// // writeToFile(`./app/crawl/tests/saveData/saveQSs/updatedQSs_${getCurrentTimeString()}.json`, updatedQSs)

// await models.queryString.bulkCreate(updatedQSs, { updateOnDuplicate: ["count"] })
// await deleteNullQSs()
// }

// const deleteNullQSs = async () => {
//   let nullQSs = await models.queryString.findAll({ where: { queryString: { [Op.is]: null } } })
//   await asyncForEach(nullQSs, async qs => {
//     await qs.destroy()
//   })
