let { models } = require('../../../../../db/setup')
const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../../utils')
let subDataRequests = require('./subData/subDataRequests-13-12-44.json')
let processedRequests = require('./subData/processedRequests-13-19-45.json')
let day = 1000 * 60 * 60 * 24
let hour = 1000 * 60 * 60
let min = 1000 * 60
let sec = 1000

let { getSubDataRequests } = require('../index')
let getFormattedSubData = require('../../processRequests/subData/getFormattedSubData')
let getPostsPerHour = require('../../processRequests/subData/getPostsPerHour')
let saveSubData = require('../../saveData/saveSubData')

const run = async () => {
  let subDataRequests = await getSubDataRequests()
  let processedRequests = getFetchedSubDataRequests(subDataRequests)
  // writeToFile(`./subData/subDataRequests-${getCurrentTimeString()}.json`, subDataRequests)
  // writeToFile(`./subData/processedRequests-${getCurrentTimeString()}.json`, processedRequests)
  saveSubData(processedRequests)
}

const getFetchedSubDataRequests = (requests) => {
  return requests.map(request => {
    switch (request.subName) {
      case 'aww':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - hour }, { created: Date.now() - 2 * hour }])
        }
      case 'shiba':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - 20 * min }, { created: Date.now() - 40 * min }])
        }
      case 'animalsBeingJerks':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - hour }, { created: Date.now() - 2 * hour }])
        }
      case 'testManual':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - 20 * min }, { created: Date.now() - 40 * min }])
        }
      case 'catpics':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - hour }, { created: Date.now() - 2 * hour }])
        }
      case 'OddlySatisfying':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - 20 * min }, { created: Date.now() - 40 * min }])
        }
      case 'catvideos':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - hour }, { created: Date.now() - 2 * hour }])
        }
      case 'rarepuppers':
        return {
          name: request.subName,
          shortDescription: 'a',
          longDescription: 'aa',
          descriptionPanel: 'aaa',
          advertiserCategory: 'abc',
          activeUserCount: 1,
          subscribers: 11,
          subCreatedAt: Date.now(),
          postsPerHour: getPostsPerHour([{ created: Date.now() }, { created: Date.now() - 20 * min }, { created: Date.now() - 40 * min }])
        }
    }
  })
}

run()
