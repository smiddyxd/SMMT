const { v4: uuid } = require('uuid')
const getPostThumbnails = require('./getPostThumbnails')

module.exports = (posts) => {
  return posts.map(post => {
    return {
      title: post.title,
      postId: post.id,
      upVotes: post.ups,
      upVoteRatio: post.upvote_ratio,
      media_url: post.media_url,
      media_type: post.media_type,
      iframe_src: post.iframe_src,
      urlProcessing: post.urlProcessing,
      crossPostTitles: post.crossPostTitles,
      uuid: uuid(),
      subreddits: post.crossPostedSubs.reduce((uniqueSubs, sub) => { if (!uniqueSubs.includes(sub)) return [...uniqueSubs, sub]; return uniqueSubs }, []),
      created: post.created * 1000,
      thumbnails: getPostThumbnails(post)
    }
  })
}
