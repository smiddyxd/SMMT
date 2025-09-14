const express = require('express')
const bodyParser = require('body-parser')
var cors = require('cors')
var morgan = require('morgan')

const app = express()

app.use(express.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())
app.use(morgan('combined'))

require.main.require('./routes/domains')(app)
require.main.require('./routes/subreddits')(app)
require.main.require('./routes/labels')(app)
require.main.require('./routes/labelTypes')(app)
require.main.require('./routes/crawler')(app)
require.main.require('./routes/logs')(app)
require.main.require('./routes/cps')(app)

module.exports = app
