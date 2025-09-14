const { useState, useEffect } = React

// ---------------------- Helpers --------------------------

function ColorLuminance(hex, lum) {

  // validate hex string
  hex = String(hex).replace(/[^0-9a-f]/gi, '');
  if (hex.length < 6) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  lum = lum || 0;

  // convert to decimal and change luminosity
  var rgb = "#", c, i;
  for (i = 0; i < 3; i++) {
    c = parseInt(hex.substr(i * 2, 2), 16);
    c = Math.round(Math.min(Math.max(0, c + (c * lum)), 255)).toString(16);
    rgb += ("00" + c).substr(c.length);
  }
  return rgb;
}
// ---------------------- Components --------------------------

const App = () => {

  useEffect(() => {
    chrome.storage.local.get(['labels', 'labelTypes', 'currentResourceName', 'subreddits', 'newResourceLabels'], ({ labels: labelsFromStorage, labelTypes, currentResourceName, subreddits, newResourceLabels }) => {
      setLabels(labelsFromStorage)
      setLabelTypes(labelTypes)
      setCurrentLabelType(labelTypes[0].name)
      setSubreddits(subreddits)
      setLoading(false)
      if (currentResourceName !== null) {
        setCurrentResourceName(currentResourceName.toLowerCase())
        let currentSub = subreddits.find(sub => sub.name.toLowerCase() === currentResourceName.toLowerCase())
        if (currentSub) {
          setCurrentResourceLabels(currentSub.labels)
          console.log(currentSub)
        } else {
          setCurrentResourceLabels(newResourceLabels ? newResourceLabels : [])
        }
      } else {
        setCurrentResourceName(null)
        setCurrentResourceLabels(newResourceLabels ? newResourceLabels : [])
      }
    })
    
    
    var portObj = chrome.extension.connect({name: "registerPopup"})
    setPort(portObj)
  }, [])
  
  const [subreddits, setSubreddits] = useState([])
  const [labels, setLabels] = useState([])
  const [labelTypes, setLabelTypes] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentLabelType, setCurrentLabelType] = useState('')
  
  const [currentResourceName, setCurrentResourceName] = useState('')
  const [currentResourceLabels, setCurrentResourceLabels] = useState([])
  const [port, setPort] = useState({})

  const handleLabelChange = (labelName) => {
    let resourceIsNew = subreddits.find(sub => sub.name.toLowerCase() === currentResourceName) === undefined
    console.log('resourceIsNew', resourceIsNew)
    if (currentResourceLabels.includes(labelName)) {
      port.postMessage({ action: resourceIsNew ? 'setNewResourceLabels' : 'changeSubLabels', data: { subs: [currentResourceName], labels: { add: [], delete: [labelName] } } })
      setCurrentResourceLabels(currentResourceLabels.filter(labelName2 => labelName2 !== labelName))
    } else {
      port.postMessage({ action: resourceIsNew ? 'setNewResourceLabels' : 'changeSubLabels', data: { subs: [currentResourceName], labels: { add: [labelName], delete: [] } } })
      setCurrentResourceLabels([...currentResourceLabels, labelName])
    }
  }
  
  if (loading) { return (<div>...</div>)}
  else {
    console.log(labelTypes)
    return (
      <AppContainer>
        <TypeSelection 
          labelTypes={labelTypes} 
          currentLabelType={currentLabelType} 
          setCurrentLabelType={setCurrentLabelType}
        />
        <LabelsContainer 
          currentLabelType={currentLabelType} 
          labels={labels} 
          handleLabelChange={handleLabelChange}
          currentResourceLabels={currentResourceLabels}
        />
      </AppContainer>
    )
  }
}

const TypeSelection = ({ labelTypes, setCurrentLabelType, currentLabelType }) => {
  return (
    <S_TypeSelection>
      {labelTypes.map(lt => {
        return (
          <S_LabelType 
            key={lt.name}
            bgColor={lt.color}
            onClick={() => setCurrentLabelType(lt.name)}
            isActive={currentLabelType === lt.name}
          >{lt.name}</S_LabelType>
        )
      })}
    </S_TypeSelection>
  )
}

const LabelsContainer = ({ currentLabelType, labels, handleLabelChange, currentResourceLabels }) => {
  return (
    <S_LabelsContainer>
      {labels
      .filter(label => label.type === currentLabelType)
      .map(label => (
        <div key={label.name} style={{ display: 'flex' }} class={"onHover item " + (currentResourceLabels.includes(label.name) ? "selected" : "")} onClick={() => handleLabelChange(label.name)}>
          {label.name}
          <input
            type="checkbox"
            checked={currentResourceLabels.includes(label.name)}
            onChange={() => { }}
            style={{ cursor: 'pointer' }}
          />
        </div>
      ))}
    </S_LabelsContainer>
  )
}


// ---------------------- Styles --------------------------

const bg1 = '#161616'
const bg2 = '#101010'
const bg3 = '#242424'
const c1 = '#fff'
const c2 = '#eee'
const c3 = '#aaa'
const b1 = '#070707'


const AppContainer = ({ children }) => {
  return (<div style={{
    width: '500px',
    height: '330px',
    display: 'grid',
    gridTemplateColumns: '40% 60%',
    background: bg1,
    color: c1
  }}>{children}</div>)
}

const S_TypeSelection = ({ children }) => {
  return (<div style={{
    gridColumn: '1 / 2',
    borderRight: '1px solid #aaa',
    overflowY: 'scroll'
  }}>{children}</div>)
}

const S_LabelsContainer = ({ children }) => {
  return (<div style={{
    gridColumn: '2 / 3',
    overflowY: 'scroll'
  }}>{children}</div>)
}

const S_LabelType = ({ children, isActive, onClick, bgColor }) => {
  return (<div onClick={onClick ? onClick : null} style={{
    background: isActive ? '#eee' : ColorLuminance(bgColor, -0.65),
    color: isActive ? '#363636' : 'white',
    cursor: 'pointer'
  }}>{children}</div>)
}

ReactDOM.render(
  <App />,
  document.getElementById('app-root')
)
