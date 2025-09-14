const mergeCrossPostTitles = (post, dup) => {
  let uniqueCrossPostTitles = post.crossPostTitles
  dup.crossPostTitles.forEach(item => { if (!uniqueCrossPostTitles.includes(item)) uniqueCrossPostTitles.push(item) })
  return uniqueCrossPostTitles
}

const mergeCrossPostedSubs = (post, dup) => {
  let uniqueSubs = post.crossPostedSubs
  dup.crossPostedSubs.forEach(sub => {
    uniqueSubs.push(sub)
  })
  return uniqueSubs
}

module.exports = (posts) => {
  return posts.reduce((uniquePosts, post) => {
    let dup = uniquePosts.find(post2 => post2.id === post.id)
    if (dup) {
      return [...uniquePosts.filter(post2 => post2.id !== post.id), {
        ...post,
        upVotes: post.upVotes > dup.upVotes ? post.upVotes : dup.upVotes,
        upVoteRatio: post.upVotes > dup.upVotes ? post.upVoteRatio : dup.upVoteRatio,
        crossPostTitles: mergeCrossPostTitles(post, dup),
        crossPostedSubs: mergeCrossPostedSubs(post, dup)
      }]
    } else {
      return [...uniquePosts, post]
    }
  }, [])
}

// const getCrossPostTitles = (post, dup) => {
//   let dupCrossPostTitle = dup.crossPostTitle
//   let dupCrossPostTitles = dup.crossPostTitles
//   let postCrossPostTitle = post.crossPostTitle
//   let crossPostTitles = dup.crossPostTitles
//   if (dupCrossPostTitles === undefined) {
//     if (dupCrossPostTitle === postCrossPostTitle) {
//       crossPostTitles = [dupCrossPostTitle, postCrossPostTitle]
//     } else {
//       crossPostTitles = [postCrossPostTitle]
//     }
//   } else {
//     // dupCrossPostTitles at least one is in there
//     if (!dupCrossPostTitles.includes(post.crossPostTitle)) {
//       crossPostTitles = [...crossPostTitles, post.crossPostTitle]
//     }
//   }
//   return crossPostTitles
// }

// const mergeCrossPostedSubs = (post, dup) => {
//   let uniqueSubs = post.crossPostedSubs
//   dup.crossPostedSubs.forEach(sub => {
//     uniqueSubs.push(sub)
//   })
//   return uniqueSubs
// }

// module.exports = (posts) => {
//   return posts.reduce((uniquePosts, post) => {
//     let dup = uniquePosts.find(post2 => post2.id === post.id)
//     if (dup) {
//       let crossPostTitles = getCrossPostTitles(post, dup)
//       return [...uniquePosts.filter(post2 => post2.id === post.id), {
//         ...post,
//         upVotes: post.upVotes > dup.upVotes ? post.upVotes : dup.upVotes,
//         upVoteRatio: post.upVotes > dup.upVotes ? post.upVoteRatio : dup.upVoteRatio,
//         crossPostedTitles: crossPostTitles,
//         crossPostedSubs: mergeCrossPostedSubs(post, sub)
//       }]
//     } else {
//       return [...uniquePosts, post]
//     }
//   })
// }

// upVotes
// upVoteRatio
// crossPostTitle
// crossPostedSubs
