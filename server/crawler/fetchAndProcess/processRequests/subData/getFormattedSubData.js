const getPostsPerHour = require('./getPostsPerHour')

module.exports = (subDataRequests) => {
  return subDataRequests.map(req => {
    return {
      name: req.subName,
      shortDescription: req.fetchedData.data.title,
      longDescription: req.fetchedData.data.public_description,
      descriptionPanel: req.fetchedData.data.description_html,
      advertiserCategory: req.fetchedData.data.advertiser_category,
      activeUserCount: req.fetchedData.data.active_user_count,
      subscribers: req.fetchedData.data.subscribers,
      subCreatedAt: req.fetchedData.data.created,
      postsPerHour: getPostsPerHour(req.fetchedData.newPosts)
    }
  })
}
