const fs = require('fs');
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, parseErr, getAllFilesInDir, handleError } = require('../../utils')
var process = require('process')
let Crawler = require('./Crawler')

process.on('message', async (msg) => {
  switch (msg.action) {
    case 'initCrawler':
    try {
      let { rateLimitResetTimes } = await readJsonFile('./app/crawl/data/meta.json')
      let lastSessionRawRequests = await readJsonFile('./app/crawl/data/lastSessionRawRequests.json')
      let lastSessionProcessedDataFiles = await getAllFilesInDir('./app/crawl/data/lastSessionProcessedData')
      let subs = lastSessionProcessedDataFiles.includes('subs.json') ? await readJsonFile('./app/crawl/data/lastSessionProcessedData/subs.json') : []
      let subData = lastSessionProcessedDataFiles.includes('subData.json') ? await readJsonFile('./app/crawl/data/lastSessionProcessedData/subData.json') : []
      let cps = await getCombinedArr('cps')
      let queries = await getCombinedArr('queries')
      let QSs = await getCombinedArr('QSs')
      let lastSessionProcessedData = { subs, subData, cps, queries, QSs }
      await resetLastSessionProcessedData(lastSessionProcessedDataFiles)
      crawler = new Crawler(rateLimitResetTimes, lastSessionRawRequests, lastSessionProcessedData)
      crawler.on('started', async () => process.send({ crawlerStarted: true }))
      crawler.on('finished shutoff', async () => { console.log('process.exit(0)'); process.exit(0) })
      crawler.init()
    } catch (err) { handleError('crawler.index', err) }
  }
})

const getCombinedArr = async (folder) => {
  let files = await getAllFilesInDir(`./app/crawl/data/lastSessionProcessedData/${folder}`)
  let combinedArr = []
  await asyncForEach(files, async file => {
    let chunk = await readJsonFile(`./app/crawl/data/lastSessionProcessedData/${folder}/${file}`)
    combinedArr = [...combinedArr, ...chunk]
  })
  return combinedArr
}

const resetLastSessionProcessedData = async (lastSessionProcessedDataFiles) => {
  if (lastSessionProcessedDataFiles.includes('subs.json')) await new Promise(res => fs.unlink(`./app/crawl/data/lastSessionProcessedData/subs.json`, (err) => { if (err) { console.error(err) } res() }))
  if (lastSessionProcessedDataFiles.includes('subData.json')) await new Promise(res => fs.unlink(`./app/crawl/data/lastSessionProcessedData/subData.json`, (err) => { if (err) { console.error(err) } res() }))
  await emptyFolder('queries')
  await emptyFolder('QSs')
  await emptyFolder('cps')
}

const emptyFolder = async (folder) => {
  let files = await getAllFilesInDir(`./app/crawl/data/lastSessionProcessedData/${folder}`)
  await asyncForEach(files, async file => {
    await new Promise(res => fs.unlink(`./app/crawl/data/lastSessionProcessedData/${folder}/${file}`, (err) => { if (err) { console.error(err) } res() }))
  })
}
