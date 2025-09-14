let SMMTTabId

chrome.runtime.onMessage.addListener(
  async function (request, sender, sendResponse) {
    // general
    if (request.register) register(sender)
    // data
  });

const register = (sender) => {
  if (sender.origin.includes(':7000')) {
    SMMTTabId = sender.tab.id
    console.log('SMMTTabId: ', SMMTTabId)
  }
}

chrome.browserAction.onClicked.addListener(function (tabA) { 
  console.log(1)
  chrome.runtime.sendMessage('ddambkbhffkliglfiebkcghgcpgknjel', {used: false})
});



// let crtTabId
// chrome.tabs.query({ url: "http://localhost/*" }, tabs => {
//   if (tabs[0].url.includes(':3000')) {
//     crtTabId = tabs[0].id
//     console.log('crtTabId: ', crtTabId)
//   } else {
//     console.log('no CRT tab found')
//   }
// })

// chrome.browserAction.onClicked.addListener(function (tabA) { sendUrlToCRT(tabA.id); document.getElementById('newSubFromExtensionSelectedLabels').innerText = JSON.stringify([]) });

// function sendUrlToCRT(id) {
//   chrome.tabs.get(id, (currentTab) => {
//     console.log(currentTab)
//     chrome.tabs.sendMessage(crtTabId, { submit: true, url: currentTab.url })
//   })
// }

// chrome.runtime.onMessage.addListener(
//   function (request, sender, sendResponse) {
//     if (request.makeContentManagerTabActive) {
//       chrome.tabs.update(crtTabId, { active: true })
//     }
//   });
