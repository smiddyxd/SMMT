module.exports = app => {
  const domains = require.main.require('./controllers/domains')

  var router = require("express").Router()

  router.get("/", domains.getAll)
  router.post("/processUpdates", domains.processUpdates)
  // router.post("/", domains.addDomain)
  // router.delete("/:name", domains.deleteDomain)
  // router.post("/deleteSubsFromDomain", domains.deleteSubsFromDomain)
  // router.post("/linkDomainToDomains", domains.linkDomainToDomains)
  
  app.use('/domains', router)
}
