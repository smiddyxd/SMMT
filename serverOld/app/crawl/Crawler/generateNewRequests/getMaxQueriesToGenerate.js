module.exports = (DSAsOfDomain, rawRequests) => {
  let maxQueries = Math.ceil(((700 - rawRequests.length) / DSAsOfDomain.length) / 3)
  console.log(rawRequests.length)
  return maxQueries <= 0 ? null : maxQueries
}
