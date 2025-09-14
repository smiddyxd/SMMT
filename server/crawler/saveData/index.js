const { getAllFilesInDir, readJsonFile, asyncForEach, splitBulkCreate } = require('../../utils')
const { editMetaData } = require('../data')
const saveQSs = require('./saveQSs')
const saveCPs = require('./saveCPs')
const saveQueries = require('./saveQueries')
const saveSubData = require('./saveSubData')
const { models } = require('../../db/setup')

let processedData
let batchSize = 10

const run = () => {
  await editMetaData({ saveData: true })
  let subsChunks = await getProcessedData('subs')
  let subDataChunks = await getProcessedData('subData')
  let QSsChunks = await getProcessedData('QSs')
  let queriesChunks = await getProcessedData('queries')
  let cpsChunks = await getProcessedData('cps')
  processedData = { subs: subsChunks, subData: subDataChunks, QSs: QSsChunks, queries: queriesChunks, cps: cpsChunks }

  let saveDataCounter = 0
  
  let shuttingOff = false
  let checkMetaData = setInterval(async () => {
    let { saveData } = await readJsonFile('./crawler/data/meta.json')
    console.log('shutting off...')
    if (saveData === false) shuttingOff = true
    clearInterval(checkMetaData)
  })

  let saveData = setInterval(async () => {
    if (shuttingOff === true) {
      console.log('finished shutting off')
      clearInterval(saveData)
    } else {
      let { subs, subData, QSs, queries, cps } = processedData
      let key

      if (saveDataCounter % 8 < 4) {
        if (subs.length !== 0) { 
          console.log('subs', saveDataCounter) 
          key = 'subs' 
          await splitBulkCreate(models.subreddit, getCombinedData(processedData.subs, batchSize), { updateOnDuplicate: ["updatedAt"] }, 100) 
        }
        else if (subData.length !== 0) {
          console.log('subData', saveDataCounter) 
          key = 'subData' 
          await saveSubData(getCombinedData(processedData.subData, batchSize)) 
        }
        else if (QSs.length !== 0) { 
          console.log('QSs', saveDataCounter) 
          key = 'QSs' 
          await saveQSs(getCombinedData(processedData.QSs, batchSize)) 
        }
        else if (queries.length !== 0) { 
          console.log('queries', saveDataCounter) 
          key = 'queries' 
          await saveQueries(getCombinedData(processedData.queries, batchSize)) 
        }
      } else if (cps.length !== 0) { 
        console.log('cps', saveDataCounter) 
        key = 'cps' 
        await saveCPs(getCombinedData(processedData.cps, batchSize)) 
      }
      
      let filesToDelete = Object.keys(processedData[key]).slice(0, 10)
      await deleteFiles(path, filesToDelete)
      // save data
      // delete respective files
    }
  })

  let checkForNewProcessedData = setInterval(async () => {
    if (shuttingOff === true) {
      console.log('')
      clearInterval(checkForNewProcessedData)
    } else {

    }
  })
  // check metaData for whether saveData should stop
  // check processedData folder for new data to save
  
  // code
}

run()

const getProcessedData = (key) => {
  let fileNames = await getAllFilesInDir(`../data/processedData/${key}.json`)
  let data = {}

  await asyncForEach(fileNames, async fileName => {
    let chunk = await readJsonFile(`../data/processedData/${key}/${fileName}`)
    data = { ...data, [fileName.replace('.json', '')]: chunk }
  })
  
  return data
}

const getCombinedData = (data, batchSize) => {
  return Object.keys(data).slice(0, batchSize).reduce((combinedData, item) => {
    return [...combinedData, ...item]
  }, [])
}


// { subs, QSs, cps, queries, CPSAs, CPPQAs }
// const { v4: uuid } = require('uuid')
// const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, splitBulkCreate } = require('../../../../utils')
// const { models } = require('../../../../db/setup')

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
