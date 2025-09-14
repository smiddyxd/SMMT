module.exports = (newPosts) => {
  let created = newPosts.map(post => post.created).sort()
  let intervals = []
  created.forEach((item, i) => {
    if (i === 0) return
    intervals.push(item - created[i - 1])
  })
  if (intervals.length === 0) return 0
  let intervalsSum = intervals.reduce((sum, interval) => { return sum + interval })
  let avgInterval = intervalsSum / intervals.length
  let postsPerHour = 3600 / avgInterval
  return postsPerHour
}
