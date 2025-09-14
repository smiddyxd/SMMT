const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks, splitBulkCreate } = require('../../../../utils')
const { models } = require('../../../../db/setup')
module.exports = async (cps) => {
  let dupsInDB = await models.contentPiece.findAll({ where: { postId: cps.map(cp => cp.postId) } })

  // console.log('dupsInDB.length', dupsInDB.length)
  // console.log('cps[0]', cps[0])

  let CPsWithUpdates = cps.map(cp => {
    let dupInDB = dupsInDB.find(item => item.postId === cp.postId)
    if (dupInDB) {
      let dupCrossPostTitles = JSON.parse(dupInDB.crossPostTitles)
      let dupSubreddits = JSON.parse(dupInDB.subreddits)
      cp.crossPostTitles.forEach(title => {
        if (!dupCrossPostTitles.includes(title)) dupCrossPostTitles.push(title)
      })
      cp.subreddits.forEach(sub => {
        if (!dupSubreddits.includes(sub)) dupSubreddits.push(sub)
      })
      return {
        ...dupInDB.dataValues,
        crossPostTitles: JSON.stringify(dupCrossPostTitles),
        subreddits: JSON.stringify(dupSubreddits)
      }
    }
    return { ...cp, crossPostTitles: JSON.stringify(cp.crossPostTitles), subreddits: JSON.stringify(cp.subreddits)}
  })

  // writeToFile(`./app/crawl/tests/saveData/saveCPs/CPsWithUpdates-${getCurrentTimeString()}.json`, CPsWithUpdates)

  // await models.contentPiece.bulkCreate(CPsWithUpdates, { updateOnDuplicate: ["crossPostTitles"] })
  await splitBulkCreate(models.contentPiece, CPsWithUpdates, { updateOnDuplicate: ["crossPostTitles", "subreddits"] }, 100)
}
