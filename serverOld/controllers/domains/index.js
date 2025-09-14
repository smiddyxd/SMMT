const update = require('./update')
// const addDomain = require('./addDomain')
const read = require('./read')
// const deleteDomain = require('./deleteDomain')
// const deleteSubsFromDomain = require('./deleteSubsFromDomain')
// const linkDomainToDomains = require('./linkDomainToDomains')

module.exports = {
  ...update,
  // ...addDomain,
  ...read,
  // ...deleteDomain,
  // ...deleteSubsFromDomain,
  // ...linkDomainToDomains
}
