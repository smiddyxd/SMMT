module.exports = (subs) => {
  return subs.map(subName => {
    return {
      name: subName,
      selfInserted: false
    }
  })
}
