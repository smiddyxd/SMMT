const init = require('./init')
const deactivateDomain = require('./deactivateDomain')
const activateDomain = require('./activateDomain')
const getData = require('./getData')
const setSaveCPsOnly = require('./setSaveCPsOnly')

module.exports = {
  ...init,
  ...deactivateDomain,
  ...activateDomain,
  ...getData,
  ...setSaveCPsOnly
}
