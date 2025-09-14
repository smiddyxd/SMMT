module.exports = (group) => {
  return group.reduce((uniquePosts, query, i) => {
    if (i === 0) return query.fetchedData
    return [
      ...uniquePosts,
      ...query.fetchedData.filter(post => !uniquePosts.find(post2 => post2.id === post.id))
    ]
  }, [])
}
