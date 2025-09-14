const { models } = require('../../../db/setup')
const { handleMissingParams, handleRequestError, writeToFile } = require('../../../utils')
// const { Worker } = require('worker_threads')
const { fork } = require('child_process')
const { editMetaData } = require('../../../crawler/data')

exports.init = async (req, res) => {
  let parameterMissing = await handleMissingParams(req, res, 'body', ['domain'], 'crawl')
  if (parameterMissing) return

  let { domain } = req.body
  
  let domainInDB = await models.domain.findByPk(domain)
  domainInDB.active = true
  await domainInDB.save()
  
  const crawlerFork = fork('./crawler/fetchAndProcess/index.js')
  console.log('created crawlerFork with id: ', crawlerFork.pid,'...')

  crawlerFork.send({ 
    action: 'initCrawler'
  })
  console.log('sent data to crawlerFork...')
  

  crawlerFork.on('message', async (msg) => {
    if (msg.crawlerStarted) {
      await editMetaData({
        "pid": crawlerFork.pid,
        "status": "active"
      })
      console.log('crawler started!')
      // writeToFile('./app/crawl/data/meta.json', {
      //   ...metaData,
      //   "pid": crawlerFork.pid,
      //   "status": "active"
      // })
      res.status(200).end()
    }
  })
}
