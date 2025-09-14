const { readJsonFile, writeToFile, asyncForEach, getCurrentTimeString, splitIntoChunks } = require('../../../../../utils')
let shouldBeCombined = require('./shouldBeCombined')
let getUniquePostsForGroup = require('./getUniquePostsForGroup')

// include domains

module.exports = (queries, QSsWithUuid, unfinishedGroupedQueries) => {
  return queries.reduce((grouped, query) => {
    let l = grouped.length
    if (l === 0) return [[query]]
    if (shouldBeCombined(query, grouped[l - 1][0])) return [
      ...grouped.slice(0, l - 1),
      [...grouped[l - 1], query]
    ]
    if (!shouldBeCombined(query, grouped[l - 1])) { return [...grouped, [query]] }
  }, [])
  .map(group => {
    // let unfinishedGroup = unfinishedGroupedQueries.find(item => item.subredditName === subredditName && item.queryString === queryString)
    // let finalGroup = group
    // if (unfinishedGroup) finalGroup = group.concat(unfinishedGroup.posts)
    // .reduce((uniquePostIds, postId) => {if (!uniquePostIds.includes(postId)) return [...uniquePostIds, postId];return uniquePostIds}, [])
    let posts = getUniquePostsForGroup(group)
    let complementaryQuery = group.find(query => query.complementary === true)
    return {
      subredditName: group[0].subreddit,
      queryString: group[0].query,
      posts: posts,
      finished: group.length >= 3 ? true : complementaryQuery === undefined ? false : true,
      complementary: complementaryQuery === undefined ? undefined : true,
      unfetchedQueries: group.length >= 3 ? undefined : JSON.stringify(['top', 'relevance', 'hot'].filter(sort => group.find(q => q.sort === sort) === undefined).map(sort => {
        return {
          query: group[0].query,
          time: 'all', 
          subreddit: group[0].subreddit, 
          sort, 
          limit: 1000
        }
      }))
    }
  })
  /* // add duplicate posts of 
  .map((combinedGroup, i , arr) => {
    if (combinedGroup.finished) {
      let dups = arr.filter(item => combinedGroup.subreddit === item.subreddit && combinedGroup.query === item.query)
      return {
        ...combinedGroup,
        posts: combinedGroup.posts.concat(dups.reduce((addedPosts, dup) => {
          return [
            ...addedPosts,
            ...dup.posts.filter(postId => !addedPosts.includes(postId) && !combinedGroup.posts.includes(postId))
          ]
        }, []))
      }
    }
  }) */
}
