const { r, getCurrentTimeString, writeToFile, RNG } = require('../../../../utils')
let { v4: uuid } = require('uuid')
let { parentPort } = require('worker_threads')
parentPort.on('message', async data => {
  let { request, clientIndex } = data
  let fetchedData

  try {
  switch (true) {
    case request.requestType === 'hot':
      fetchedData = await r[clientIndex].getHot(request.subName, { limit: 300 })
      break
    case request.requestType === 'topDay':
      fetchedData = await r[clientIndex].getTop(request.subName, { limit: 300, time: 'day' })
      break
    case request.requestType === 'subData':
      let subData = await r[clientIndex].getSubreddit(request.subName).fetch()
      let newPosts = await r[clientIndex].getNew(request.subName, { limit: 300 })
      fetchedData = { data: subData, newPosts }
      break
    case request.requestType === undefined:
      fetchedData = await r[clientIndex].search(request)
      // console.log('posts.length', fetchedData.length)
      break
    }
    parentPort.postMessage(JSON.stringify({ ...request, fetchedData }))
  } catch (err) {
    if (err.response !== undefined && err.response.headers["x-ratelimit-reset"] !== undefined) {
      // console.log("B")
      parentPort.postMessage(err.response.headers["x-ratelimit-reset"])
    } else {
      // console.log("C")
      // await new Promise(res => writeToFile(`./logs/errors/crawler.fetchWorker_${getCurrentTimeString()}.json`, err, () => res()))
      parentPort.postMessage(10)
    }
  }
})

// const rMock = {
//   getHot: async () => {let posts = await getPosts();return posts}, 
//   getTop: async () => {let posts = await getPosts();return posts}, 
//   search: async () => {let posts = await getPosts();return posts},
// }

// getPosts = () => {
//   return new Promise(res => {
//     setTimeout(() => {
//       res(new Array(100).fill(1).map(() => { return { id: uuid() }}))
//     }, RNG(2000, 3000))
//   })
// }

  // console.log('data', data)
  // console.log('queryOptions', queryOptions)
  // return new Promise(res => { })

  // setTimeout(() => {
  //     parentPort.postMessage(JSON.stringify({ ...queryOptions, posts: new Array(100).fill(1).map(() => { return { id: uuid() }}) }))
  //   }, 6500)

//   try {
//     // setTimeout(() => {
//     //   parentPort.postMessage(JSON.stringify({ ...queryOptions, posts: new Array(100).fill(1).map(() => { return { id: uuid() }}) }))
//     // }, 6500)
//     let posts = await r.search(queryOptions)
//     console.log('posts.length', posts.length)
//     parentPort.postMessage(JSON.stringify({ ...queryOptions, posts: posts }))
//     console.log("A")
//   }
//   catch (err) {
//     console.log("B")
//     writeToFile(`./app/crawl/tests/fetchQueries/fetchWorkerErr_${uuid()}.json`, err)
//     parentPort.postMessage(err.response.headers["x-ratelimit-reset"])
//   }
// })
