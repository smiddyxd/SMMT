module.exports = app => {
  const cps = require.main.require('./controllers/cps')

  var router = require("express").Router()

  router.get("/", cps.getAll)

  app.use('/cps', router)
}
