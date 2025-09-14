module.exports = (titles) => {
  return titles.reduce((result, title, i) => {
    process.stdout.clearLine()
    process.stdout.cursorTo(0)
    process.stdout.write((i).toString())
    let SCs = [...result.SCs]
    if (title.match(/([^A-Za-z0-9|\s])/g) !== null) SCs = [...SCs, ...title.match(/([^A-Za-z0-9|\s])/g)]
    let words = [...result.words, ...title.replace(/([^A-Za-z0-9|\s])/g, "").split(/\s/)]
    return { SCs, words }
  }, { SCs: [], words: [] });
}
