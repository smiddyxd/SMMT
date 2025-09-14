let { Op } = require('sequelize')
const { models } = require('../db/setup')
const { r, getCurrentTimeString, writeToFile, RNG, splitIntoChunks, readJsonFile } = require('../utils')
let process = require('process')
// let queriesInBatches = require('./app/crawl/sampleData/queriesInBatches.json')
// let processedQueries = require('./app/crawl/sampleData/processedQueries60.json')
// let groupedQueries = require('./app/crawl/sampleData/groupedQueries2.json')

const run = async () => {
  let cps = await models.contentPiece.findAll()
  console.log(cps.length)
}

const run13 = () => {
  var path = require('path');
  var appDir = path.dirname(require.main.filename)
  console.log(appDir)
}

const run12 = async () => {
  let cps = require('./app/crawl/Crawler/tests/processQueries/cps.json')
  console.log(cps.length)
}

const run11 = async () => {
  // let newPosts = await r[0].getNew('aww', { limit: 1000 })
  // writeToFile('./app/crawl/Crawler/tests/processQueries/queries/newPosts.json', newPosts)
  let newPosts = require('./app/crawl/Crawler/tests/processQueries/queries/newPosts.json')
  // console.log('newPosts', newPosts.length)
  let created = newPosts.map(post => post.created).sort()
  let intervals = []
  created.forEach((item, i) => {
    if (i === 0) return
    intervals.push(item - created[i - 1])
  })
  console.log(intervals)
  let intervalsSum = intervals.reduce((sum, interval) => {return sum + interval})
  let avgInterval = intervalsSum / intervals.length
  let postsPerHour = 3600 / avgInterval
  console.log(postsPerHour)
}

const run10 = async () => {
  // let unfinishedQueries = await models.processedQuery.findAll({ where: { unfetchedQueries: { [Op.not]: null } } })
  
  // let unfetchedQueries = unfinishedQueries.flatMap(query => { return JSON.parse(query.unfetchedQueries) }) 
}

const run9 = async () => {
  let posts = await r.search({ "query": "was", "time": "all", "subreddit": "aww", "sort": "top", "limit": 300, domainName: 'all' })
  console.log('posts', posts.length)
  // await models.contentPiece.create({"title":"Girl's obsession with cookie monster sabotages the ABCs","postId":"cb9j3","upVotes":225,"upVoteRatio":0.97,"media_type":"video","iframe_src":"watch?v=CTqCVJW2qOw","urlProcessing":"transform","crossPostTitles":JSON.stringify(['hello']),"uuid":"560fcb35-e286-4c86-b714-2fe4f4de5aab"})
  // await models.contentPiece.create({"title":"found on twitter: “during middle school, my stepdad used to leave me a note on my door each day to inspire me. well, I kept those notes & It’s been 6 years since then. today I gave him those notes back🥰 #HappyFathersDay”","postId":"c1xsws","upVotes":10222,"upVoteRatio":1,"media_url":"https://v.redd.it/q36w6lhrm1531/DASH_1080?source=fallback","media_type":"video","urlProcessing":"otherProp","crossPostTitles":JSON.stringify(["hi hello"]),"uuid":"1859116a-35bd-451b-9a7d-609cef48b676"})
}

const run8 = async () => {
  let changes = { test: true }
  let metaData = await readJsonFile('./app/crawl/meta.json')
  writeToFile('./app/crawl/meta.json', { ...metaData, ...changes })
}

const run7 = async () => {
  // console.log(splitIntoChunks([1,2,3,4,5,6,7,8], 4))
  let cps = await models.contentPiece.findAll()
  console.log(cps.length)
}

const run6 = async () => {
  let nullQSs = await models.queryString.findAll({ where: { queryString: { [Op.is]: null } } })
  writeToFile('./app/crawl/sampleData/2/nullQSs.json', nullQSs.map(qs => qs.queryString))
}

function entityForSymbolInContainer(str) {
  var code = str.charCodeAt(0);
  var codeHex = code.toString(16).toUpperCase();
  while (codeHex.length < 4) {
    codeHex = "0" + codeHex;
  }

  return "&#x" + codeHex + ";";
}

const run5 = async () => {
  let i = 0
  await new Promise(res => {let a = setInterval(() => {
    process.stdout.clearLine()
    process.stdout.cursorTo(0)
    process.stdout.write((i++).toString())
    if (i===10) {clearInterval(a); res()}
  }, 1000)})
  process.stdout.cursorTo(0)
  process.stdout.write("\n")
  console.log('b:')

  await new Promise(res => {
    let b = setInterval(() => {
      process.stdout.clearLine()
      process.stdout.cursorTo(0)
      process.stdout.write((i++).toString())
      if (i === 20) {clearInterval(b);res()}
    }, 1000)
  })
  console.log('done')
}

const run4 = () => {
  let postsWithQueryId = require('./app/crawl/sampleData/2/postsWithQueryId12-45-15.json')
  writeToFile(`./app/crawl/sampleData/2/postsWithQueryIdTest1.json`, postsWithQueryId.map(p => { return { queryId: p.queryId, postId: p.id } }))
} // postsWithQueryId.map(p => {return {queryId: p.queryId, postId: p.id}})

const run3 = async () => {
  await fillQueriesWithNewOnes()
  // let domains = await models.domain.findAll()
  // let domainNames = domains.map(a => a.dataValues.name)
  // for(let i = 0; i<10;i++) {
  // await models.queryString.bulkCreate(domainNames.flatMap(domain => {
  //     return new Array(1000).fill(1).map(() => { return { 
  //       queryString: 'test2', 
  //       count: RNG(0, 100000),
  //       processed: false,
  //       selfInserted: false, 
  //       isSpecialCharacter: false, 
  //       abc: 'asd', 
  //       domainName: domain
  //     }})
  //   }))
  // }

  // let all = await models.queryString.findAll()
  // console.log(all.length)
  



  // let QSs = await models.queryString.findAll()
  // await models.queryString.create({ queryString: 'test2', count: 2, processed: true, selfInserted: false, isSpecialCharacter: false, abc: 'asd', domainName: 'animals' })
  // // await models.queryString.bulkCreate([QSs[0].dataValues, { queryString: 'test', count: 2, processed: true, selfInserted: false, isSpecialCharacter: false, abc: 'asd' }], { updateOnDuplicate: ["updatedAt"] })
  // // QSs.forEach((qs, i) => {
  // //   QSs[i].processed = false
  // // })
  // await models.queryString.bulkCreate(QSs.map(qs => qs.dataValues), {updateOnDuplicate: ["processed"]})
}

let { IndexHints } = require('sequelize')

const fillQueriesWithNewOnes = async () => {
  // finish every querystring, but stop when it goes over 700
  let currentQueriesLength = 150
  let minQueriesToCreate = 700 - currentQueriesLength // 650
  let subsOfDomain = await models.DSA.findAll({ where: { domainName: 'all' } })
  let limit = Math.ceil(minQueriesToCreate / subsOfDomain.length)
  console.log('limit', limit)
  let start = Date.now()
  let QSs = await models.queryString.findAll({
    where: { domainName: 'catsOnly' },
    indexHints: [{ type: IndexHints.USE, values: ['by_count'] }], // test with and without 
    // limit,
    order: [['count', 'DESC']]
    })
  console.log('d: ', Date.now() - start)
  console.log('QSs: ', QSs.length)
  console.log('QSs[0] ', QSs[0].count)
  console.log('QSs[10] ', QSs[10].count)
  console.log('QSs[50] ', QSs[50].count)
}

const run2 = () => {
  console.log(groupedQueries.length)
  writeToFile(`./app/crawl/sampleData/processedQueries2.json`, processedQueries.map(q => {
    return {
      ...q.queryOptions,
      posts: q.posts
    }
  }))
}

// const run1 = async () => {
//   try {
//     console.log(queriesInBatches[0][0])
//     let posts = await r.search(queriesInBatches[0][0])
//     writeToFile(`./app/crawl/sampleData/result.json`, posts)
//   }
//   catch (err) {
//     writeToFile(`./app/crawl/sampleData/err.json`, err)
//   }
// }

run()
