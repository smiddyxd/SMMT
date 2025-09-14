const EventEmitter = require('events');
const { Worker } = require('worker_threads')
const { Op } = require('sequelize')
const { models } = require('../../../db/setup')


const { getHotQueries, getTopDayQueries, getMaxQueriesToGenerate, getQSsForRawQueries, getNextRawQueries, getDupQueries, getSubDataRequests } = require('./generateNewRequests')
const fetchRequestsInBatches = require('./fetchRequests/fetchRequestsInBatches')
const getProcessedData = require('./processRequests')
const { saveSubData, saveQSs, saveQueries, saveCPs } = require('./saveData')
const { editMetaData, setLastSessionRawRequests } = require('../data')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, splitBulkCreate, handleError } = require('../../../utils');

class Crawler extends EventEmitter {

  nrOfWorkers = 51
  workers = {}
  fetchWorkerPath = './app/crawl/Crawler/fetchRequests/fetchWorker.js'

  hotQueries = []
  topDayQueries = []

  rawRequests = []
  fetchedRequests = []
  processedData = {
    subs: [],
    subData: [],
    QSs: [],
    cps: [],
    queries: [],
  }

  saveDataCounter = 0
  
  constructor(rateLimitResetTimes, lastSessionRawRequests, lastSessionProcessedData) {
    super();
    this.rateLimitResetTimes = rateLimitResetTimes
    this.rawRequests = lastSessionRawRequests
    this.processedData = lastSessionProcessedData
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

    // set subDataRequestsToResolve from file
    // this.subDataRequestsToResolve = await readJsonFile('./app/crawl/data/subDataRequestsToResolve.json')
    
    await this.generateNewRequests()
    // writeToFile(`./app/crawl/Crawler/tests/generateNewQueries/this.rawRequests${getCurrentTimeString()}.json`, this.rawRequests)
    // let f1 = require('./tests/fetchQueries/fetchedRequests0.json')
    // let f2 = require('./tests/fetchQueries/fetchedRequests1.json')
    // let f3 = require('./tests/fetchQueries/fetchedRequests2.json')
    // let f4 = require('./tests/fetchQueries/fetchedRequests3.json')
    // this.fetchedRequests = [...f1, ...f2, ...f3, ...f4]
    // this.rawRequests = require('./tests/generateNewQueries/this.rawRequests16-22-23.json')
    // this.initFetching()
    // this.initProcessing()
    this.initSavingData()
    this.initManaging()
    this.initUpdateData()
    } catch(err) { handleError('crawler.init', err) }
  }
    // writeToFile(`./tests/crawler/generateNewQueries/${getCurrentTimeString()}.json`, this.rawQueries)
    // console.log('this.currentDomain', this.currentDomain)
  async generateNewRequests() {
    this.generatingRequests = true
    // check for new intervallic hot and topday queries
    let subDataRequests = await getSubDataRequests()
    console.log('////////////////////////////////////')
    console.log('////////////////////////////////////')
    console.log('////////////////////////////////////')
    console.log('////////////////////////////////////')
    console.log('////////////////////////////////////')
    console.log('////////////////////////////////////')
    console.log('////////////////////////////////////')
    // this.updateSubDataRequests(subDataRequests)
    
    console.log(1)
    let hotQueries = await getHotQueries()
    let topDayQueries = await getTopDayQueries()
    // console.log('this.currentDomain', this.currentDomain)
    // get unfetched queries
    console.log(2)
    let unfinishedQueries = await models.processedQuery.findAll({ where: {unfetchedQueries: {[Op.not]: null}}})
    let unfetchedQueries = unfinishedQueries.flatMap(query => { return JSON.parse(query.unfetchedQueries) }) 
    // replce all queries in rawQueries / lastSesseionrawRequests that are equivalent
    this.rawRequests = this.rawRequests.map(rq => {if(unfetchedQueries.find(ufq => ufq.subreddit === rq.subreddit && ufq.query === rq.query) !== undefined) return {...rq, complementary: true}; return rq})
    await new Promise(res => writeToFile(`./app/crawl/Crawler/tests/generateNewQueries/complementary/${getCurrentTimeString()}.json`, this.rawRequests.filter(q => q.complementary === true), () => res()))

    // let filteredUnfetchedQueries = unfetchedQueriesWithComplementary.filter(q => {
    //   if (first) return this.lastSessionRawQueries.find(rq => rq.subreddit === q.subreddit && rq.query === q.query) === undefined
    //   if (first) return this.rawQueries.find(rq => rq.subreddit === q.subreddit && rq.query === q.query) === undefined
    // })    
    // fill raw queries
    console.log(3)
    let DSAsOfCurrentDomain = await models.DSA.findAll({ where: {[Op.and]: [{ domainName: this.currentDomain }, { used: true }]}})
    let maxQueriesToGenerate = getMaxQueriesToGenerate(DSAsOfCurrentDomain, this.rawRequests)
    console.log('maxQueriesToGenerate', maxQueriesToGenerate)
    // console.log('DSAsOfCurrentDomain.length', DSAsOfCurrentDomain.length)
    // console.log('maxQueriesToGenerate', maxQueriesToGenerate)
    console.log(4)
    let nextRawQueries = []
    if (maxQueriesToGenerate !== null) {
      let QSsForRawQueries = await getQSsForRawQueries(this.currentDomain, maxQueriesToGenerate)
      nextRawQueries = await getNextRawQueries(DSAsOfCurrentDomain, QSsForRawQueries, this.currentDomain)
      // console.log('QSsForRawQueries', QSsForRawQueries.map(qs => { return { qs: qs.queryString, count: qs.count } }))
      // console.log('dupQueries', dupQueries[0])
      console.log(5)
      // filter out dups from nextNawQueries 
      // console.log('nextRawQueries', nextRawQueries.length)
      let dupQueries = await getDupQueries(QSsForRawQueries, DSAsOfCurrentDomain)
      nextRawQueries = nextRawQueries.filter(q => dupQueries.find(dup => dup.subredditName === q.subreddit && dup.queryString === q.query) === undefined)
    }
    // console.log(6)
    // console.log('filteredNextRawQueries', filteredNextRawQueries[0])
    // console.log('this.lastSessionRawQueries', this.lastSessionRawQueries[0])
    // console.log('hotQueries', hotQueries[0])
    // console.log('topDayQueries', topDayQueries[0])
    // console.log('filteredNextRawQueries', filteredNextRawQueries[0])
    // writeToFile(`./app/crawl/Crawler/tests/generateNewQueries/this.rawQueries${getCurrentTimeString()}.json`, {
    //   filteredUnfetchedQueries: filteredUnfetchedQueries[0],
    //   lastSessionRawQueries: this.lastSessionRawQueries[0],
    //   hotQueries: hotQueries[0],
    //   topDayQueries: topDayQueries[0],
    //   filteredNextRawQueries: filteredNextRawQueries[0],
    // })
    console.log('this.rawRequests', this.rawRequests.length)
    this.rawRequests = [
      ...subDataRequests,
      ...this.rawRequests, 
      ...hotQueries, 
      ...topDayQueries, 
      ...nextRawQueries
    ]
    this.generatingRequests = false
  }

  initFetching() {
    this.fetching = false
    this.generatingRequests = false
    this.checkForRawRequests = setInterval(async () => {
      if (this.domains.length === 0) {
        await new Promise(res => writeToFile(`./app/crawl/data/lastSessionRawRequests.json`, this.rawRequests, () => res()))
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

  // updateSubDataRequests (newSubDataRequests) {
  //   // TODO: 1. figure out how to test this whole feature 2. test it
  //   // components: 
  //   // creating in generateRequests
  //   // updating in this method
  //   // updating the JSON file
  //   let subredditsInDB = await models.subreddit.findAll()
  //   // filter out requests that have been saved
  //   this.subDataRequestsToResolve = this.subDataRequestsToResolve.filter(req => {
  //     let dupInDB = subredditsInDB.find(sub => sub.name === req.subName)
  //     return Date.parse(dupInDB.dataFetchedAt) < Date.parse(req.prevDataFetchedAt)
  //   })
  //   // add new subDataRequestsToResolve
  //   let newSubDataRequestsToResolve = newSubDataRequests
  //   .map(req => {
  //     let dupInDB = subredditsInDB.find(sub => sub.name === req.subName)
  //     return { ...req, generatedAt: Date.now(), prevDataFetchedAt: dupInDB.dataFetchedAt }
  //   })

  //   newSubDataRequestsToResolve
  //   .forEach(req => {if (this.subDataRequestsToResolve.find(req2 => req2.generatedAt === req.generatedAt && req2.subName === req.subName) === undefined) this.subDataRequestsToResolve.push(req) })
  // }
  
  async fetchRequests(availableClientIndex) {
    this.fetching = true
    // writeToFile(`./app/crawl/Crawler/tests/generateNewQueries/this.rawQueries.json`, this.rawQueries)
    let { fetchedRequests, rateLimitResetTime } = await fetchRequestsInBatches(this.rawRequests, this.workers, availableClientIndex)
    this.rateLimitResetTimes.splice(availableClientIndex, 1, rateLimitResetTime)
    await editMetaData({ rateLimitResetTimes: this.rateLimitResetTimes })
    this.fetchedRequests = [...this.fetchedRequests, ...fetchedRequests]
    console.log('rateLimitResetTime', rateLimitResetTime)
    console.log('fetchedRequests.length', fetchedRequests.length)
    let fetchedQueriesInChunks = splitIntoChunks(fetchedRequests, 100)
    // await asyncForEach(fetchedQueriesInChunks, async (chunk, i) => {
    //   await new Promise(res => {
    //     // writeToFile(`./app/crawl/Crawler/tests/fetchQueries/fetchedRequests${i}.json`, chunk, () => res())
    //     writeToFile(`../experiments/debug/sampleData/f${i}.json`, chunk, () => res())
    //   })
    // })
    // writeToFile(`../experiments/debug/sampleData/rPrev.json`, this.rawRequests)
    console.log('PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP')
    console.log(this.domains)
    console.log('PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP')
    if (this.domains.length !== 0) {
      this.rawRequests = this.rawRequests.filter(request => {
        if (request.requestType !== undefined) return this.fetchedRequests.find(request2 => request2.subName === request.subName) === undefined
        return this.fetchedRequests.find(request2 => request.subreddit === request2.subreddit && request.query === request2.query && request.sort === request2.sort) === undefined
      })
    }
    // writeToFile(`../experiments/debug/sampleData/rAfter.json`, this.rawRequests)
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
    console.log(11111)
    this.processing = true
    let fetchedRequestsAtStart = this.fetchedRequests
    let processedData = await getProcessedData(this.fetchedRequests,  this.domains[0])
    Object.keys(processedData).forEach(key => {
      this.processedData[key] = [...this.processedData[key], ...processedData[key]]
    })
    // await asyncForEach(Object.keys(processedData), async key => {
    //   await new Promise(res => writeToFile(`./app/crawl/Crawler/tests/processQueries/${key}.json`, processedData[key], () => res()))
    //   console.log(key, processedData[key].length)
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
  
  initSavingData() {
    this.savingData = false
    this.checkForProcessedData = setInterval(async () => {
      try {
        if (this.domains.length === 0) {
          // save data to json
          clearInterval(this.checkForProcessedData)
          await this.finishShutOff()
          return
        }
        let processedDataIsQueued = Object.keys(this.processedData).some(key => this.processedData[key].length !== 0)
        if (processedDataIsQueued && this.savingData === false) await this.saveData()//console.log('s///////')
      } catch (err) { handleError('crawler.initSavingData', err) }
    }, 1000)
  }
  
  async saveData() {
    // instead of calling the general savedata function, directly call save functions
    // if (key === 'subs') await splitBulkCreate(models.subreddit, subs, defaultOptions, 100)
    // if (key === 'subData') await saveSubData(subData)
    // if (key === 'QSs') await saveQSs(QSs, domain)
    // if (key === 'queries') await saveQueries(queries)
    // if (key === 'cps') await saveCPs(cps)
    this.savingData = true
    let { subs, subData, QSs, queries, cps } = this.processedData
    let key
    if (this.saveDataCounter % 8 < 4) {
      if (subs.length !== 0) { console.log('subs', this.saveDataCounter); key = 'subs'; await splitBulkCreate(models.subreddit, this.processedData.subs.slice(0, 1000), { updateOnDuplicate: ["updatedAt"] }, 100) }
      else if (subData.length !== 0) { console.log('subData', this.saveDataCounter); key = 'subData'; await saveSubData(this.processedData.subData.slice(0, 1000))}
      else if (QSs.length !== 0) { console.log('QSs', this.saveDataCounter); key = 'QSs'; await saveQSs(this.processedData.QSs.slice(0, 1000), this.currentDomain)}
      else if (queries.length !== 0) { console.log('queries', this.saveDataCounter); key = 'queries'; await saveQueries(this.processedData.queries.slice(0, 1000))}
    } else if (cps.length !== 0) { console.log('cps', this.saveDataCounter);key = 'cps';await saveCPs(this.processedData.cps.slice(0, 1000))}
    this.saveDataCounter += 1
    this.processedData[key] = this.processedData[key].slice(1000)
    this.savingData = false
  }

  initManaging() {
    this.checkForCrawlerStatus = setInterval(async () => {
      try {
        let domains = await models.domain.findAll({ where: { active: true } })
        // let domains = [{dataValues: {name: 'all'}}]
        if (domains.length === 0) {
          clearInterval(this.checkForCrawlerStatus)
          this.domains = []
          await editMetaData({ status: "shuttingOff" })
        } else {
          // if (this.checkForRawRequests._destroyed === true) this.initFetching()
          // if (this.checkForProcessedData._destroyed === true) this.initSavingData()
          // if (this.checkForFetchedRequests._destroyed === true) this.initProcessing()

          domains = domains.map(domain => domain.dataValues.name)
          domains.forEach(d => { if (!this.domains.includes(d)) this.domains = [...this.domains, d] })
          this.domains = this.domains.filter(d => domains.includes(d))

          let meta = await readJsonFile('./app/crawl/data/meta.json')
          let domainsChanged = JSON.stringify(domains.sort()) !== JSON.stringify(this.domains.sort())
          let changes = {}
          if (domainsChanged) changes.domains = this.domains
          if (meta.status !== 'active') changes.status = 'active'
          if (domainsChanged || meta.status !== 'active') await editMetaData(changes)
        }
      } catch (err) { handleError('crawler.initManaging', err) }
    }, 3000)
  }

  initUpdateData() {
    setInterval(() => {
      try {
        writeToFile('./app/crawl/data/stats.json', {
          rawRequests: this.rawRequests.length,
          fetchedRequests: this.fetchedRequests.length,
          processedData: {
            subs: this.processedData.subs.length,
            subData: this.processedData.subData.length,
            QSs: this.processedData.QSs.length,
            queries: this.processedData.queries.length,
            cps: this.processedData.cps.length,
          },
          processing: this.processing,
          fetching: this.fetching,
          savingData: this.savingData
        }, () => { }, false)
      } catch (err) { handleError('crawler.initUpdateData', err) }
    }, 1000)
  }

  async finishShutOff() {
    try {
      await editMetaData({ status: "inactive", pid: null })
      await setLastSessionRawRequests(this.rawRequests)
      // this.processedData = {
      //   subs: new Array(100).fill(1),
      //   subData: new Array(200).fill(2),
      //   cps: new Array(3000).fill(3),
      //   queries: new Array(4000).fill(4),
      //   QSs: new Array(5000).fill(5)
      // }
      //
      await asyncForEach(Object.keys(this.processedData), async key => {
        if (key === 'cps' || key === 'queries' || key === 'QSs') {
          let itemsInChunks = splitIntoChunks(this.processedData[key], 1000)
          await asyncForEach(itemsInChunks, async (chunk, i) => {
            await new Promise(res => writeToFile(`./app/crawl/data/lastSessionProcessedData/${key}/${i}.json`, chunk, () => res()))
          })
        } else if (key !== 'undefined'){
          console.log('key', key)
          await new Promise(res => writeToFile(`./app/crawl/data/lastSessionProcessedData/${key}.json`, this.processedData[key], () => res()))
        }
      })
    } catch (err) { handleError('crawler.finishShutOff', err) }
    console.log('finish shutoff')
    this.emit('finished shutoff')
  }
}

module.exports = Crawler
