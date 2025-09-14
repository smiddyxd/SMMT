module.exports = (post) => {
  if (post.preview !== undefined) {
    if (post.preview.images !== undefined && Array.isArray(post.preview.images)) {
      return JSON.stringify(post.preview.images[0])
    }
  }
  return null
}
