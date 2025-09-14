let getProcessedQueries = require('./index')
let fq0 = require('../tests/fetchQueries/fetchedQueries0.json')
let fq1 = require('../tests/fetchQueries/fetchedQueries1.json')
let fq2 = require('../tests/fetchQueries/fetchedQueries2.json')
let fq3 = require('../tests/fetchQueries/fetchedQueries3.json')
fetchedQueries = [...fq0, ...fq1, ...fq2, ...fq3]

const run = async () => {
  let { processedData } = await getProcessedQueries(fetchedQueries, 'all')
  
}

run()
