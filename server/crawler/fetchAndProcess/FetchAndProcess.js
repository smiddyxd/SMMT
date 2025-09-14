const { v4: uuid } = require('uuid')
const EventEmitter = require('events');
const { Worker } = require('worker_threads')
const { Op } = require('sequelize')
const { models } = require('../../db/setup')

const { getHotQueries, getTopDayQueries, getMaxQueriesToGenerate, getQSsForRawQueries, getNextRawQueries, getDupQueries, getSubDataRequests } = require('./generateNewRequests')
const fetchRequestsInBatches = require('./fetchRequests/fetchRequestsInBatches')
const getProcessedData = require('./processRequests')
const { editMetaData, setLastSessionRawRequests } = require('../data')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, handleError, getCurrentDate, getAllFilesInDir } = require('../../utils');

class FetchAndProcess extends EventEmitter {
  nrOfWorkers = 51
  workers = {}
  fetchWorkerPath = './crawler/fetchAndProcess/fetchRequests/fetchWorker.js'

  rawRequests = []
  fetchedRequests = []

  constructor(rateLimitResetTimes, lastSessionRawRequests) {
    super();
    this.rateLimitResetTimes = rateLimitResetTimes
    this.rawRequests = lastSessionRawRequests
    this.initWorkers()
  }

  initWorkers() {
    for (let i = 0; i < this.nrOfWorkers; i += 1) {
      const worker = new Worker(this.fetchWorkerPath);
      this.workers[i] = worker
    }
  }

  async init() {
    this.emit('started')
    try {
      let domains = await models.domain.findAll({ where: { active: true } })
      this.domains = [domains[0].name]
      this.currentDomain = this.domains[0]

      await this.generateNewRequests()
      this.initFetching()
      this.initProcessing()
      this.initManaging()
      this.initUpdateData()
    } catch (err) { handleError('crawler.init', err) }
  }

  async generateNewRequests() {
    this.generatingRequests = true
    console.log('rawRequests', this.rawRequests.length)
    console.log('generateRawRequests')
    let subDataRequests = await getSubDataRequests()
    let hotQueries = await getHotQueries()
    let topDayQueries = await getTopDayQueries()
    let unfinishedQueries = await models.processedQuery.findAll({ where: { unfetchedQueries: { [Op.not]: null } } })
    let unfetchedQueries = unfinishedQueries.flatMap(query => { return JSON.parse(query.unfetchedQueries) })
    this.rawRequests = this.rawRequests.map(rq => { if (unfetchedQueries.find(ufq => ufq.subreddit === rq.subreddit && ufq.query === rq.query) !== undefined) return { ...rq, complementary: true }; return rq })
    await new Promise(res => writeToFile(`./logs/crawler/complementary/${getCurrentDate()}_${getCurrentTimeString()}.json`, this.rawRequests.filter(q => q.complementary === true), () => res()))
    
    let DSAsOfCurrentDomain = await models.DSA.findAll({ where: { [Op.and]: [{ domainName: this.currentDomain }, { used: true }] } })
    let maxQueriesToGenerate = getMaxQueriesToGenerate(DSAsOfCurrentDomain, this.rawRequests)
    console.log('maxQueriesToGenerate', maxQueriesToGenerate)
    let nextRawQueries = []
    if (maxQueriesToGenerate !== null) {
      let QSsForRawQueries = await getQSsForRawQueries(this.currentDomain, maxQueriesToGenerate)
      nextRawQueries = await getNextRawQueries(DSAsOfCurrentDomain, QSsForRawQueries, this.currentDomain)

      let dupQueries = await getDupQueries(QSsForRawQueries, DSAsOfCurrentDomain)
      nextRawQueries = nextRawQueries.filter(q => dupQueries.find(dup => dup.subredditName === q.subreddit && dup.queryString === q.query) === undefined)
    }

    this.rawRequests = [
      ...subDataRequests,
      ...this.rawRequests,
      ...hotQueries,
      ...topDayQueries,
      ...nextRawQueries
    ]
    console.log('generatedRawRequests', this.rawRequests.length)
    this.generatingRequests = false
  }


  initFetching() {
    this.fetching = false
    this.generatingRequests = false
    this.checkForRawRequests = setInterval(async () => {
      if (this.domains.length === 0) {
        await setLastSessionRawRequests(this.rawRequests)
        clearInterval(this.checkForRawRequests)
        return
      }
      let availableClientIndex = this.rateLimitResetTimes.findIndex(item => item <= Date.now())
      try {
        if (this.rawRequests.length > 600 && availableClientIndex !== -1 && this.fetching === false && this.generatingRequests === false) await this.fetchRequests(availableClientIndex)
        if (this.rawRequests.length <= 600 && this.generatingRequests === false) await this.generateNewRequests()
      } catch (err) { handleError('crawler.initFetching', err) }
    }, 1000)
  }

  async fetchRequests(availableClientIndex) {
    this.fetching = true
    let { fetchedRequests, rateLimitResetTime } = await fetchRequestsInBatches(this.rawRequests, this.workers, availableClientIndex)
    this.rateLimitResetTimes.splice(availableClientIndex, 1, rateLimitResetTime)
    await editMetaData({ rateLimitResetTimes: this.rateLimitResetTimes })
    this.fetchedRequests = [...this.fetchedRequests, ...fetchedRequests]
    console.log('rateLimitResetTime', rateLimitResetTime)
    console.log('fetchedRequests.length', fetchedRequests.length)
    if (this.domains.length !== 0) {
      this.rawRequests = this.rawRequests.filter(request => {
        if (request.requestType !== undefined) return this.fetchedRequests.find(request2 => request2.subName === request.subName) === undefined
        return this.fetchedRequests.find(request2 => request.subreddit === request2.subreddit && request.query === request2.query && request.sort === request2.sort) === undefined
      })
    }
    this.fetching = false
  }

  initProcessing() {
    this.processing = false
    this.checkForFetchedRequests = setInterval(async () => {
      if (this.domains.length === 0) this.fetchedRequests = []
      try {
        if (this.domains.length === 0 && this.fetchedRequests.length === 0) { clearInterval(this.checkForFetchedRequests); return }
        if (this.fetchedRequests.length !== 0 && this.processing === false) await this.processRequests()
      } catch (err) { handleError('crawler.initProcessing', err) }
    }, 1000)
  }

  async processRequests() {
    this.processing = true
    let fetchedRequestsAtStart = this.fetchedRequests
    let processedData = await getProcessedData(this.fetchedRequests, this.domains[0])

    // directly write data to JSON, name with uuid
    // save in batches of 100
    console.log({
      subs: processedData.subs.length,
      subData: processedData.subData.length,
      QSs: processedData.QSs.length,
      queries: processedData.queries.length,
      cps: processedData.cps.length
    })
    await asyncForEach(Object.keys(processedData), async key => {
      let dataInChunks = splitIntoChunks(processedData[key], 100)
      await asyncForEach(dataInChunks, async chunk => {
        await new Promise(res => writeToFile(`./crawler/data/processedData/${key}/${uuid()}.json`, chunk, () => res(), false))
      })
    })
    // Object.keys(processedData).forEach(key => {
    //   this.processedData[key] = [...this.processedData[key], ...processedData[key]]
    // })

    this.fetchedRequests = this.fetchedRequests.filter(req => fetchedRequestsAtStart.find(req2 =>
      req.subName === req2.subName
      && req.subreddit === req2.subreddit
      && req.query === req2.query
      && req.domain === req2.domain
      && req.requestType === req2.requestType
    ) === undefined)
    this.processing = false
  }

  initManaging() {
    this.checkForCrawlerStatus = setInterval(async () => {
      try {
        let domains = await models.domain.findAll({ where: { active: true } })
        if (domains.length === 0) {
          clearInterval(this.checkForCrawlerStatus)
          this.domains = []
          await editMetaData({ status: "shuttingOff" })
        } else {
          domains = domains.map(domain => domain.dataValues.name)
          domains.forEach(d => { if (!this.domains.includes(d)) this.domains = [...this.domains, d] })
          this.domains = this.domains.filter(d => domains.includes(d))

          let meta = await readJsonFile('./crawler/data/meta.json')
          let domainsChanged = JSON.stringify(domains.sort()) !== JSON.stringify(this.domains.sort())
          let changes = {}
          if (domainsChanged) changes.domains = this.domains
          if (meta.status !== 'active') changes.status = 'active'
          if (domainsChanged || meta.status !== 'active') await editMetaData(changes)
        }
      } catch (err) { handleError('crawler.initManaging', err) }
    }, 3000)
  }

  async initUpdateData() {
    let subsChunks = await getAllFilesInDir('./crawler/data/processedData/subs')
    let subDataChunks = await getAllFilesInDir('./crawler/data/processedData/subData')
    let QSsChunks = await getAllFilesInDir('./crawler/data/processedData/QSs')
    let queriesChunks = await getAllFilesInDir('./crawler/data/processedData/queries')
    let cpsChunks = await getAllFilesInDir('./crawler/data/processedData/cps')
    
    setInterval(() => {
      try {
        writeToFile('./crawler/data/stats.json', {
          rawRequests: this.rawRequests.length,
          fetchedRequests: this.fetchedRequests.length,
          processedDataChunks: {
            subs: subsChunks.length,
            subData: subDataChunks.length,
            QSs: QSsChunks.length,
            queries: queriesChunks.length,
            cps: cpsChunks.length,
          },
          processing: this.processing,
          fetching: this.fetching
        }, () => { }, false)
      } catch (err) { handleError('crawler.initUpdateData', err) }
    }, 1000)
  }

  async finishShutOff() {
    try {
      await editMetaData({ status: "inactive", pid: null })
    } catch (err) { handleError('crawler.finishShutOff', err) }
    console.log('finish shutoff')
    this.emit('finished shutoff')
  }
}

module.exports = FetchAndProcess
