let { v4: uuid } = require('uuid')

module.exports = (QSs, domain) => {
  console.log('QSs.length', QSs.length)
  return QSs.reduce((result, qs, i) => {
    process.stdout.clearLine()
    process.stdout.cursorTo(0)
    process.stdout.write((i).toString())
    let dup = result.find(item => item.queryString === qs)
    if (dup) return [...result.filter(item => item.queryString !== qs), { ...dup, count: dup.count + 1 }]
    return [
      ...result,
      {
        queryString: qs,
        count: 1,
        processed: false,
        selfInserted: false,
        domainName: domain,
        uuid: uuid()
      }
    ]
  }, [])
}
