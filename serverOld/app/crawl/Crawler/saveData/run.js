let subs = require('../tests/processQueries/subs.json')
let QSs = require('../tests/processQueries/QSs.json')
let cps = require('../tests/processQueries/cps.json')
let queries = require('../tests/processQueries/queries.json')
let processedQuery = { subs, QSs, cps, queries }
let saveData = require('./index')

const run = async () => {
  await saveData(processedQuery, 'all')
}

run()
