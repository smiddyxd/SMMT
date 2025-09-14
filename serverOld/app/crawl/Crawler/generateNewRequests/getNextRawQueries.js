const { models } = require('../../../../db/setup')
module.exports = (DSAs, QSs, domain) => {
  // add newly generated queries
  let newlyGeneratedRawQueries = DSAs.flatMap(DSA => {
    return QSs.flatMap(qs => {
      return [
        { query: qs.queryString, time: 'all', subreddit: DSA.subredditName, sort: 'top', limit: 1000, domain: domain},
        { query: qs.queryString, time: 'all', subreddit: DSA.subredditName, sort: 'relevance', limit: 1000, domain: domain},
        { query: qs.queryString, time: 'all', subreddit: DSA.subredditName, sort: 'hot', limit: 1000, domain: domain}
      ]
    })
  })

  return newlyGeneratedRawQueries
}
