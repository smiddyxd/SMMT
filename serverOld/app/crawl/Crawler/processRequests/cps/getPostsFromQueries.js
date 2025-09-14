const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../../utils')
module.exports = (queries) => {
  return queries.reduce((posts, query) => {
    return [
      ...posts,
      ...query.posts
    ]
  }, [])
}
