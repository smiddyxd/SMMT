module.exports = app => {
  const subreddits = require.main.require('./controllers/subreddits')

  var router = require("express").Router()

  router.get("/", subreddits.getAll)
  router.post("/processUpdates", subreddits.processUpdates)
  // router.post("/", subreddits.create)

  app.use('/subreddits', router)
}
