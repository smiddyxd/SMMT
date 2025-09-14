// // let allLabels = JSON.parse(document.getElementById('newSubFromExtensionAllLabels').innerText)
// var port = chrome.extension.connect({
//   name: "msg"
// });

// const app = () => {
//   render (
//     <div>app test</div>
//   )
// }


// port.postMessage("Hi BackGround");
// port.onMessage.addListener(function (labels) {
//   renderApp(labels);
// });

// let body = document.getElementsByTagName('body')[0]

// function renderApp(labels) {
//   console.log(labels)
//   const app = () => {

//     console.log(React.useState)

//     return (
//       <div>
//         {labels.map(label => (
//           <div>
//             {label.name}
//             <input 
//               type="checkbox"
//               checked={label.checked}
//             />
//           </div>
//         ))}
//       </div>
//     )
//   }

//   // labels.forEach(label => {
//   //   // let item = document.createElement('div')
//   //   // item.innerText = label.name
//   //   // let itemCheckbox = document.createElement('input')
//   //   // itemCheckbox.type = 'checkbox'
//   //   // itemCheckbox.checked = item.checked
//   //   // item.appendChild(itemCheckbox)
//   //   // body.appendChild(item)
//   // })
//   ReactDOM.render(<app/>, document.getElementById('app-root'));
// }