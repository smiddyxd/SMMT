const fs = require('fs');
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, parseErr, getAllFilesInDir, handleError } = require('../../utils')
var process = require('process')
let FetchAndProcess = require('./FetchAndProcess')

process.on('message', async (msg) => {
  switch (msg.action) {
    case 'initCrawler':
      try {
        let { rateLimitResetTimes } = await readJsonFile('./crawler/data/meta.json')
        let lastSessionRawRequests = await readJsonFile('./crawler/data/lastSessionRawRequests.json')
        crawler = new FetchAndProcess(rateLimitResetTimes, lastSessionRawRequests)
        crawler.on('started', async () => process.send({ crawlerStarted: true }))
        crawler.on('finished shutoff', async () => { console.log('process.exit(0)'); process.exit(0) })
        crawler.init()
      } catch (err) { handleError('crawler.index', err) }
  }
})
