let SMMTTabId

// ---------------------- Helpers --------------------------

const set = (data) => {
  return new Promise(res => {
    chrome.storage.local.set(data, () => {
      res()
    })
  })
}

const get = (keys) => {
  return new Promise(res => {
    chrome.storage.local.get(keys, data => {
      res(typeof keys === 'string' ? data[keys] : data)
    })
  })
}


// ---------------------- Listeners and Handlers --------------------------
set({ newResourceLabels: [] })
chrome.runtime.onMessageExternal.addListener(
  async (req, sender, res) => {
    if (req.used !== undefined) {
      let name = await get('currentResourceName')
      let newResourceLabels = await get('newResourceLabels')
      // console.log('name', name)
      // console.log('newResourceLabels', newResourceLabels)
      // console.log('SMMTTabId', SMMTTabId)
      chrome.tabs.sendMessage(SMMTTabId, { newSub: { name, used: req.used, labels: newResourceLabels ? newResourceLabels : [] }})
      set({ newResourceLabels: [] })
    }
  })

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active === true) {
    detectResource(tabId)
  }
})
  
chrome.tabs.onActivated.addListener(activeInfo => {
  detectResource(activeInfo.tabId)
})

const detectResource = (tabId) => {
  chrome.tabs.get(tabId, tab => {
    if (tab.url.match(/https:\/\/www\.reddit\.com\/r\/.*/)) {
      set({ currentResourceName: tab.url.replace(/https:\/\/www\.reddit\.com\/r\//, '').split('\/')[0] })
      console.log(tab.url)
      // if is valid resource, setCurrentResourceLabels in popup
      // if is valid resource send msg to SMMT
    } else {
      set({ currentResourceName: null })
      console.log('nomatch')
    }
  })
}

chrome.extension.onConnect.addListener(function (port) {
  port.onMessage.addListener(async (payload) => {
    console.log('msg from popout', payload)
    const { action, data } = payload
    if (action === 'changeSubLabels') changeSubLabels(data)
    if (action === 'setNewResourceLabels') setNewResourceLabels(data)
  });
})

chrome.runtime.onMessage.addListener(
  async function (request, sender, sendResponse) {
    // general
    if (request.register) register(sender)
    if (request.set) setData(request)
    // data
  });

const register = (sender) => {
  if (sender.origin.includes(':7000')) {
    SMMTTabId = sender.tab.id
    console.log('SMMTTabId: ', SMMTTabId)
  }
}

const setData = (request) => {
  let key = Object.keys(request.set)[0]
  let value = request.set[key]
  set({ [key]: value })
}

const changeSubLabels = async (data) => {
  chrome.tabs.sendMessage(SMMTTabId, { changeSubLabels: true, data })
  let subreddits = await get('subreddits')
  let { subs, labels: updatedLabels } = data
  let currentResourceName = subs[0]
  set({
    subreddits: [
      ...subreddits.filter(sub => sub.name !== currentResourceName),
      {
        name: currentResourceName,
        labels: [
          ...subreddits.find(sub => sub.name === currentResourceName).labels
            .filter(label => !updatedLabels.delete.includes(label)),
          ...updatedLabels.add
        ].sort()
      }
    ]
  })
}

const setNewResourceLabels = async (data) => {
  console.log(1)
  let updatedLabels = await get('newResourceLabels')
  updatedLabels = updatedLabels.filter(label => !data.labels.delete.includes(label))
  updatedLabels = [...updatedLabels, ...data.labels.add].sort()
  console.log('updatedLabels', updatedLabels)
  set({ newResourceLabels: updatedLabels })
}


// ---------------------- App --------------------------






// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (tab.url.match(/https:\/\/www\.reddit\.com\/r\/.*/)) {
//     console.log(tab.url)
//     // if is valid resource send msg to SMMT
//   } else {
//     console.log('nomatch')
//   }
//   // console.log('tabId', tabId)
//   // console.log('changeInfo', changeInfo)
//   // console.log('tab', tab)
// })

// chrome.tabs.onCreated.addListener(tab => {
//   if (tab.url.includes(':7000')) {
//     crtTabId = tab.id
//     console.log('crtTabId: ', crtTabId)
//     chrome.tabs.executeScript(crtTabId, { file: 'contentScripts/SMMT.js' })
//   } else {
//     console.log('no CRT tab found')
//   }
// })
