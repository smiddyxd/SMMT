module.exports = (posts) => {
  return posts.reduce((uniqueSubs, p) => { 
    return [
      ...uniqueSubs, 
      ...p.subreddits
        .reduce((uniqueSubs2, sub) => { if (!uniqueSubs2.includes(sub)) return [...uniqueSubs2, sub]; return uniqueSubs2}, [])
        .filter(sub => !uniqueSubs.includes(sub))
    ] 
  }, [])
  // return queries.reduce((subs, query) => {
  //   query.posts.forEach(post => {
  //     post.crossPosted
  //   })
  //   if (!subs.includes(query.subreddit)) return [...subs, query.subreddit]
  //   return subs
  // }, [])
}
// {
//   cp: {
//     title: post.title,
//     postId: post.id,
//     upVotes: post.ups,
//     upVoteRatio: post.upvote_ratio,
//     media_url: post.media_url,
//     media_type: post.media_type,
//     iframe_src: post.iframe_src,
//     urlProcessing: post.urlProcessing,
//     crossPostTitles: post.crossPostTitles,
//     uuid: uuid()
//   },
//   subreddits: post.crossPostedSubs,
// }
