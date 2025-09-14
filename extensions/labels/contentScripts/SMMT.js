if (window.location.href.includes(':7000')) {
// ---------------------- Setup --------------------------

  console.log('labelsExtension')
  chrome.runtime.sendMessage({ register: true })


  chrome.runtime.onMessage.addListener(
    function (request, sender, sendResponse) {
      if (request.changeSubLabels) document.getElementById('extensionInterfaceCurrentResourceLabels').innerText = JSON.stringify(request.data)
      if (request.newSub) document.getElementById('extensionInterfaceNewResource').innerText = JSON.stringify(request.newSub)
    });

  // observeElement
  
// ---------------------- helpers --------------------------

  
  const observeElement = (mutationTargetId, cb, initialMutationTargetInnerText) => {
    const mutationTarget = document.getElementById(mutationTargetId)
    if (initialMutationTargetInnerText !== undefined) {
      mutationTarget.innerText = initialMutationTargetInnerText
    }
    const config = { attributes: true, childList: true, subtree: true }
    const callback = function (mutationsList, observer) {
      for (let mutation of mutationsList) {
        cb(JSON.parse(mutation.addedNodes[0].data))
      }
    }
    const insertNewSubObserver = new MutationObserver(callback);
    insertNewSubObserver.observe(mutationTarget, config);
  }
  
  function checkForElement(getEl, foundCondition) {
    return new Promise((res, rej) => {
      let checkInterval = setInterval(() => {
        el = getEl()
        if (foundCondition(el)) { clearInterval(checkInterval); res(el) }
      }, 100)
    })
  }
  
// ---------------------- App --------------------------

  const setUpObservers = async () => {
    // labels
    let labelsEl = await checkForElement(() => document.getElementById('extensionInterfaceAllLabels'), el => Array.isArray(JSON.parse(el.innerText)) && JSON.parse(el.innerText).length > 0)
    let labels = JSON.parse(labelsEl.innerText)
    chrome.runtime.sendMessage({ set: { labels } })
    observeElement('extensionInterfaceAllLabels', labels => chrome.runtime.sendMessage({ set: { labels } }))

    // labelTypes
    let labelTypesEl = await checkForElement(() => document.getElementById('extensionInterfaceAllLabelTypes'), el => Array.isArray(JSON.parse(el.innerText)) && JSON.parse(el.innerText).length > 0)
    let labelTypes = JSON.parse(labelTypesEl.innerText)
    chrome.runtime.sendMessage({ set: { labelTypes } })
    observeElement('extensionInterfaceAllLabelTypes', labelTypes => chrome.runtime.sendMessage({ set: { labelTypes } }))

    // subreddits
    let subredditsEl = await checkForElement(() => document.getElementById('extensionInterfaceAllSubreddits'), el => Array.isArray(JSON.parse(el.innerText)) && JSON.parse(el.innerText).length > 0)
    let subreddits = JSON.parse(subredditsEl.innerText)
    chrome.runtime.sendMessage({ set: { subreddits } })
    observeElement('extensionInterfaceAllSubreddits', subreddits => chrome.runtime.sendMessage({ set: { subreddits } }))
  }

  

  

  setUpObservers()
}
