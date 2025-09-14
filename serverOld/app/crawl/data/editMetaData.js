let { readJsonFile, writeToFile } = require('../../../utils')

module.exports = async (changes) => {
  console.log('editMetaData', changes)
  let metaData = await readJsonFile('./app/crawl/data/meta.json')
  await new Promise(res => writeToFile('./app/crawl/data/meta.json', { ...metaData, ...changes }, () => { res() }, false))
}
