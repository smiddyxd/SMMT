module.exports = app => {
  const logs = require.main.require('./controllers/logs')

  var router = require("express").Router()

  router.get("/getAllErrors", logs.getAllErrors)

  app.use('/logs', router)
}
