exports.getOriginalPosts = (posts) => {
  return posts.map(post => { 
    let crossPostTitle = post.title
    let originalPost = getOriginalPostRecursively(post, [])
    return {
      ...originalPost,
      crossPostTitles: originalPost.title === crossPostTitle ? [] : [crossPostTitle]
    }
  })
}

const getOriginalPostRecursively = (post, subs) => {
  if (isCrosspost(post)) {
    if (isCrosspost(post.crosspost_parent_list[0])) {
      return getOriginalPostRecursively(post.crosspost_parent_list[0], subs.concat([typeof post.subreddit === 'string' ? post.subreddit : post.subreddit.display_name]))
    } else {
      return { ...post.crosspost_parent_list[0], crossPostedSubs: subs.concat([typeof post.subreddit === 'string' ? post.subreddit : post.subreddit.display_name, typeof post.crosspost_parent_list[0].subreddit === 'string' ? post.crosspost_parent_list[0].subreddit : post.crosspost_parent_list[0].subreddit.display_name]) }
    }
  } else {
    return { ...post, crossPostedSubs: subs.concat([typeof post.subreddit === 'string' ? post.subreddit : post.subreddit.display_name]) }
  }
}
exports.getOriginalPostRecursively = getOriginalPostRecursively

function isCrosspost(post) {
  if (post.crosspost_parent_list !== undefined) {
    if (post.crosspost_parent_list.length > 0) {
      return true
    }
  }
  return false
}
