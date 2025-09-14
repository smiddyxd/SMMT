let { writeToFile } = require('../../../utils')
module.exports = async (rawRequests) => {
  await new Promise(res => writeToFile('./app/crawl/data/lastSessionRawRequests.json', rawRequests, () => { res() }, false))
}
