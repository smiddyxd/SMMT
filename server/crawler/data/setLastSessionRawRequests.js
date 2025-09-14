let { writeToFile } = require('../../utils')
module.exports = async (rawRequests) => {
  await new Promise(res => writeToFile('../data/lastSessionRawRequests.json', rawRequests, () => { res() }, false))
}
