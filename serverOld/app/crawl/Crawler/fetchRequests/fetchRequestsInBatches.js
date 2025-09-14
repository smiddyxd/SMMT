let { splitIntoChunks, asyncForEach } = require('../../../../utils')
let editMetaData = require('../../data/editMetaData')

module.exports = async (requests, workers, clientIndex) => {
  let requestsInBatches = splitIntoChunks(requests, Object.keys(workers).length)

  let rateLimitResetTime = null
  let newFetchedRequests = []
  await asyncForEach(requestsInBatches, async (batch, batchIndex) => {
    if (rateLimitResetTime !== null) return
    console.log('batchIndex', batchIndex)
    let batchOfFetchedRequests = await fetchBatchOfRequests(batch, workers, clientIndex)
    if (batchOfFetchedRequests.some(item => typeof item === 'number')) {
      let secsUntilReset = batchOfFetchedRequests.filter(item => typeof item === 'number').sort()[0]
      console.log('secsUntilReset', secsUntilReset)
      rateLimitResetTime = (Date.now() + secsUntilReset * 1000) + 10
    }
    newFetchedRequests = newFetchedRequests.concat(batchOfFetchedRequests.filter(item => typeof item !== 'number'))
    // writeToFile(`./app/crawl/Crawler/tests/fetchQueries/fetchedQueries${getCurrentTimeString()}.json`, { rateLimitResetTime, fetchedQueries: newFetchedRequests })
  })
  return { rateLimitResetTime, fetchedRequests: newFetchedRequests }
}

const fetchBatchOfRequests = (batch, workers, clientIndex) => {
  return Promise.all(batch.map((request, i) => {
    return new Promise(res => {
      let worker = workers[i]
      worker.once('message', result => {
        // console.log(3)
        worker.removeAllListeners('message')
        res(JSON.parse(result !== undefined ? result : 10))
      })
      worker.postMessage({ request, clientIndex })
    })
  }))
}
