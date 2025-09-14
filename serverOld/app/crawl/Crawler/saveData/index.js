// { subs, QSs, cps, queries, CPSAs, CPPQAs }
// const { v4: uuid } = require('uuid')
// const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, splitBulkCreate } = require('../../../../utils')
// const { models } = require('../../../../db/setup')
exports.saveQSs = require('./saveQSs')
exports.saveCPs = require('./saveCPs')
exports.saveQueries = require('./saveQueries')
exports.saveSubData = require('./saveSubData')

// module.exports = async (data, domain) => {
//   let {QSs, subs, cps, queries, subData} = data
//   // await saveQueries(queries)

//   // await new Promise(res => writeToFile(`./app/crawl/Crawler/tests/saveData/sampleData_${getCurrentTimeString()}.json`, data, () => res()))

  
//   await Promise.all(Object.keys(data).map(async key => {
//     if (key === 'QSs') await saveQSs(QSs, domain)
//     if (key === 'subs') await splitBulkCreate(models.subreddit, subs, defaultOptions, 100)
//     if (key === 'subData') await saveSubData(subData)
//     if (key === 'cps') await saveCPs(cps)
//     if (key === 'queries') await saveQueries(queries)
//   }))

//   /* await Promise.all(Object.keys(data).map(key => {
//     return new Promise(async res => {
//       switch (key) {
//         case 'subs':
//           await models.subreddit.bulkCreate(data.subs, defaultOptions)
//           res()
//           break
//          case 'QSs':
//           await saveQSs(data.QSs, domain)
//           res()
//           break
//         case 'cps':
//           await saveCPs(data.cps)
//           res()
//           break 
//         case 'queries':
//           await models.processedQuery.bulkCreate(data.queries, defaultOptions)
//           // writeToFile(`./app/crawl/tests/saveData/saveQueries/data.queries_${getCurrentTimeString()}.json`, data.queries)
//           res()
//           break/*
//         case 'CPSAs':
//           await models.CPSA.bulkCreate(data.CPSAs, defaultOptions)
//           res()
//           break
//         case 'CPPQAs':
//           await models.CPPQA.bulkCreate(data.CPPQAs, defaultOptions)
//           res()
//           break
//         }
//       })
//   })) */
// }
