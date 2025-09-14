module.exports = (requests) => {
  return requests.reduce((QSs, query) => {
    if (!QSs.includes(query.query) && query.query !== undefined) return [...QSs, query.query]
    return QSs
  }, [])
}
