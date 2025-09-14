var _slicedToArray = function () { function sliceIterator(arr, i) { var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"]) _i["return"](); } finally { if (_d) throw _e; } } return _arr; } return function (arr, i) { if (Array.isArray(arr)) { return arr; } else if (Symbol.iterator in Object(arr)) { return sliceIterator(arr, i); } else { throw new TypeError("Invalid attempt to destructure non-iterable instance"); } }; }();

function _toConsumableArray(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } else { return Array.from(arr); } }

var _React = React,
    useState = _React.useState,
    useEffect = _React.useEffect;

// ---------------------- Helpers --------------------------

function ColorLuminance(hex, lum) {

  // validate hex string
  hex = String(hex).replace(/[^0-9a-f]/gi, '');
  if (hex.length < 6) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  lum = lum || 0;

  // convert to decimal and change luminosity
  var rgb = "#",
      c,
      i;
  for (i = 0; i < 3; i++) {
    c = parseInt(hex.substr(i * 2, 2), 16);
    c = Math.round(Math.min(Math.max(0, c + c * lum), 255)).toString(16);
    rgb += ("00" + c).substr(c.length);
  }
  return rgb;
}
// ---------------------- Components --------------------------

var App = function App() {

  useEffect(function () {
    chrome.storage.local.get(['labels', 'labelTypes', 'currentResourceName', 'subreddits', 'newResourceLabels'], function (_ref) {
      var labelsFromStorage = _ref.labels,
          labelTypes = _ref.labelTypes,
          currentResourceName = _ref.currentResourceName,
          subreddits = _ref.subreddits,
          newResourceLabels = _ref.newResourceLabels;

      setLabels(labelsFromStorage);
      setLabelTypes(labelTypes);
      setCurrentLabelType(labelTypes[0].name);
      setSubreddits(subreddits);
      setLoading(false);
      if (currentResourceName !== null) {
        setCurrentResourceName(currentResourceName.toLowerCase());
        var currentSub = subreddits.find(function (sub) {
          return sub.name.toLowerCase() === currentResourceName.toLowerCase();
        });
        if (currentSub) {
          setCurrentResourceLabels(currentSub.labels);
          console.log(currentSub);
        } else {
          setCurrentResourceLabels(newResourceLabels ? newResourceLabels : []);
        }
      } else {
        setCurrentResourceName(null);
        setCurrentResourceLabels(newResourceLabels ? newResourceLabels : []);
      }
    });

    var portObj = chrome.extension.connect({ name: "registerPopup" });
    setPort(portObj);
  }, []);

  var _useState = useState([]),
      _useState2 = _slicedToArray(_useState, 2),
      subreddits = _useState2[0],
      setSubreddits = _useState2[1];

  var _useState3 = useState([]),
      _useState4 = _slicedToArray(_useState3, 2),
      labels = _useState4[0],
      setLabels = _useState4[1];

  var _useState5 = useState([]),
      _useState6 = _slicedToArray(_useState5, 2),
      labelTypes = _useState6[0],
      setLabelTypes = _useState6[1];

  var _useState7 = useState(true),
      _useState8 = _slicedToArray(_useState7, 2),
      loading = _useState8[0],
      setLoading = _useState8[1];

  var _useState9 = useState(''),
      _useState10 = _slicedToArray(_useState9, 2),
      currentLabelType = _useState10[0],
      setCurrentLabelType = _useState10[1];

  var _useState11 = useState(''),
      _useState12 = _slicedToArray(_useState11, 2),
      currentResourceName = _useState12[0],
      setCurrentResourceName = _useState12[1];

  var _useState13 = useState([]),
      _useState14 = _slicedToArray(_useState13, 2),
      currentResourceLabels = _useState14[0],
      setCurrentResourceLabels = _useState14[1];

  var _useState15 = useState({}),
      _useState16 = _slicedToArray(_useState15, 2),
      port = _useState16[0],
      setPort = _useState16[1];

  var handleLabelChange = function handleLabelChange(labelName) {
    var resourceIsNew = subreddits.find(function (sub) {
      return sub.name.toLowerCase() === currentResourceName;
    }) === undefined;
    console.log('resourceIsNew', resourceIsNew);
    if (currentResourceLabels.includes(labelName)) {
      port.postMessage({ action: resourceIsNew ? 'setNewResourceLabels' : 'changeSubLabels', data: { subs: [currentResourceName], labels: { add: [], delete: [labelName] } } });
      setCurrentResourceLabels(currentResourceLabels.filter(function (labelName2) {
        return labelName2 !== labelName;
      }));
    } else {
      port.postMessage({ action: resourceIsNew ? 'setNewResourceLabels' : 'changeSubLabels', data: { subs: [currentResourceName], labels: { add: [labelName], delete: [] } } });
      setCurrentResourceLabels([].concat(_toConsumableArray(currentResourceLabels), [labelName]));
    }
  };

  if (loading) {
    return React.createElement(
      "div",
      null,
      "..."
    );
  } else {
    console.log(labelTypes);
    return React.createElement(
      AppContainer,
      null,
      React.createElement(TypeSelection, {
        labelTypes: labelTypes,
        currentLabelType: currentLabelType,
        setCurrentLabelType: setCurrentLabelType
      }),
      React.createElement(LabelsContainer, {
        currentLabelType: currentLabelType,
        labels: labels,
        handleLabelChange: handleLabelChange,
        currentResourceLabels: currentResourceLabels
      })
    );
  }
};

var TypeSelection = function TypeSelection(_ref2) {
  var labelTypes = _ref2.labelTypes,
      setCurrentLabelType = _ref2.setCurrentLabelType,
      currentLabelType = _ref2.currentLabelType;

  return React.createElement(
    S_TypeSelection,
    null,
    labelTypes.map(function (lt) {
      return React.createElement(
        S_LabelType,
        {
          key: lt.name,
          bgColor: lt.color,
          onClick: function onClick() {
            return setCurrentLabelType(lt.name);
          },
          isActive: currentLabelType === lt.name
        },
        lt.name
      );
    })
  );
};

var LabelsContainer = function LabelsContainer(_ref3) {
  var currentLabelType = _ref3.currentLabelType,
      labels = _ref3.labels,
      handleLabelChange = _ref3.handleLabelChange,
      currentResourceLabels = _ref3.currentResourceLabels;

  return React.createElement(
    S_LabelsContainer,
    null,
    labels.filter(function (label) {
      return label.type === currentLabelType;
    }).map(function (label) {
      return React.createElement(
        "div",
        { key: label.name, style: { display: 'flex' }, "class": "onHover item " + (currentResourceLabels.includes(label.name) ? "selected" : ""), onClick: function onClick() {
            return handleLabelChange(label.name);
          } },
        label.name,
        React.createElement("input", {
          type: "checkbox",
          checked: currentResourceLabels.includes(label.name),
          onChange: function onChange() {},
          style: { cursor: 'pointer' }
        })
      );
    })
  );
};

// ---------------------- Styles --------------------------

var bg1 = '#161616';
var bg2 = '#101010';
var bg3 = '#242424';
var c1 = '#fff';
var c2 = '#eee';
var c3 = '#aaa';
var b1 = '#070707';

var AppContainer = function AppContainer(_ref4) {
  var children = _ref4.children;

  return React.createElement(
    "div",
    { style: {
        width: '500px',
        height: '330px',
        display: 'grid',
        gridTemplateColumns: '40% 60%',
        background: bg1,
        color: c1
      } },
    children
  );
};

var S_TypeSelection = function S_TypeSelection(_ref5) {
  var children = _ref5.children;

  return React.createElement(
    "div",
    { style: {
        gridColumn: '1 / 2',
        borderRight: '1px solid #aaa',
        overflowY: 'scroll'
      } },
    children
  );
};

var S_LabelsContainer = function S_LabelsContainer(_ref6) {
  var children = _ref6.children;

  return React.createElement(
    "div",
    { style: {
        gridColumn: '2 / 3',
        overflowY: 'scroll'
      } },
    children
  );
};

var S_LabelType = function S_LabelType(_ref7) {
  var children = _ref7.children,
      isActive = _ref7.isActive,
      onClick = _ref7.onClick,
      bgColor = _ref7.bgColor;

  return React.createElement(
    "div",
    { onClick: onClick ? onClick : null, style: {
        background: isActive ? '#eee' : ColorLuminance(bgColor, -0.65),
        color: isActive ? '#363636' : 'white',
        cursor: 'pointer'
      } },
    children
  );
};

ReactDOM.render(React.createElement(App, null), document.getElementById('app-root'));