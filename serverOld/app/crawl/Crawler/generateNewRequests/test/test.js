const getPostsPerHour = require('../../processRequests/subData/getPostsPerHour')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../../utils')
const f1 = require('../../tests/fetchQueries/fetchedRequests0.json')
const f2 = require('../../tests/fetchQueries/fetchedRequests1.json')
const f3 = require('../../tests/fetchQueries/fetchedRequests2.json')
const fetchedRequests = [...f1, ...f2, ...f3]

const getNewPostsPerHour = (pph1, pph2) => {
  let actualPPH1 = pph1
  if (pph1 > 9000) actualPPH1 = parseFloat(pph1.toString().slice(4))
  let counterMatch = pph1.toString().slice(0, 4).match(/9/g)
  let counter = counterMatch === null ? 1 : counterMatch.length + 1
  let highestVal = counter === 1 ? pph2 : actualPPH1 > pph2 ? actualPPH1 : pph2
  if (counter === 4) return parseFloat(highestVal)
  return parseFloat(new Array(counter).fill(9).join('') + new Array(4 - counter).fill(0).join('') + highestVal.toString())
}

const run = () => {
  // let subDataRequests = fetchedRequests.filter(request => request.requestType === 'subData')
  // // let postsPerHours = subDataRequests.map(subDataReq => {
  // //   console.log(subDataReq.subName, getPostsPerHour(subDataReq.fetchedData.newPosts))
  // // })
  // let awwSubData = subDataRequests.find(item => item.subName === 'aww')
  // let awwCreateds = awwSubData.fetchedData.newPosts.map(post => post.created).sort().map(c => new Date(c * 1000))
  // writeToFile('./subData2/awwCreatedsDates.json', awwCreateds)
  // let subData = getFormattedSubData(subDataRequests)
  console.log(getNewPostsPerHour(0.123456, 0.23456))
  console.log(getNewPostsPerHour(0.23456, 0.123456))
  console.log(getNewPostsPerHour(90000.123456, 0.23456))
  console.log(getNewPostsPerHour(90000.23456, 0.123456))
  console.log(getNewPostsPerHour(99000.123456, 0.23456))
  console.log(getNewPostsPerHour(99000.23456, 0.123456))
  console.log(getNewPostsPerHour(99900.123456, 0.23456))
  console.log(getNewPostsPerHour(99900.23456, 0.123456))
}

run()
