module.exports = (titles) => {
  return titles.reduce((words, title) => {
    return [...words, ...title.replace(/([^A-Za-z0-9|\s])/g, "").split(/\s/)]
  }, []);
}
