const update = require('./update')
const read = require('./read')

module.exports = {
  ...read,
  ...update
}
