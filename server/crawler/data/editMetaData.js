let { readJsonFile, writeToFile } = require('../../utils')

module.exports = async (changes) => {
  console.log('editMetaData', changes)
  let metaData = await readJsonFile('./crawler/data/meta.json')
  await new Promise(res => writeToFile('./crawler/data/meta.json', { ...metaData, ...changes }, () => { res() }, false))
}
