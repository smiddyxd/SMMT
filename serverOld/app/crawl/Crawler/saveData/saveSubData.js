let { models } = require('../../../../db/setup')
let { asyncForEach, writeToFile } = require('../../../../utils')

module.exports = async (subData) => {
  let relevantSubsInDB = await models.subreddit.findAll({where: {name: subData.map(s => s.name)}})
  await asyncForEach(relevantSubsInDB, async sub => {
    let subDataDup = subData.find(sub2 => sub2.name === sub.name)
    sub.postsPerHour = subDataDup.postsPerHour
    console.log(sub.name, sub.postsPerHour)
    sub.activeUserCount = subDataDup.activeUserCount > sub.activeUserCount ? subDataDup.activeUserCount : sub.activeUserCount
    sub.subscribers = subDataDup.subscribers > sub.subscribers ? subDataDup.subscribers : sub.subscribers
    sub.shortDescription = subDataDup.shortDescription
    sub.longDescription = subDataDup.longDescription
    sub.descriptionPanel = subDataDup.descriptionPanel
    sub.advertiserCategory = subDataDup.advertiserCategory
    sub.subCreatedAt = subDataDup.subCreatedAt
    sub.dataFetchedAt = Date.now()
    await sub.save()
  })
}

// const getNewPostsPerHour = (pph1, pph2) => {
//   let actualPPH1 = pph1
//   if (pph1 > 9000) actualPPH1 = parseFloat(pph1.toString().slice(4))
//   let counterMatch = pph1.toString().slice(0, 4).match(/9/g)
//   let counter = counterMatch === null ? 1 : counterMatch.length + 1
//   let highestVal = counter === 1 ? pph2 : actualPPH1 > pph2 ? actualPPH1 : pph2
//   if (counter === 4) return parseFloat(highestVal)
//   return parseFloat(new Array(counter).fill(9).join('') + new Array(4 - counter).fill(0).join('') + highestVal.toString())
// }
