const getGroupedQueries = require('./getGroupedQueries')

const fetchedQueries = [
  {
    "query":"one",
    "time":"all",
    "subreddit":"aww",
    "sort":"relevance",
    "limit":300,
    "restrictSr":true,
    "syntax":"plain",
    "posts": [{id: 1, id: 2, id: 3}]
  },
  {
    "query": "one",
    "time": "all",
    "subreddit": "aww",
    "sort": "top",
    "limit": 300,
    "restrictSr": true,
    "syntax": "plain",
    "posts": [{ id: 1, id: 2, id: 3 }]
  },
  {
    "query": "one",
    "time": "all",
    "subreddit": "aww",
    "sort": "hot",
    "limit": 300,
    "restrictSr": true,
    "syntax": "plain",
    "posts": [{ id: 1, id: 2, id: 3 }]
  },
  {
    "query": "two",
    "time": "all",
    "subreddit": "aww",
    "sort": "relevance",
    "limit": 300,
    "restrictSr": true,
    "syntax": "plain",
    "posts": [{ id: 1, id: 2, id: 3 }]
  },
  {
    "query": "two",
    "time": "all",
    "subreddit": "aww",
    "sort": "hot",
    "limit": 300,
    "restrictSr": true,
    "syntax": "plain",
    "posts": [{ id: 1, id: 2, id: 3 }]
  }
]

const run = () => {
  const groupedQueries = getGroupedQueries(fetchedQueries)

  console.log('groupedQueries', groupedQueries.length)
  console.log('groupedQueries * 3', groupedQueries.length * 3)
  console.log('finished', groupedQueries.filter(q => q.finished === true).length)
  console.log('unfinished', groupedQueries.filter(q => q.finished === false).length)
  console.log('complementary', groupedQueries.filter(q => q.complementary === true).length)
  console.log('withUnfetched', groupedQueries.filter(q => q.unfetchedQueries !== undefined).length)
}

run()
