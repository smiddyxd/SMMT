const { getAllFilesInDir, readJsonFile, asyncForEach } = require.main.require('./utils')

exports.getAllErrors = async (req, res) => {
  let errorFileNames = await getAllFilesInDir('./logs/errors')
  let errors = {}
  await asyncForEach(errorFileNames, async fileName => {
    errors[fileName] = await readJsonFile(`./logs/errors/${fileName}`)
  })
  res.json(errors).end()
}
