exports.handleMissingParams = require('./request').handleMissingParams
exports.handleRequestError = require('./request').handleRequestError
const fs = require('fs')
const snoowrap = require('snoowrap')
var nodemailer = require('nodemailer')

exports.r = [
  new snoowrap({
    userAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0.3945.88 Safari/537.36',
    clientId: '72zuBRWTFnD7Bg',
    clientSecret: 'oNrV5fNIozfbJZq8M7r3TYv4rAM',
    refreshToken: '308562823005-yA7aHvGPre6-iaTBKai-NspvWlc'
  }),
  new snoowrap({
    userAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0.3945.88 Safari/537.36',
    clientId: 'ABkp2DL8_gXp_A',
    clientSecret: '69Tv6jcGB62Bl5t6Wpn14VgmhTU',
    refreshToken: '308562823005-nqfyitVsvsxmVf7KSo3EL1GV2kc'
  }),
  new snoowrap({
    userAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0.3945.88 Safari/537.36',
    clientId: 'KYWO_LQPqS6udw',
    clientSecret: 'WuwndqX2Tk0VO4P5HHPCnduO4KQ',
    refreshToken: '308562823005-i88CjBymWeiyEDwbOjug1bTkjK0'
  }),
  new snoowrap({
    userAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0.3945.88 Safari/537.36',
    clientId: 'QM8f6FfZ29FTdQ',
    clientSecret: '-sMLKighRgsksrcbMrJuhOnrofk-ZA',
    refreshToken: '308562823005-i88CjBymWeiyEDwbOjug1bTkjK0'
  })
]

exports.RNG = (min, max) => {
  return Math.round(Math.random() * (max - min) + min)
}

exports.randomDate = function () {
  return new Date(new Date() - 200000000000 * Math.random());
}

exports.getIdParam = function (req) {
  const id = req.params.id;
  if (/^\d+$/.test(id)) {
    return Number.parseInt(id, 10);
  }
  throw new TypeError(`Invalid ':id' param: "${id}"`);
}

const asyncForEach = async (array, callback) => {
  for (let index = 0; index < array.length; index++) {
    await callback(array[index], index, array)
  }
}

exports.asyncForEach = asyncForEach

exports.asyncMap = async (array, callback) => {
  let resultArr = await Promise.all(array.map(async (item, i, arr) => {
    let result = await callback(item, i, arr)
    return result
  }))
  return resultArr
}


const writeToFile = (filePath, content, cb, log) => {
  fs.writeFile(filePath, JSON.stringify(content), 'utf8', function (err) {
    if (err) {
      console.log("An error occured while writing JSON Object to File.");
      return console.log(err);
    }
    if (cb) {
      cb()
    }
    if (log !== false) console.log("JSON file has been saved.");
  });
}
exports.writeToFile = writeToFile
exports.readJsonFile = (filePath) => {
  // console.log('readJsonFile:', filePath)
  return new Promise(res => {
    fs.readFile(filePath, (err, data) => {
      if (err) console.log(err)
      res(JSON.parse(data))
    })  
  })
}


const getCurrentTimeString = () => {
  let newDate = new Date()
  return newDate.getHours() + '-' + newDate.getMinutes() + '-' + newDate.getSeconds()
}

exports.getCurrentDate = () => {
  let newDate = new Date()
  return newDate.getDate() + '-' + (newDate.getMonth() + 1) + '-' + (newDate.getFullYear() - 2000).toString()
}

exports.getCurrentTimeString = getCurrentTimeString

const splitIntoChunks = (arr, chunkSize) => {
  let arrInChunks = []
  for (let i = 0; i < Math.ceil(arr.length / chunkSize); i++) {
    arrInChunks.push(arr.slice(i * chunkSize, i * chunkSize + chunkSize))
  }
  return arrInChunks
}

exports.splitIntoChunks = splitIntoChunks

exports.splitBulkCreate = async (model, arr, options, customLength) => {
  let arrInChunks = splitIntoChunks(arr, customLength ? customLength : 1000)
  // arrInChunks.forEach(c => console.log(c.length))
  // console.log(arrInChunks.length)
  await asyncForEach(arrInChunks, async (chunk, i) => {
    // console.log('chunk length', chunk.length)
    // if (i === 29) {
    //   writeToFile(`./db/jsonData/lasst_chunk${getCurrentTimeString()}`, chunk)
    // }
    await model.bulkCreate(chunk, options).catch(async function (err) {
      console.log('err--------------------------------------------------------------------------------------------------------')
      // await new Promise(res => writeToFile(`./app/crawl/Crawler/tests/saveData/sequelize_bulkCreate_err_${getCurrentTimeString()}.json`, err, () => res()))
      await new Promise(res => writeToFile(`./logs/errors/sequelize_bulkCreate_err_${getCurrentTimeString()}.json`, err, () => res()))
    })
    console.log('processed chunk ' + i)
  })
}

const parseErr = (err) => {
  let { message, name, description, number, fileName, lineNumber, columnNumber, stack } = err
  return { message, name, description, number, fileName, lineNumber, columnNumber, stack: stack.split('\n    ') }
}


const getAllFilesInDir = async (path) => {
  return new Promise(res => {
    fs.readdir(path, (err, files) => {
      res(files)
    });
  })
}

exports.getAllFilesInDir = getAllFilesInDir

exports.deleteFiles = (path, fileNames) => {
  await Promise.all(fileNames.map(fileName => {
    return new Promise(res => { fs.unlink(`${path}/${fileName}`, (err) => { if (err) { console.error(err) } res() }) })
  }))
}

exports.emptyFolder = async (path) => {
  let files = await getAllFilesInDir(path)
  await asyncForEach(files, async file => {
    await new Promise(res => fs.unlink(`${path}/${file}`, (err) => { if (err) { console.error(err) } res() }))
  })
}

exports.handleError = async (location, rawErr) => {
  let err = parseErr(rawErr)
  var transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'ascqwd123@gmail.com',
      pass: 'ihkdnypgmfskzjbv'
    }
  });

  let mailBody =
`Location: ${location}
Error: {
  name: ${err.name}
  message: ${err.message}
  stack: \n${err.stack.map(item => {
    return `${item}\n`
  }).join('')}
`
  var mailOptions = {
    from: 'ascqwd123@gmail.com',
    to: 'smiddx@gmail.com',
    subject: 'Crawler Error',
    text: mailBody
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
      res.sendStatus(200)
    }
  });
  // store in logs/errors
  await new Promise(res => { writeToFile(`./logs/errors/${getCurrentTimeString()}.json`, err, () => res())})
}
