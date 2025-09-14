const sequelize = require('./setup');
const { writeToFile } = require('../utils')
async function reset() {
  let QSs = await sequelize.models.queryString.findAll()
  writeToFile('./db/QSs.json', QSs.map(qs => qs.dataValues))
}

reset();
