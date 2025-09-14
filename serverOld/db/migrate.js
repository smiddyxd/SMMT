const { Op } = require('sequelize')
const { writeToFile, splitBulkCreate } = require('../utils')
const { models } = require('./setup')

const run = async () => {
  // let cps = await models.contentPiece.findAll({ where: { iframe_src: { [Op.like]: '%https://www.youtube.com/embed%'}}})
  // console.log(cps.length)
  // let updatedCPs = []
  // cps.map(cp => cp.dataValues).forEach(cp => {
  //   // if (cp.iframe_src !== null && cp.iframe_src.includes('https://www.youtube.com/embed')) {
  //     updatedCPs.push({
  //       ...cp,
  //       iframe_src: cp.iframe_src + (cp.iframe_src.includes('?') ? '&' : '?') + 'autoplay=1'
  //     })
  //   // }
  // })
  // writeToFile('../experiments/migrations/updatedCPs.json', updatedCPs)
  let updatedCPs = require('../../experiments/migrations/updatedCPs.json')
  await splitBulkCreate(models.contentPiece, updatedCPs, { updateOnDuplicate: ["iframe_src"] }, 100)
}

run()
