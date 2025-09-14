module.exports = app => {
  const labelTypes = require.main.require('./controllers/labelTypes')

  var router = require("express").Router()

  router.get("/", labelTypes.getAll)
  router.post("/processUpdates", labelTypes.processUpdates)

  app.use('/labeltypes', router)
}
