module.exports = app => {
  const crawler = require.main.require('./controllers/crawler')

  var router = require("express").Router()

  router.post("/", crawler.init)
  router.get("/deactivateDomain/:domain", crawler.deactivateDomain)
  router.get("/activateDomain/:domain", crawler.activateDomain)
  router.get("/data", crawler.getData)
  router.get("/setSaveCPsOnly/:value", crawler.setSaveCPsOnly)

  app.use('/crawler', router)
}
