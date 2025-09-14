module.exports = app => {
  const labels = require.main.require('./controllers/labels')

  var router = require("express").Router()

  router.get("/", labels.getAll)
  router.post("/processUpdates", labels.processUpdates)

  app.use('/labels', router)
}
